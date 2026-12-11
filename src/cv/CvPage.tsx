import { useEffect } from 'react';
import { ArrowLeftIcon, PrinterIcon } from '../components/Icons';
import { profile } from '../data/profile';
import { formatRange, yearsSince } from '../lib/dates';

export function CvPage() {
  // /cv/?print opens the print dialog straight away (used by "Download CV").
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('print')) {
      const t = window.setTimeout(() => window.print(), 400);
      return () => window.clearTimeout(t);
    }
  }, []);

  return (
    <>
      <div className="cv-toolbar">
        <a href="/" className="cv-btn cv-btn-ghost">
          <ArrowLeftIcon /> Back to site
        </a>
        <span className="cv-hint">Use “Save as PDF” as the destination to download.</span>
        <button type="button" className="cv-btn" onClick={() => window.print()}>
          <PrinterIcon /> Print / Save as PDF
        </button>
      </div>

      <main className="cv">
        <header className="cv-header">
          <div>
            <h1>{profile.name}</h1>
            <p className="cv-title">
              {profile.title} · React &amp; TypeScript · {yearsSince(profile.careerStartYear)}+ years’ experience
            </p>
          </div>
          <ul className="cv-contact">
            <li>{profile.location}</li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.phoneHref}>{profile.phone}</a>
            </li>
            <li>
              <a href={profile.linkedin}>linkedin.com/in/paulinglis</a>
            </li>
            <li>
              <a href={profile.siteUrl}>paulinglis.com</a>
            </li>
          </ul>
        </header>

        <section>
          <h2>Profile</h2>
          {profile.about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </section>

        <section>
          <h2>Core strengths</h2>
          <p className="cv-inline-list">{profile.coreSkills.join(' · ')}</p>
        </section>

        <section>
          <h2>Experience</h2>
          {profile.experience.map((job) => (
            <div key={job.company} className="cv-job">
              <h3>{job.company}</h3>
              {job.roles.map((role) => (
                <div key={role.title} className="cv-role">
                  <div className="cv-role-head">
                    <strong>{role.title}</strong>
                    <span>{formatRange(role.start, role.end)}</span>
                  </div>
                  {'summary' in role && role.summary && <p className="cv-role-summary">{role.summary}</p>}
                  {role.highlights.length > 0 && (
                    <ul>
                      {role.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ))}
        </section>

        <section>
          <h2>Technical skills</h2>
          <dl className="cv-skills">
            {profile.skillGroups.map((g) => (
              <div key={g.name}>
                <dt>{g.name}</dt>
                <dd>{g.skills.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Education</h2>
          {profile.education.map((e) => (
            <div key={e.institution} className="cv-role">
              <div className="cv-role-head">
                <strong>
                  {e.qualification} — {e.institution}
                </strong>
                <span>
                  {e.start} – {e.end}
                </span>
              </div>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
