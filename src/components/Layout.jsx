import { Outlet, ScrollRestoration } from "react-router-dom";
import SiteHeader from "./SiteHeader";

export default function Layout() {
  return (
    <div className="page">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
