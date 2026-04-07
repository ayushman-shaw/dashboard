"use client";
import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition"
    >
      {theme === "dark" ? "Switch to Light 🌞" : "Switch to Dark 🌙"}
    </button>
  );
}