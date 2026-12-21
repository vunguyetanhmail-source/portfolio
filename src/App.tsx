import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Footer } from './components/Footer';
import { projects } from './data/projects';

export default function App() {
  const hasProjects = projects.length > 0;
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar hasProjects={hasProjects} />
      <main className="wrap" id="main" tabIndex={-1}>
        <Hero hasProjects={hasProjects} />
        <Projects />
        <About />
        <Skills />
      </main>
      <Footer />
    </>
  );
}
