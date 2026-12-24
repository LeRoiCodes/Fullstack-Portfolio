import { useState } from "react";
import { profile } from "../data/profile";

export default function CopyEmail() {
  const [label, setLabel] = useState("Copy email address");

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setLabel("Copied");
    } catch {
      setLabel("Copy failed. Select the address instead.");
    }
    setTimeout(() => setLabel("Copy email address"), 2500);
  }

  return (
    <button className="button" type="button" onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
