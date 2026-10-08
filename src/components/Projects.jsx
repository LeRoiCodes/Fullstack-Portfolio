import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { projects } from "../data";

const projectContent = (project, index) => (
  <div className="project-copy">
    <div className="project-meta">
      <span>{String(index + 1).padStart(2, "0")}</span>
      <span>{project.type}</span>
    </div>
    <h3>{project.name}</h3>
    <h4>{project.role}</h4>
    <p>{project.copy}</p>
    <ul>
      {project.stack.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
    {project.href && (
      <a href={project.href} target="_blank" rel="noreferrer">
        View repository <HiOutlineArrowUpRight />
      </a>
    )}
  </div>
);

export default function Projects() {
  const featured = projects[0];
  return (
    <section className="work" id="work">
      <div className="section-head">
        <div>
          <p>Selected work</p>
          <h2>Products, not just repositories.</h2>
        </div>
        <p>
          Each project shows a different part of how I work: product thinking,
          backend design, collaboration, data, and interface craft.
        </p>
      </div>
      <article className="featured">
        <div className="project-shot">
          <img src={featured.image} alt="Vivida event management interface" />
        </div>
        {projectContent(featured, 0)}
      </article>
      <div className="project-grid">
        {projects.slice(1).map((project, index) => (
          <article className={`project ${project.tone}`} key={project.name}>
            {project.image ? (
              <div className="mini-shot">
                <img src={project.image} alt={`${project.name} interface`} />
              </div>
            ) : (
              <div className="system-visual">
                <span>UI</span>
                <i />
                <span>API</span>
                <i />
                <span>DB</span>
              </div>
            )}
            {projectContent(project, index + 1)}
          </article>
        ))}
      </div>
    </section>
  );
}
