import { projects } from '../data/projects';
import { SectionHeading } from './SectionHeading';
import { Tags } from './Tags';

export function Projects() {
  if (projects.length === 0) return null;
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <SectionHeading id="projects-title">Selected Projects</SectionHeading>
      <div className="projects">
        {projects.map(project => (
          <article className="project" key={project.title}>
            <p className="category">{project.category}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <Tags items={project.technologies} />
            {project.url && <a className="github-link" href={project.url} target="_blank" rel="noopener noreferrer">View repository <span aria-hidden="true">↗</span></a>}
          </article>
        ))}
      </div>
    </section>
  );
}
