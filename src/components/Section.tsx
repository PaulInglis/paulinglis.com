import type { ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface SectionProps {
  id: string;
  kicker: string;
  title: string;
  intro?: ReactNode;
  className?: string;
  background?: ReactNode;
  children: ReactNode;
}

export function Section({ id, kicker, title, intro, className, background, children }: SectionProps) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id={id} className={`section ${className ?? ''}`} aria-labelledby={`${id}-title`}>
      {background}
      <div className="container" ref={ref} data-reveal>
        <header className="section-head">
          <span className="section-kicker">{kicker}</span>
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
