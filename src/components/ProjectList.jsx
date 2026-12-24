import { otherProjects } from "../data/projects";

export default function ProjectList() {
  return (
    <ul className="project-list">
      {otherProjects.map(({ name, text, demo, repo }) => (
        <li key={name}>
          <h3>{name}</h3>
          <p>{text}</p>
          <p className="links">
            {demo && (
              <a href={demo} aria-label={`${name} demo`}>
                Demo
              </a>
            )}
            <a href={repo} aria-label={`${name} code`}>
              Code
            </a>
          </p>
        </li>
      ))}
    </ul>
  );
}
