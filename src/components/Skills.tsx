import { skillGroups } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { Tags } from './Tags';
export function Skills() {
  return <section className="section" id="skills" aria-labelledby="skills-title">
    <SectionHeading id="skills-title" label="02 / Skills">My technical toolkit.</SectionHeading>
    <div className="section-body"><div className="section-note">Tools &amp; technologies</div><div>
      <p className="projects-intro">A selection of technologies and areas I have worked with through academic projects.</p>
      <div className="skills-grid">{skillGroups.map(group => <div className="skill-group" key={group.name}><h3>{group.name}</h3><Tags items={group.items} /></div>)}</div>
    </div></div>
  </section>;
}
