import { profile, researchInterests } from '../data/profile';
import { SectionHeading } from './SectionHeading';
export function Research({ number }: { number: string }) {
  return <section className="section" id="research" aria-labelledby="research-title">
    <SectionHeading id="research-title" label={`${number} / Research interests`}>What I'm curious about.</SectionHeading>
    <div className="section-body"><div className="section-note">Areas of interest,<br />not research credentials.</div><div>
      <p className="lead">{profile.researchIntro[0]}</p><p>{profile.researchIntro[1]}</p>
      <div className="research-list">{researchInterests.map((interest, index) => <article className="research-item" key={interest.name}><span className="number">{String(index + 1).padStart(2, '0')}</span><div><h3>{interest.name}</h3><p>{interest.description}</p></div></article>)}</div>
    </div></div>
  </section>;
}
