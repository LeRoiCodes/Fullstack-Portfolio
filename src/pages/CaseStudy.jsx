import { Link, useParams } from "react-router-dom";
import RequestPath from "../components/RequestPath";
import { usePageTitle } from "../components/usePageTitle";
import { caseStudies } from "../data/caseStudies";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const { slug } = useParams();
  const study = caseStudies.find((item) => item.slug === slug);
  usePageTitle(`${study?.title ?? "Page not found"}, Brandon Nyamkimbi`);

  if (!study) return <NotFound />;

  return (
    <article className="case-study">
      <h1 className="case-title">{study.title}</h1>
      <p className="lede">{study.intro}</p>
      <p className="links">
        <a href={study.repo}>View the code</a>
      </p>
      {study.sections.map(({ title, text }) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <section>
        <h2>Follow one job</h2>
        <p>Choose what happens, then move through the steps.</p>
        <RequestPath scenarios={study.scenarios} />
      </section>
      <section>
        <h2>Current limits</h2>
        <ul>
          {study.limits.map((limit) => (
            <li key={limit}>{limit}</li>
          ))}
        </ul>
      </section>
      <p>
        <Link to="/#work">Back to all work</Link>
      </p>
    </article>
  );
}
