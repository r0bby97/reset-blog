import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Navigate, useLocation } from "react-router";
import { z } from "zod";
import { loginUser } from "../api/users";
import { useAuth } from "../contexts/AuthContext";

// Zod prueft diese Regeln vor dem Absenden
const loginSchema = z.object({
  username: z.string().trim().min(1, "Gib deinen Benutzernamen ein."),
  password: z.string().min(1, "Gib dein Passwort ein."),
});

type LoginData = z.infer<typeof loginSchema>;

const inputClass = "mt-1 w-full rounded border border-gray-400 px-3 py-2";

// Seite mit dem Anmeldeformular
export default function Login() {
  const { user, login } = useAuth();
  const { state } = useLocation();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  // Prueft die Eingaben ueber die API und meldet den Benutzer an
  async function onSubmit({ username, password }: LoginData) {
    try {
      const foundUser = await loginUser(username, password);

      if (foundUser) {
        login(foundUser);
      } else {
        // root gilt fuer das ganze Formular, nicht fuer ein einzelnes Feld
        setError("root", {
          message: "Benutzername oder Passwort ist falsch.",
        });
      }
    } catch {
      setError("root", { message: "Die Anmeldung ist gerade nicht möglich." });
    }
  }

  // Wer angemeldet ist, kommt zur vorherigen Seite oder zur Startseite
  if (user) {
    return <Navigate to={state?.from ?? "/"} replace />;
  }

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold">Anmelden</h1>

      {import.meta.env.MODE === "demo" && (
        <p className="mt-4 rounded-lg border border-gray-200 bg-card p-4 text-sm">
          Zum Ausprobieren: Benutzername <strong>Robert</strong>, Passwort{" "}
          <strong>secret123</strong>. Deine Kommentare bleiben nur in diesem
          Browser gespeichert.
        </p>
      )}

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 space-y-4"
      >
        <div>
          <label htmlFor="username">Benutzername</label>
          <input
            id="username"
            autoComplete="username"
            className={inputClass}
            aria-invalid={Boolean(errors.username)}
            aria-describedby={errors.username && "username-error"}
            {...register("username")}
          />
          {errors.username && (
            <p id="username-error" role="alert" className="text-red-700">
              {errors.username.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="password">Passwort</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            className={inputClass}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password && "password-error"}
            {...register("password")}
          />
          {errors.password && (
            <p id="password-error" role="alert" className="text-red-700">
              {errors.password.message}
            </p>
          )}
        </div>

        {errors.root && (
          <p role="alert" className="text-red-700">
            {errors.root.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded bg-green-700 px-4 py-2 font-semibold text-white hover:bg-green-800 disabled:opacity-60"
        >
          Anmelden
        </button>
      </form>
    </div>
  );
}
