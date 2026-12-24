import { profile } from "../data/profile";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <p>
        I’m open to remote roles, contracts and product teams. I’m based in
        Nigeria (UTC+1) and work in English and French. Write to{" "}
        <a href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>
      <CopyEmail />
      <footer>
        <a href={profile.github}>GitHub</a>
        <a href={profile.linkedin}>LinkedIn</a>
        <span>© {new Date().getFullYear()} Brandon Nyamkimbi</span>
      </footer>
    </section>
  );
}
