// Anything in [SQUARE BRACKETS] is a placeholder. Visitors never see one: it stays hidden until you fill it in (see content.ts).
export const site = {
  name: 'AI AXISS',
  wordmark: '(AI_AXISS)',
  email: '[YOUR EMAIL]',
  phoneUS: '[YOUR US PHONE]',
  phoneIN: '[YOUR INDIA PHONE]',
  whatsapp: '[YOUR WHATSAPP NUMBER]',
  calendarUrl: '', // e.g. https://cal.com/your-name — shown as "Book a call" when set
  addressUS: '[YOUR US ADDRESS]',
  addressIN: '[YOUR INDIA ADDRESS]',
  founderPhoto: '', // e.g. /founder.jpg in public/ — shown on About when set
  linkedin: 'https://www.linkedin.com/in/krishna-chintakayala',
  // POST endpoint for the contact form (Formspree, your own API, etc.). When empty the form opens the visitor's email app, addressed to `email`.
  // With neither set, the Contact page points to LinkedIn instead of showing a form that cannot deliver.
  formEndpoint: '',
  // Looping videos from MotionSites. Download them into public/assets/ before launch and point these at the local copies.
  orbVideo: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260421_072701_f6a01abb-eb30-4559-9d6e-774362defbc3.mp4',
  videos: {
    mind: 'https://d8j0ntlcm91z4.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/hf_20260805_194708_00125347-2b0b-415a-b0da-8becba502d80.mp4', // Particle Mind
    earth: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260815_075403_cdef1498-fe05-4e5a-9c3e-b59842b982ee.mp4', // Earth Night Edge
    layers: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261020_063332_83c523d2-8bc7-44d5-aed3-fb3f42082a75.mp4', // Data Layers
    ribbon: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4', // Blue Ribbon
  },
  clients: ['IBM', 'Apple', 'Barclays', 'PayPal', 'Mastercard', 'Fidelity', 'Vanguard', 'Comcast', 'Capgemini', 'Infosys', 'Cognizant', 'State of New Jersey'],
};
export const nav = [
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/about', label: 'About' },
];

// Every page on the site, grouped. The menu and footer use `sitemap` from content.ts, which drops unfinished pages.
export const allPages: { title: string; links: [string, string][] }[] = [
  { title: 'Company', links: [['/', 'Home'], ['/about', 'About'], ['/careers', 'Careers'], ['/consultants', 'For consultants'], ['/insights', 'Insights'], ['/case-studies', 'Case studies'], ['/contact', 'Contact']] },
  { title: 'Services', links: [['/capabilities', 'All capabilities'], ['/solutions', 'Solutions overview'], ['/ai-integration', 'AI integration'], ['/product-development', 'Product development'], ['/mobile-apps', 'Mobile apps'], ['/application-support', 'Application support'], ['/it-support', 'IT support']] },
  { title: 'Domains', links: [['/banking', 'Banking and payments'], ['/hr-tech', 'HR tech'], ['/healthcare', 'Healthcare'], ['/education', 'Education'], ['/public-sector', 'Public sector']] },
  { title: 'Legal', links: [['/privacy', 'Privacy policy'], ['/terms', 'Terms of use']] },
];
