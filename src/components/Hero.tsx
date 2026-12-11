import photo from '../assets/paul-inglis.webp';
import { currentEmployerStart, profile } from '../data/profile';
import { formatDuration, yearsSince } from '../lib/dates';
import { BriefcaseIcon, DownloadIcon, LinkedInIcon, PinIcon } from './Icons';

export function Hero() {
  const years = yearsSince(profile.careerStartYear);
  const zonalTenure = formatDuration(currentEmployerStart, null).split(' ')[0];

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <div>
          <p className="hero-eyebrow">
            <img src={photo} alt="" width={28} height={28} />
            {profile.title} at {profile.employer}
          </p>
          <h1 id="hero-title">
            {profile.name}
            <span className="gradient">React &amp; TypeScript specialist.</span>
          </h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">
              Get in touch
            </a>
            <a className="btn btn-ghost" href="/cv/">
              <DownloadIcon /> Download CV
            </a>
          </div>
          <ul className="hero-meta">
            <li>
              <PinIcon /> {profile.shortLocation}
            </li>
            <li>
              <BriefcaseIcon /> {years}+ years’ experience
            </li>
            <li>
              <LinkedInIcon />
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div className="code-card" aria-hidden>
          <div className="code-card-bar">
            <i />
            <i />
            <i />
            <span>paul.ts</span>
          </div>
          <pre>
            <span className="tok-k">const</span> <span className="tok-v">paul</span> <span className="tok-p">=</span>{' '}
            <span className="tok-p">{'{'}</span>
            {'\n  '}role<span className="tok-p">:</span> <span className="tok-s">'{profile.title}'</span>
            <span className="tok-p">,</span>
            {'\n  '}company<span className="tok-p">:</span> <span className="tok-s">'{profile.employer}'</span>
            <span className="tok-p">,</span>
            {'\n  '}experience<span className="tok-p">:</span> <span className="tok-s">'{years}+ years'</span>
            <span className="tok-p">,</span>
            {'\n  '}atZonal<span className="tok-p">:</span> <span className="tok-s">'{zonalTenure}+ years'</span>
            <span className="tok-p">,</span>
            {'\n  '}stack<span className="tok-p">: [</span>
            <span className="tok-s">'React'</span>
            <span className="tok-p">, </span>
            <span className="tok-s">'TypeScript'</span>
            <span className="tok-p">, </span>
            <span className="tok-s">'.NET'</span>
            <span className="tok-p">],</span>
            {'\n  '}loves<span className="tok-p">: [</span>
            <span className="tok-s">'testing'</span>
            <span className="tok-p">, </span>
            <span className="tok-s">'CI/CD'</span>
            <span className="tok-p">, </span>
            <span className="tok-s">'mentoring'</span>
            <span className="tok-p">],</span>
            {'\n  '}ai<span className="tok-p">: [</span>
            <span className="tok-s">'Claude'</span>
            <span className="tok-p">, </span>
            <span className="tok-s">'Claude Code'</span>
            <span className="tok-p">],</span>
            {'\n  '}location<span className="tok-p">:</span> <span className="tok-s">'{profile.shortLocation}'</span>
            <span className="tok-p">,</span>
            {'\n'}
            <span className="tok-p">{'}'};</span>
            {'\n\n'}
            <span className="tok-c">// Recruiting? Let’s talk.</span>
            {'\n'}
            <span className="tok-v">paul</span>
            <span className="tok-p">.</span>
            <span className="tok-v">contact</span>
            <span className="tok-p">();</span>
            <span className="caret" />
          </pre>
        </div>
      </div>
    </section>
  );
}
