import { useEffect, useState } from "react";
import { FaArrowRight, FaMoon, FaSun } from "react-icons/fa6";

const links = [
  ["Selected work", "#work"],
  ["System thinking", "#system"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [theme, setTheme] = useState(
    () =>
      localStorage.getItem("portfolio-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  );
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);
  useEffect(() => {
    const handleKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenu((current) => !current);
      }
      if (event.key === "Escape") setMenu(false);
    };
    addEventListener("keydown", handleKey);
    return () => removeEventListener("keydown", handleKey);
  }, []);
  return (
    <>
      <header className="nav">
        <a className="logo" href="#top">
          <span>B</span> Brandon Nyamkimbi
        </a>
        <nav>
          {links
            .filter(
              ([label]) => !["System thinking", "Contact"].includes(label),
            )
            .map(([label, href]) => (
              <a key={href} href={href}>
                {label.replace("Selected ", "")}
              </a>
            ))}
        </nav>
        <div className="nav-actions">
          <button className="jump" onClick={() => setMenu(true)}>
            Jump <kbd>⌘K</kbd>
          </button>
          <button
            className="theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Use ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>
          <a href="mailto:brandonarmand96@gmail.com" className="say-hi">
            Say hello
          </a>
        </div>
      </header>
      {menu && (
        <div className="modal" onMouseDown={() => setMenu(false)}>
          <dialog open onMouseDown={(event) => event.stopPropagation()}>
            <div>
              <span>Where to?</span>
              <button onClick={() => setMenu(false)}>Esc</button>
            </div>
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenu(false)}>
                {label}
                <FaArrowRight />
              </a>
            ))}
          </dialog>
        </div>
      )}
    </>
  );
}
