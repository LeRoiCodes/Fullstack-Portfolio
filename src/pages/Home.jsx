import About from "../components/About";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import ProjectList from "../components/ProjectList";
import ProjectRow from "../components/ProjectRow";
import { usePageTitle } from "../components/usePageTitle";
import JobQueueSimulation from "../simulation/JobQueueSimulation";
import { featuredProjects } from "../data/projects";
import { profile } from "../data/profile";

export default function Home() {
  usePageTitle("Brandon Nyamkimbi, full-stack developer");

  return (
    <>
      <div className="hero">
        <h1>I build systems that keep working when parts of them fail.</h1>
        <div>
          <p>
            Full-stack developer, currently building backend services for a
            WhatsApp finance product at Quic. I work mainly with React,
            TypeScript, Node.js, PostgreSQL and Redis.
          </p>
          <p className="links">
            <a href={profile.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
            <a href={profile.github}>GitHub</a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </p>
        </div>
      </div>
      <JobQueueSimulation />
      <section id="work">
        <h2>Selected work</h2>
        {featuredProjects.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
        <h2>Other projects</h2>
        <ProjectList />
      </section>
      <Experience />
      <About />
      <Contact />
    </>
  );
}
