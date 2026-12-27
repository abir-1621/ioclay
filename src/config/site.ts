/**
 * Company facts. Every `null` is a placeholder that must be filled before launch
 * (tracked in PLACEHOLDERS.md). Components omit or mark anything that is null:
 * structured data skips the field, visible UI shows a [PLACEHOLDER] marker.
 * Never fill these with guesses.
 */
export type Office = {
  id: string;
  /** message key under `offices.<id>` for the city/label */
  hq: boolean;
  countryCode: string;
  timeZone: string;
  address: {
    street: string | null;
    city: string | null;
    postalCode: string | null;
    region: string | null;
  };
  phone: string | null;
  email: string | null;
};

export const site = {
  name: 'ioclay',
  /** Production origin, no trailing slash. Set NEXT_PUBLIC_SITE_URL in Vercel. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ioclay.com').replace(/\/$/, ''),

  legalName: null as string | null,
  foundingYear: null as number | null,
  teamSize: null as string | null,

  email: null as string | null,
  phone: null as string | null,
  whatsapp: null as string | null,

  /** Cal.com or Calendly URL. Set NEXT_PUBLIC_BOOKING_URL in Vercel. */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? null,

  /** Hours. Shown as a promise on the contact page, so only fill with a real commitment. */
  responseTimeHours: null as number | null,

  social: {
    linkedin: null as string | null,
    github: null as string | null,
    x: null as string | null,
  },

  offices: [
    {
      id: 'dhaka',
      hq: true,
      countryCode: 'BD',
      timeZone: 'Asia/Dhaka',
      address: { street: null, city: 'Dhaka', postalCode: null, region: null },
      phone: null,
      email: null,
    },
  ] satisfies Office[] as Office[],

  /** Home "Numbers" section. null renders a placeholder; never invent figures. */
  stats: {
    projectsDelivered: null as number | null,
    countriesServed: null as number | null,
    teamSize: null as number | null,
    avgEngagementMonths: null as number | null,
  },
} as const;

export const socialLinks = () =>
  Object.entries(site.social)
    .filter((entry): entry is [string, string] => typeof entry[1] === 'string')
    .map(([network, href]) => ({ network, href }));
