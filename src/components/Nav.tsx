import { useEffect, useState } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';
import { CloseIcon, MenuIcon } from './Icons';

export interface NavItem {
  id: string;
  label: string;
}

export function Nav({ items }: { items: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ids] = useState(() => items.map((i) => i.id));
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="nav" data-scrolled={scrolled || open}>
      <nav className="container" aria-label="Main">
        <a className="nav-brand" href="#top" onClick={close}>
          <span className="mark" aria-hidden>
            PI
          </span>
          <span>paul.inglis</span>
        </a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
        <ul id="nav-links" className="nav-links" data-open={open}>
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={active === item.id ? 'true' : undefined} onClick={close}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a className="btn btn-primary nav-cta" href="#contact" onClick={close}>
              Get in touch
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
