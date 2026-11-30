import { useTheme } from "../context/ThemeContext";

const LABELS = {
  light: "☀️ Світла тема",
  dark: "🌙 Темна тема",
  system: "💻 Системна тема",
} as const;

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme}>
      {LABELS[theme]}
    </button>
  );
}
