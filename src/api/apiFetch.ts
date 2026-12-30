// Fragt die Test-API ab. Die Live-Demo hat keinen Server und nutzt
// stattdessen die Daten im Browser
export async function apiFetch(url: string, options?: RequestInit) {
  if (import.meta.env.MODE === "demo") {
    const { demoFetch } = await import("../demo/demoFetch");
    return demoFetch(url, options);
  }

  return fetch(url, options);
}
