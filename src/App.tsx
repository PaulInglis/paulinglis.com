import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Nav, type NavItem } from './components/Nav';
import { About, Availability, Education, Experience, Skills, Stats, Testimonials } from './components/Sections';
import { visibleTestimonials } from './data/profile';

const hasTestimonials = visibleTestimonials.length > 0;

const NAV: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  ...(hasTestimonials ? [{ id: 'testimonials', label: 'Testimonials' }] : []),
  { id: 'education', label: 'Education' },
];

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="backdrop" aria-hidden />
      <Availability />
      <Nav items={NAV} />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Experience />
        <Skills />
        <Testimonials />
        <Education />
        <Contact kicker={hasTestimonials ? '06 · contact' : '05 · contact'} />
      </main>
      <Footer />
    </>
  );
}
