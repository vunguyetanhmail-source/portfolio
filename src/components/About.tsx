import { profile } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <SectionHeading id="about-title">Education</SectionHeading>
      <div className="education">
        <div>
          <h3>{profile.education.institution}</h3>
          <p>{profile.education.degree}</p>
        </div>
        <p className="date">{profile.education.period}</p>
      </div>
    </section>
  );
}
