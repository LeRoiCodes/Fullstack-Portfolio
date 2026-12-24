import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-name" to="/">
        Brandon Nyamkimbi
      </Link>
      <nav aria-label="Main">
        <Link to="/#work">Work</Link>
        <Link to="/#experience">Experience</Link>
        <Link to="/#about">About</Link>
      </nav>
      <ThemeToggle />
    </header>
  );
}
