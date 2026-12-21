import { profile } from '../data/profile';
import { SectionHeading } from './SectionHeading';
export function About() {
  return <section className="section" id="about" aria-labelledby="about-title">
    <SectionHeading id="about-title" label="01 / About & education">A little about me.</SectionHeading>
    <div className="section-body"><div className="section-note">Scientific foundations.<br />Practical applications.</div>
      <div><p className="lead">{profile.about[0]}</p><p>{profile.about[1]}</p>
        <div className="education"><div><p className="eyebrow">Education</p><h3>{profile.education.institution}</h3><p>{profile.education.degree}</p></div><div className="date">{profile.education.period}</div></div>
      </div>
    </div>
  </section>;
}
