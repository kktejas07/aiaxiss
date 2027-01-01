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
  // Looping videos from MotionSites, compressed copies in public/assets/video (see README.md).
  orbVideo: '/assets/video/orb.mp4',
  videos: {
    mind: '/assets/video/mind.mp4', // Particle Mind
    earth: '/assets/video/earth.mp4', // Earth Night Edge
    layers: '/assets/video/layers.mp4', // Data Layers
    ribbon: '/assets/video/ribbon.mp4', // Blue Ribbon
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
  { title: 'Company', links: [['/', 'Home'], ['/about', 'About'], ['/careers', 'Careers'], ['/consultants', 'For consultants'], ['/insights', 'Insights'], ['/news', 'News'], ['/contact', 'Contact']] },
  { title: 'Services', links: [['/capabilities', 'All capabilities'], ['/solutions', 'Solutions overview'], ['/ai-integration', 'AI integration'], ['/product-development', 'Product development'], ['/mobile-apps', 'Mobile apps'], ['/application-support', 'Application support'], ['/it-support', 'IT support']] },
  { title: 'Domains', links: [['/banking', 'Banking and payments'], ['/hr-tech', 'HR tech'], ['/healthcare', 'Healthcare'], ['/education', 'Education'], ['/public-sector', 'Public sector']] },
  { title: 'Legal', links: [['/privacy', 'Privacy policy'], ['/terms', 'Terms of use']] },
];
export const sitemap = allPages.map((g) => ({ ...g, links: g.links.filter(([to]) => !isHidden(to)) }));

// The contact page with this topic already chosen in the form.
export const contactAbout = (topic: string) => `/contact?need=${encodeURIComponent(topic)}`;
// The Capabilities page opened on one capability.
export const capSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
