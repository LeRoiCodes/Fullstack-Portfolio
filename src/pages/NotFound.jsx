import { Link } from "react-router-dom";
import { usePageTitle } from "../components/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found, Brandon Nyamkimbi");

  return (
    <section>
      <h1>This page does not exist.</h1>
      <p>
        The address may have changed. <Link to="/">Go to the home page</Link>.
      </p>
    </section>
  );
}
