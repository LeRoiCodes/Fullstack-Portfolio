import { Link } from "react-router-dom";

export default function ProjectRow({ project }) {
  const { name, role, text, stack, image, caseStudy, repo } = project;

  return (
    <article className={image ? "project with-image" : "project"}>
      <div>
        <h3 className={caseStudy && "case-title"}>{name}</h3>
        <p className="muted">{role}</p>
        <p>{text}</p>
        <p className="muted">{stack}</p>
        <p className="links">
          {caseStudy && (
            <Link to={`/work/${caseStudy}`} viewTransition>
              Read the {name} case study
            </Link>
          )}
          {repo && <a href={repo}>View the code</a>}
        </p>
      </div>
      {image && (
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
        />
      )}
    </article>
  );
}
