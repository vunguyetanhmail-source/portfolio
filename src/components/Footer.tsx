import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="wrap footer" id="contact">
      <div className="footer-profile">
        <a className="github-link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        <span>© 2026 <span lang="vi">{profile.name}</span></span>
      </div>
      <a className="back-top" href="#home">Back to top <span aria-hidden="true">↑</span></a>
    </footer>
  );
}
