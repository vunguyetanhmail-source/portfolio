import { profile } from '../data/profile';
export function Hero({ hasProjects }: { hasProjects: boolean }) {
  return <section className="hero" aria-labelledby="hero-title">
    <div><p className="eyebrow">{profile.role}</p>
      <h1 id="hero-title">{profile.nameFirst} <span>{profile.nameLast}</span></h1>
      <p className="tagline">{profile.tagline[0]}<br />{profile.tagline[1]}</p>
      <p className="hero-copy">{profile.intro}</p>
      <a className="cta" href={hasProjects ? '#projects' : '#about'}>{hasProjects ? 'Explore my work' : 'Explore my background'} <span className="arrow" aria-hidden="true">↘</span></a>
    </div>
    <aside className="hero-aside" aria-label="Academic overview">
      <p className="aside-title">Academic focus</p>
      <div className="aside-row"><span>Education</span><strong>{profile.education.short}</strong></div>
      <div className="aside-row"><span>Field of study</span><strong>{profile.education.major}</strong></div>
      <div className="aside-row"><span>Research interests</span><strong>AI / ML · Computer Vision<br />Medical Image Segmentation</strong></div>
      <div className="aside-row"><span>Academic journey</span><strong>{profile.education.period}</strong></div>
    </aside>
  </section>;
}
