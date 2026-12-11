import photo from '../assets/paul-inglis.webp';
import { currentEmployerStart, profile, visibleTestimonials } from '../data/profile';
import { formatDuration, formatRange, yearsSince } from '../lib/dates';
import { CheckShieldIcon, CodeIcon, RocketIcon, ServerIcon, SparkleIcon, UsersIcon } from './Icons';
import { Section } from './Section';

export function Availability() {
  const a = profile.availability;
  if (!a) return null;
  return (
    <aside className="availability" aria-label="Availability">
      <div className="container">
        <i className="pulse" aria-hidden />
        <strong>{a.headline}</strong>
        {a.detail && <span>{a.detail}</span>}
      </div>
    </aside>
  );
}

export function Stats() {
  const stats = [
    { value: `${yearsSince(profile.careerStartYear)}+`, label: 'years in software engineering' },
    { value: formatDuration(currentEmployerStart, null).split(' ')[0] + '+', label: `years at ${profile.employer}` },
    { value: `${yearsSince(2017)}+`, label: 'years building with React' },
    { value: String(profile.experience[0]?.roles.length ?? 0), label: `roles at ${profile.employer}, Lead → Principal` },
  ];
  return (
    <div className="container">
      <ul className="stats" aria-label="At a glance">
        {stats.map((s) => (
          <li key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function About() {
  return (
    <Section id="about" kicker="01 · about" title="Engineer, lead, mentor.">
      <div className="about-grid">
        <div className="about-copy">
          {profile.about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <ul className="core-skills" aria-label="Core strengths">
            {profile.coreSkills.map((s) => (
              <li key={s} className="chip chip-accent">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <figure className="about-photo" style={{ margin: 0 }}>
          <img src={photo} alt="Paul Inglis" width={640} height={640} loading="lazy" />
          <figcaption>{profile.location}</figcaption>
        </figure>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      kicker="02 · experience"
      title="Where I’ve made an impact."
      intro="From enterprise .NET delivery to leading modern React platforms."
    >
      <ol className="timeline">
        {profile.experience.map((job) => {
          const first = job.roles.at(-1);
          const last = job.roles[0];
          return (
            <li key={job.company} className="job">
              <div className="job-aside">
                <h3 className="job-company">
                  {'url' in job && job.url ? (
                    <a href={job.url} target="_blank" rel="noopener noreferrer">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                {first && last && <div className="job-tenure">{formatDuration(first.start, last.end)}</div>}
              </div>
              <ol className="roles">
                {job.roles.map((role) => (
                  <li key={role.title} className="role" data-current={role.end === null}>
                    <article className="role-card">
                      <div className="role-head">
                        <h4 className="role-title">
                          {role.title}
                          {role.end === null && <span className="role-badge">current</span>}
                        </h4>
                        <span className="role-dates">{formatRange(role.start, role.end)}</span>
                      </div>
                      {'summary' in role && role.summary && <p className="role-summary">{role.summary}</p>}
                      {role.highlights.length > 0 && (
                        <ul className="role-highlights">
                          {role.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  </li>
                ))}
              </ol>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

const groupIcons: Record<string, typeof CodeIcon> = {
  'Front end': CodeIcon,
  'AI-assisted engineering': SparkleIcon,
  'Testing & quality': CheckShieldIcon,
  'Back end & data': ServerIcon,
  'Delivery & DevOps': RocketIcon,
  Leadership: UsersIcon,
};

export function Skills() {
  return (
    <Section
      id="skills"
      kicker="03 · skills"
      title="The toolkit."
      intro="Deep front-end expertise, backed by years of full-stack .NET and a strong focus on quality and delivery."
    >
      <div className="skills-grid">
        {profile.skillGroups.map((g) => {
          const Icon = groupIcons[g.name] ?? CodeIcon;
          return (
            <div key={g.name} className="skill-card">
              <h3>
                <Icon /> {g.name}
              </h3>
              <ul>
                {g.skills.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function Testimonials() {
  if (visibleTestimonials.length === 0) return null;
  return (
    <Section id="testimonials" kicker="04 · testimonials" title="What colleagues say.">
      <div className="testimonials">
        {visibleTestimonials.map((t) => (
          <figure key={t.quote} className="testimonial">
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              {t.role}
              {t.company ? `, ${t.company}` : ''}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" kicker={visibleTestimonials.length ? '05 · education' : '04 · education'} title="Education.">
      {profile.education.map((e) => (
        <div key={e.institution} className="edu-card">
          <div>
            <h3>{e.qualification}</h3>
            <p>
              <a href={e.url} target="_blank" rel="noopener noreferrer">
                {e.institution}
              </a>
            </p>
            {e.note && <p>{e.note}</p>}
          </div>
          <span className="role-dates">
            {e.start} – {e.end}
          </span>
        </div>
      ))}
    </Section>
  );
}
