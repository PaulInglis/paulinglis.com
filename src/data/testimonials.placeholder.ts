import type { Testimonial } from './profile';

/** DEV ONLY – dummy quotes to preview the testimonials layout. Never shipped. */
export const placeholderTestimonials: Testimonial[] = [
  {
    quote: 'Placeholder: a quote from a manager about Paul’s technical leadership and Paul’s impact on delivery.',
    name: 'Placeholder Name',
    role: 'Engineering Manager',
    company: 'Company',
  },
  {
    quote: 'Placeholder: a quote from a colleague about Paul’s mentoring, code reviews and how Paul raises the bar for the team.',
    name: 'Placeholder Name',
    role: 'Senior Developer',
    company: 'Company',
  },
  {
    quote: 'Placeholder: a quote from a product owner about working with Paul to turn product goals into pragmatic technical plans.',
    name: 'Placeholder Name',
    role: 'Product Owner',
    company: 'Company',
  },
] as Testimonial[];
