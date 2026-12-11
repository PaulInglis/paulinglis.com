import { profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './Icons';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div>
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>
            Photography:{' '}
            {profile.photoCredits.map((c, i) => (
              <span key={c.sourceUrl}>
                {i > 0 && ', '}
                <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer">
                  {c.description}
                </a>{' '}
                by {c.author} on {c.source}
              </span>
            ))}
            .
          </p>
        </div>
        <div className="footer-social">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
