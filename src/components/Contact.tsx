import { useState, type FormEvent } from 'react';
import codingOutdoors from '../assets/coding-outdoors.webp';
import { profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon, SendIcon } from './Icons';
import { Section } from './Section';

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
const ENDPOINT = 'https://api.web3forms.com/submit';

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'success' } | { kind: 'error'; message: string };

function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  if (!ACCESS_KEY) {
    return (
      <div className="form">
        <p className="form-note">
          The contact form isn’t configured yet. Please email{' '}
          <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.
        </p>
      </div>
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('botcheck')) return; // honeypot tripped – silently drop

    setStatus({ kind: 'sending' });
    data.append('access_key', ACCESS_KEY as string);
    data.append('subject', `paulinglis.com enquiry from ${String(data.get('name') ?? 'someone')}`);
    data.append('from_name', 'paulinglis.com');

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      const json = (await res.json()) as { success?: boolean; message?: string };
      if (res.ok && json.success) {
        setStatus({ kind: 'success' });
        form.reset();
      } else {
        setStatus({ kind: 'error', message: json.message ?? 'Something went wrong.' });
      }
    } catch {
      setStatus({ kind: 'error', message: 'Network error – please try again or email me directly.' });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" name="name" autoComplete="name" required maxLength={100} />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={200} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-company">
          Company <em>(optional)</em>
        </label>
        <input id="cf-company" name="company" autoComplete="organization" maxLength={150} />
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          name="message"
          required
          maxLength={5000}
          placeholder="Tell me about the role, team and what you’re building…"
        />
      </div>
      <input type="checkbox" name="botcheck" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden />

      {status.kind === 'success' && (
        <p className="form-status" data-kind="success" role="status">
          Thanks — your message is on its way. I’ll get back to you soon.
        </p>
      )}
      {status.kind === 'error' && (
        <p className="form-status" data-kind="error" role="alert">
          {status.message}
        </p>
      )}

      <div>
        <button className="btn btn-primary" type="submit" disabled={status.kind === 'sending'}>
          <SendIcon /> {status.kind === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  );
}

export function Contact({ kicker }: { kicker: string }) {
  const links = [
    { href: `mailto:${profile.email}`, label: 'Email', value: profile.email, Icon: MailIcon },
    { href: profile.phoneHref, label: 'Phone', value: profile.phone, Icon: PhoneIcon },
    { href: profile.linkedin, label: 'LinkedIn', value: 'linkedin.com/in/paulinglis', Icon: LinkedInIcon, external: true },
    { href: profile.github, label: 'GitHub', value: 'github.com/PaulInglis', Icon: GitHubIcon, external: true },
  ];

  return (
    <Section
      id="contact"
      kicker={kicker}
      title="Let’s talk."
      intro="Have a role or project that needs a hands-on technical leader? Send a message or get in touch directly."
      className="contact"
      background={
        <div className="contact-bg" aria-hidden>
          <img src={codingOutdoors} alt="" loading="lazy" />
        </div>
      }
    >
      <div className="contact-grid">
        <ul className="contact-list">
          {links.map(({ href, label, value, Icon, external }) => (
            <li key={label}>
              <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className="icon">
                  <Icon />
                </span>
                <span>
                  <small>{label}</small>
                  {value}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <ContactForm />
      </div>
    </Section>
  );
}
