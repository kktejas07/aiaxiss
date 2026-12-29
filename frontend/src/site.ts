const apiBase = (import.meta.env.VITE_API_URL ?? 'https://api.aiaxiss.com').replace(/\/$/, '');

export const site = {
  name: 'AI AXISS',
  url: 'https://aiaxiss.com',
  email: 'hr@aiaxiss.com',
  phone: '+1 609-434-9913',
  phoneTel: '+16094349913',
  calendarUrl: '', // e.g. https://cal.com/your-name — shown as "Book a call" on the Contact page when set
  linkedin: 'https://www.linkedin.com/in/krishna-chintakayala',
  // The contact form posts here (the Express backend in ../backend). Override the API address with VITE_API_URL at build time.
  formEndpoint: `${apiBase}/api/contact`,
  // Job applications with a resume post here.
  applyEndpoint: `${apiBase}/api/apply`,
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
  { to: '/news', label: 'News' },
  { to: '/about', label: 'About' },
];

// Every page on the site, grouped. Used by the "All pages" menu and the footer.
// Pages that are kept in the code but hidden from the site: no address, no menu, footer or hub links.
// To show a page again, remove its name from this list and add its address back to public/sitemap.xml.
export const hiddenPages = ['education'];
export const isHidden = (path?: string) => !!path && hiddenPages.includes(path.replace(/^\//, ''));

const allPages: { title: string; links: [string, string][] }[] = [
  { title: 'Company', links: [['/', 'Home'], ['/about', 'About'], ['/careers', 'Careers'], ['/consultants', 'For consultants'], ['/insights', 'Insights'], ['/contact', 'Contact']] },
  { title: 'Services', links: [['/capabilities', 'All capabilities'], ['/solutions', 'Solutions overview'], ['/ai-integration', 'AI integration'], ['/product-development', 'Product development'], ['/mobile-apps', 'Mobile apps'], ['/application-support', 'Application support'], ['/it-support', 'IT support']] },
  { title: 'Domains', links: [['/banking', 'Banking and payments'], ['/hr-tech', 'HR tech'], ['/healthcare', 'Healthcare'], ['/education', 'Education'], ['/public-sector', 'Public sector']] },
  { title: 'Legal', links: [['/privacy', 'Privacy policy'], ['/terms', 'Terms of use']] },
];
export const sitemap = allPages.map((g) => ({ ...g, links: g.links.filter(([to]) => !isHidden(to)) }));
