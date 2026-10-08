import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { experience } from "../data";

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-intro">
        <p>Experience</p>
        <h2>Building with teams and taking ownership.</h2>
        <a
          href="https://drive.google.com/file/d/110Qs_OJMTgCyNswy8tvDcqH3MGOJc8j3/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
        >
          Full résumé <HiOutlineArrowUpRight />
        </a>
      </div>
      <div className="timeline">
        {experience.map(([period, role, company, description], index) => (
          <article key={role}>
            <i>{index + 1}</i>
            <time>{period}</time>
            <div>
              <h3>{role}</h3>
              <h4>{company}</h4>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
