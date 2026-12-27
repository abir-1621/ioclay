/**
 * Client testimonials. Add only real, approved quotes (with written permission).
 * While this list is empty the site renders clearly marked placeholders.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  photo?: string;
};

export const testimonials: Testimonial[] = [];

/** Client logos for the trust bar: { src: '/clients/acme.svg', alt: 'Acme' }. Real, approved logos only. */
export const clientLogos: { src: string; alt: string }[] = [];

/** Certifications and partner badges. Real, verifiable ones only. */
export const certifications: { src: string; alt: string }[] = [];
