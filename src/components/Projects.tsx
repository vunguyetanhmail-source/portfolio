import { projects } from '../data/projects';
import { Tags } from './Tags';
export function Projects() {
  if (projects.length === 0) return null;
  return <section className="section" id="projects" aria-labelledby="projects-title">
    <div className="section-heading"><p className="eyebrow">03 / Selected projects</p><div><h2 id="projects-title">Selected work.</h2><p className="projects-intro" style={{ marginTop: 16 }}>A selection of academic projects that reflect my work in software development and image-analysis interfaces.</p></div></div>
    <div className="projects">{projects.map((project, index) => <article className="project" key={project.title}>
      <div className="project-number">{String(index + 1).padStart(2, '0')} / PROJECT</div><div className="category">{project.category}</div><h3>{project.title}</h3><p>{project.description}</p><Tags items={project.technologies} />
      {project.url && <a className="github-link" href={project.url} target="_blank" rel="noopener noreferrer">View repository <span aria-hidden="true">↗</span></a>}
    </article>)}</div>
  </section>;
}
