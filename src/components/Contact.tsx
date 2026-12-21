import { profile } from '../data/profile';
export function Contact({ number }: { number: string }) {
  return <section className="section contact" id="contact" aria-labelledby="contact-title"><p className="eyebrow">{number} / Contact</p><div>
    <h2 id="contact-title">Let's connect.</h2><p>{profile.contact}</p><a className="github-link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
  </div></section>;
}
