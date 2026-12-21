import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Research } from './components/Research';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { projects } from './data/projects';
export default function App() {
  const hasProjects = projects.length > 0;
  return <><a className="skip" href="#main">Skip to content</a><Navbar hasProjects={hasProjects} />
    <main className="wrap" id="main" tabIndex={-1}><Hero hasProjects={hasProjects} /><About /><Skills /><Projects /><Research number={hasProjects ? '04' : '03'} /><Contact number={hasProjects ? '05' : '04'} /><Footer /></main>
  </>;
}
