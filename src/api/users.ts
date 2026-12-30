import type { User } from "../types";
import { apiFetch } from "./apiFetch";

const API_URL = import.meta.env.VITE_API_URL;

// Prueft Benutzername und Passwort, nur zur Uebung ohne echtes Backend.
// null bedeutet: Benutzername oder Passwort ist falsch
export async function loginUser(
  username: string,
  password: string,
): Promise<User | null> {
  const response = await apiFetch(
    // encodeURIComponent behaelt Sonderzeichen im Namen bei
    `${API_URL}/users?username=${encodeURIComponent(username)}`,
  );

  if (!response.ok) {
    throw new Error("Die Anmeldung ist fehlgeschlagen.");
  }

  const users: (User & {password: string})[] = await response.json();
  const user = users.find((user) => user.password === password);

  // Das Passwort wird nicht an die App weitergegeben
  return user ? { id: user.id, username: user.username } : null;
}
