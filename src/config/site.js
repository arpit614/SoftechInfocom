// ─────────────────────────────────────────────────────────────
//  Company details — edit these values once and they update
//  everywhere (header, footer, contact page and legal pages).
// ─────────────────────────────────────────────────────────────
export const site = {
  name: 'Softech Infocom Pvt. Ltd.',
  shortName: 'Softech Infocom',
  legalName: 'Softech Infocom Private Limited',
  tagline: 'Building Technology. Enabling Growth.',
  description:
    'Developing innovative digital products and software solutions that simplify processes and empower businesses.',

  email: 'info@softechinfocom.com',
  offices: [
    { city: 'New Delhi', address: '2/39, Subhash Nagar, New Delhi - 110027' },
    { city: 'Noida', address: 'Suite B2, 5th Floor, Sovereign Capital Gate, FC-12, Sector-16A, Film City, Noida - 201301' },
  ],

  website: 'https://softechinfocom.com',

  // Effective date shown on all policy pages
  legalEffectiveDate: '[Insert Date]',

  // Contact form delivery — https://web3forms.com (free).
  // Put the key in a .env file as VITE_WEB3FORMS_KEY=...
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
};

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
];

export const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { label: 'Cookie Policy', to: '/cookie-policy' },
  { label: 'Disclaimer', to: '/disclaimer' },
  { label: 'Refund Policy', to: '/refund-policy' },
];

/** True while a value is still a "[Placeholder]" from the content brief. */
export const isPlaceholder = (value) => typeof value === 'string' && value.startsWith('[');
