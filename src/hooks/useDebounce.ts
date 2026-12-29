import { useEffect, useState } from "react";

// Gibt den Wert erst weiter, wenn er sich kurz nicht mehr geaendert hat
export function useDebounce(value: string, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    // Bricht den alten Timer ab, sobald weitergetippt wird
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
