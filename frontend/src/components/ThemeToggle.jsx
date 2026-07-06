import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-2 rounded-lg bg-slate-800 text-white dark:bg-slate-800 dark:text-white"
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}