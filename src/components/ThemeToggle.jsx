import { useEffect, useState } from "react";

const STORAGE_KEY = "portfolio-theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem(STORAGE_KEY) ?? "dark",
  );
  const other = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function change() {
    localStorage.setItem(STORAGE_KEY, other);
    setTheme(other);
  }

  return (
    <button className="button" type="button" onClick={change}>
      Use {other} theme
    </button>
  );
}
