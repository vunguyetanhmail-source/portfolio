import { profile } from '../data/profile';

export function Hero({ hasProjects }: { hasProjects: boolean }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-identity">
        <h1 id="hero-title" lang="vi">{profile.name}</h1>
        <p className="role">{profile.role}</p>
      </div>
      <div className="hero-content">
        <p className="hero-copy">{profile.intro}</p>
        <div className="hero-actions">
          <a className="cta" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub profile <span aria-hidden="true">↗</span>
          </a>
          {hasProjects && <a className="secondary-action" href="#projects">Selected projects <span aria-hidden="true">↓</span></a>}
        </div>
      </div>
    </section>
  );
}
