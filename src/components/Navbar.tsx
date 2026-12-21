import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { applyTheme, initialTheme } from '../lib/theme';
export function Navbar({ hasProjects }: { hasProjects: boolean }) {
  const [theme, setTheme] = useState(initialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const links = [ ['About', '#about'], ['Skills', '#skills'], ...(hasProjects ? [['Projects', '#projects']] : []), ['Research', '#research'], ['Contact', '#contact'] ];
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)');
    function onResize(event: MediaQueryListEvent) { if (event.matches) setMenuOpen(false); }
    desktop.addEventListener('change', onResize);
    return () => desktop.removeEventListener('change', onResize);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next); setTheme(next);
  }
  function chooseLink(hash: string) {
    setMenuOpen(false);
    if (window.matchMedia('(max-width: 760px)').matches) {
      const target = document.getElementById(hash.slice(1));
      if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
    }
  }
  return <header className="header"><nav className="wrap nav" aria-label="Main navigation">
    <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>{profile.name} <small>/ PORTFOLIO</small></a>
    <div className={`links${menuOpen ? ' open' : ''}`} id="nav-links">{links.map(([label, hash]) => <a href={hash} key={hash} onClick={() => chooseLink(hash)}>{label}</a>)}</div>
    <div className="tools">
      <button type="button" className="icon-button" id="theme" aria-label="Dark mode" aria-pressed={theme === 'dark'} onClick={toggleTheme}>
        <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 14.2A8.9 8.9 0 0 1 9.8 3.3a9 9 0 1 0 10.9 10.9Z" /></svg>
        <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" /></svg>
      </button>
      <button ref={menuButton} type="button" className="icon-button menu" id="menu" aria-label="Toggle navigation" aria-controls="nav-links" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg></button>
    </div>
  </nav></header>;
}
