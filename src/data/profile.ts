/**
 * Single source of truth for all site content. The main site (/) and the
 * printable CV (/cv/) both render from this file.
 *
 * Sources: LinkedIn profile export (Dec 2026) and the previous paulinglis.com.
 * Anything marked TODO is waiting on content from Paul – empty values are
 * hidden on the site rather than shown as placeholders.
 */

import { placeholderTestimonials } from './testimonials.placeholder';

export interface Role {
  title: string;
  /** ISO year-month ("2024-09") or year ("2003"). */
  start: string;
  /** ISO year-month, or null for current role. */
  end: string | null;
  location?: string;
  summary?: string;
  highlights: string[];
}

export interface Job {
  company: string;
  url?: string;
  roles: Role[];
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company?: string;
}

export interface Availability {
  /** Short line shown in the banner, e.g. "Open to Principal / Staff Frontend roles". */
  headline: string;
  /** Optional detail, e.g. "Remote or hybrid (Edinburgh) · 3 months' notice". */
  detail?: string;
}

export const profile = {
  name: 'Paul Inglis',
  title: 'Principal Developer',
  employer: 'Zonal',
  location: 'Tranent, East Lothian · Edinburgh, UK',
  shortLocation: 'Edinburgh, UK',
  siteUrl: 'https://paulinglis.com',
  email: 'paul.inglis@gmail.com',
  phone: '+44 7715 119973',
  phoneHref: 'tel:+447715119973',
  linkedin: 'https://www.linkedin.com/in/paulinglis/',
  github: 'https://github.com/PaulInglis',
  /** First year of commercial experience – drives the "years of experience" figure. */
  careerStartYear: 2003,

  tagline:
    'I build fast, well-tested React and TypeScript front ends, and lead the teams and platforms behind them.',

  about: [
    'I’m a Principal Developer at Zonal with over two decades of commercial software engineering behind me. I started out designing and building applications and services on the Microsoft stack — C#, ASP.NET, SQL Server — and for the last decade I’ve focused on front-end engineering with React and TypeScript.',
    'Along the way I’ve delivered projects for enterprise and consumer markets: internal web solutions, enterprise services, desktop applications and SharePoint sites. At Zonal I’ve gone from leading a front-end team, through Technical Lead, to Principal Developer — building shared component libraries, raising the bar on testing, and improving the CI/CD pipelines teams rely on every day.',
    'These days I work AI-first. Claude and Claude Code are part of how I design, build, review and test software every day, and I pair that with the engineering judgement to know what good looks like. The result is faster delivery without lowering the quality bar.',
    'I believe in well-crafted software, best practices and constant improvement, while staying pragmatic and professional about what actually needs to ship.',
  ],

  availability: {
    headline: 'Open to Tech Lead, Lead Developer & Principal Developer roles',
    detail: 'Edinburgh / East Lothian · hybrid preferred · 1 month’s notice',
  } as Availability | null,

  experience: [
    {
      company: 'Zonal',
      url: 'https://www.zonal.co.uk',
      roles: [
        {
          title: 'Principal Developer',
          start: '2024-09',
          end: null,
          location: 'Edinburgh',
          summary: 'Senior technical leader across product engineering, setting direction for how teams design, build and ship software.',
          highlights: [
            'Set technical direction and architecture across teams, keeping standards, patterns and tooling consistent.',
            'Act as a technical authority and escalation point for complex design decisions and cross-team problems.',
            'Mentor and coach engineers at every level, raising the bar through code review, pairing and shared best practice.',
            'Work with product and engineering leadership to turn product goals into pragmatic, deliverable technical plans.',
            'Champion quality and developer experience: testing strategy, CI/CD and the shared component library.',
            'Work AI-first, using Claude and Claude Code across design, implementation, refactoring, testing and code review to deliver faster at the same quality.',
          ],
        },
        {
          title: 'Technical Lead',
          start: '2021-11',
          end: '2024-09',
          location: 'Edinburgh',
          summary: 'Technical lead for a cross-functional product team.',
          highlights: [
            'Owned technical design and delivery for the team’s React / TypeScript front ends and the .NET Core APIs behind them.',
            'Led architecture discussions, code review and technical decision-making within the team.',
            'Mentored developers and set team standards for coding, testing and build pipelines.',
            'Worked with the product owner to scope, estimate and prioritise work, balancing new features with technical health.',
          ],
        },
        {
          title: 'Lead Product Engineer',
          start: '2017-04',
          end: '2021-11',
          location: 'Edinburgh',
          summary: 'Front-end lead in the product development team.',
          highlights: [
            'Built React front ends on top of a custom .NET Core API back end.',
            'Led a team of 3 front-end developers, working alongside 5 back-end developers, 2 testers and a product owner.',
            'Built a company-wide custom UI component library.',
            'Delivered end-to-end testing with Cypress, and unit testing with Jest and React Testing Library.',
            'Created build-pipeline templates and improved CI/CD.',
          ],
        },
      ],
    },
    {
      company: 'Sopra Steria',
      url: 'https://www.soprasteria.co.uk',
      roles: [
        {
          title: 'Senior Developer',
          start: '2005-06',
          end: '2017-03',
          highlights: [
            'Delivered large-scale ASP.NET MVC deployments across the full systems development lifecycle.',
            'Built websites for around 15 clients.',
            'Handled database and server administration, sometimes on client sites.',
            'Guided a 4-person support team.',
          ],
        },
      ],
    },
    {
      company: 'Angove Ltd.',
      roles: [{ title: 'Developer', start: '2004-08', end: '2005-04', highlights: [] }],
    },
    {
      company: 'iTUM Ltd',
      roles: [{ title: 'Developer', start: '2003', end: '2004', location: 'Edinburgh', highlights: [] }],
    },
  ] satisfies Job[],

  /** Headline skills shown prominently in the hero and at the top of the CV. */
  coreSkills: ['React', 'TypeScript', 'AI-assisted development (Claude)', 'Component libraries', 'Front-end testing', 'CI/CD', 'Technical leadership'],

  skillGroups: [
    {
      name: 'Front end',
      skills: ['React', 'TypeScript', 'JavaScript', 'Redux', 'HTML5', 'CSS3 / SCSS', 'CSS Modules', 'Responsive design', 'Storybook', 'Component libraries', 'jQuery'],
    },
    {
      name: 'AI-assisted engineering',
      skills: ['Claude', 'Claude Code', 'AI-assisted development', 'AI-assisted code review', 'AI-assisted testing & refactoring', 'Prompt engineering'],
    },
    {
      name: 'Testing & quality',
      skills: ['Jest', 'React Testing Library', 'Cypress', 'NUnit', 'TDD', 'BDD', 'Linting', 'Refactoring legacy code'],
    },
    {
      name: 'Back end & data',
      skills: ['Node.js', 'C#', '.NET Core', 'ASP.NET MVC', 'Web API', 'RESTful APIs', 'SignalR', 'WCF', 'Microservices', 'SQL Server / T-SQL'],
    },
    {
      name: 'Delivery & DevOps',
      skills: ['CI/CD', 'Azure', 'Build pipeline templates', 'TeamCity', 'MSBuild', 'Agile (Scrum)', 'Performance tuning & caching'],
    },
    {
      name: 'Leadership',
      skills: ['Technical leadership', 'Mentoring', 'Collaboration', 'Problem solving', 'Requirements analysis', 'SOLID / OO design'],
    },
  ] satisfies SkillGroup[],

  education: [
    {
      institution: 'Heriot-Watt University',
      url: 'https://www.hw.ac.uk',
      qualification: 'BSc Combined Studies (Computer Science)',
      start: '1998',
      end: '2001',
      note: 'Started on Computing & Electrical Engineering before moving to pure Computer Science.',
    },
  ],

  /**
   * Real testimonials only (with each person's permission). While this is
   * empty, `npm run dev` shows the dummy quotes from testimonials.placeholder.ts
   * for layout purposes; production builds hide the section entirely.
   */
  testimonials: [] as Testimonial[],

  photoCredits: [
    {
      description: 'Coding outdoors',
      author: 'Steve Halama',
      source: 'Unsplash',
      sourceUrl: 'https://unsplash.com/photos/Yhc7YGZlz3g',
    },
  ],
} as const;

export type Profile = typeof profile;

/** Start of the first role at the current employer (drives tenure figures). */
export const currentEmployerStart: string = profile.experience[0]?.roles.at(-1)?.start ?? '2017-04';

/**
 * Testimonials to render. Placeholders are dev-only: Vite replaces
 * import.meta.env.DEV with `false` in production, so they are tree-shaken out.
 */
export const visibleTestimonials: Testimonial[] =
  profile.testimonials.length > 0 ? profile.testimonials : import.meta.env.DEV ? placeholderTestimonials : [];
