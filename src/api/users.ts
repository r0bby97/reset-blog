import type { User } from "../types";
const API_URL = import.meta.env.VITE_API_URL;

// kein echtes Backend. null beduetet Benutzername oder Passwort falsch
export async function loginUser(
  username: string,
  password: string,
): Promise<User | null> {
  const response = await fetch(
    // encodeURIComponent behaelt Sonderzeichen im Namen bei
    `${API_URL}/users?username=${encodeURIComponent(username)}`,
  );

  if (!response.ok) {
    throw new Error("Die Anmeldung ist Fehlgeschlagen.");
  }

  const users: (User & {password: string})[] = await response.json();
  const user = users.find((user) => user.password === password);

  return user ? { id: user.id, username: user.username } : null;
}
