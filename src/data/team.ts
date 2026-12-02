export interface FounderProfile {
  name: string;
  role: string;
  image: string;
  location: string;
  quote: string;
  bios: string[];
  principles: {
    label: string;
    detail: string;
  }[];
}

export const FOUNDER_DATA: FounderProfile = {
  name: 'Vaishnavi Ahuja',
  role: 'FOUNDER & CEO, URBRAND 360',
  image: '/team/founder-vaishnavi-ahuja.webp',
  location: 'Indore, Madhya Pradesh, India · Working worldwide',
  quote:
    'Our promise to you: a dedicated practice, a clear plan, honest reporting and a founder who is personally accountable for the quality of our work.',
  bios: [
    'Vaishnavi is the founder and CEO of URBrand 360. She brings around 4 years of diverse corporate experience across several fast-paced industries, including serving as Vice President of a fractional marketing company, where she worked on marketing and growth for multiple businesses.',
    'Combining entrepreneurial vision with cross-industry experience, she brings a strategic, results-driven perspective to brand growth, operational leadership and market positioning.',
    'She leads URBrand 360 with one principle: clients should always feel informed, supported and confident in the direction we are taking their business.',
  ],
  principles: [
    {
      label: '01 · STRATEGIC POSITIONING',
      detail: 'Clarity on who you are, who you serve, and how your brand commands authority.',
    },
    {
      label: '02 · FRACTIONAL LEADERSHIP',
      detail: 'Senior executive marketing direction and operational rhythm without bloated overhead.',
    },
    {
      label: '03 · PERSONAL ACCOUNTABILITY',
      detail: 'Transparent communication, honest reporting, and founder-level ownership of outcomes.',
    },
  ],
};

