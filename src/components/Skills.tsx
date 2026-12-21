import { skillGroups } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { Tags } from './Tags';

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <SectionHeading id="skills-title">Technical Skills</SectionHeading>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.name}>
            <h3>{group.name}</h3>
            <Tags items={group.items} />
          </div>
        ))}
      </div>
    </section>
  );
}
