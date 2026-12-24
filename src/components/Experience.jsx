import { experience } from "../data/experience";
import { profile } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map(({ period, role, company, text, link }) => (
        <article className="job" key={company}>
          <p className="muted">{period}</p>
          <div>
            <h3>
              {role}, {company}
            </h3>
            <p>{text}</p>
            {link && <a href={link.href}>{link.label}</a>}
          </div>
        </article>
      ))}
      <p>
        <a href={profile.resume} target="_blank" rel="noreferrer">
          Read the full résumé
        </a>
      </p>
    </section>
  );
}
