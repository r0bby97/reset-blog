import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useId } from "react";

const commentSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, "Schreib einen Kommentar.")
    .max(500, "Der Kommentar darf höchstens 500 Zeichen haben."),
});

type CommentData = z.infer<typeof commentSchema>;

interface CommentFormProps {
  label: string;
  initialText?: string;
  onSave: (text: string) => Promise<unknown>;
  onCancel?: () => void;
}

export default function CommentForm({
  label,
  initialText = "",
  onSave,
  onCancel,
}: CommentFormProps) {
  const id = useId();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CommentData>({
    resolver: zodResolver(commentSchema),
    defaultValues: { text: initialText },
  });

  async function onSubmit({ text }: CommentData) {
    try {
      await onSave(text);
      reset();
    } catch {
      setError("text", {
        message: "Der Kommentar konnte nicht gespeichert werden.",
      });
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-6">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        rows={3}
        className="mt-1 w-full rounded border border-gray-400 px-3 py-2"
        aria-invalid={Boolean(errors.text)}
        aria-describedby={errors.text && `${id}-error`}
        {...register("text")}
      />
      {errors.text && (
        <p id={`${id}-error`} role="alert" className="text-red-700">
          {errors.text.message}
        </p>
      )}
      <div className="mt-2 flex gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-green-700 px-4 py-2 font-semibold text-white hover:bg-green-800 disabled:opacity-60"
        >
          Speichern
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer text-gray-600 hover:text-green-700"
          >
            Abbrechen
          </button>
        )}
      </div>
    </form>
  );
}
