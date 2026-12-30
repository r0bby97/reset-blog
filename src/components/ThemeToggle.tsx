import { useState } from "react";

// Button zum Wechseln zwischen hellem und dunklem Design
export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  // Wechselt das Design und merkt die Auswahl im Browser
  function toggleTheme() {
    const nextIsDark = !isDark;
    document.documentElement.classList.toggle("dark", nextIsDark);
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    setIsDark(nextIsDark);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Helles Design" : "Dunkles Design"}
      className="cursor-pointer"
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}
