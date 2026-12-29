import { PageHero, Pill } from '../components/ui';
import { useMeta } from '../meta';
import { site } from '../site';

// Plain-language starting drafts. Have your legal counsel review them.
type Sec = [string, string[]];
const legal: Record<'privacy' | 'terms', { title: string; desc: string; h1: string[]; intro: string; updated: string; secs: Sec[] }> = {
  privacy: {
    title: 'Privacy policy | AI AXISS', desc: 'How AI AXISS collects, uses and protects personal information on this website.',
    h1: ['Privacy', 'policy', ''], intro: 'How AI AXISS collects, uses and protects personal information on this website.', updated: 'December 29, 2026',
    secs: [
      ['Information we collect', ['When you use the contact form we collect what you enter: your name, company, email address, the topic you choose and your message. If you email or call us, we receive whatever you choose to share.', 'When you apply for a job we collect your name, email address, phone number, LinkedIn profile if you give it, your note and the resume you upload. We use these only to consider you for work with us.', 'Our servers keep standard technical logs, such as IP address and browser type, for security and troubleshooting.']],
      ['How we use it', ['We use your information to reply to you, to discuss the services or roles you asked about, and to keep the website secure. We do not sell personal information.']],
      ['Cookies and analytics', ['This website does not set advertising cookies. It stores one preference in your browser, your choice of light or dark theme. If we add analytics later, we will update this policy first.']],
      ['Third-party services', ['Pages load fonts from Google Fonts and background videos from a content delivery network. Those providers receive your IP address as part of delivering the files.']],
      ['Sharing', ['We share information only with service providers who host and operate this website for us, or when the law requires it.']],
      ['Retention', ['We keep enquiries for as long as needed to respond and to maintain a record of our business conversations, then delete them.']],
      ['Your choices', ['You can ask us to show you, correct or delete the personal information we hold about you by emailing us.']],
      ['Security', ['We use access controls and encrypted connections to protect information. No method of transmission or storage is completely secure.']],
    ],
  },
  terms: {
    title: 'Terms of use | AI AXISS', desc: 'The terms that apply when you use the AI AXISS website.',
    h1: ['Terms', 'of', 'use'], intro: 'The terms that apply when you use this website.', updated: 'December 29, 2026',
    secs: [
      ['Using this site', ['This website gives general information about AI AXISS and its services. You may use it for lawful purposes only, and you may not attempt to disrupt it or gain unauthorised access to it.']],
      ['No offer or advice', ['Content on this site is for information. It is not an offer, a quote or professional advice. Any engagement with AI AXISS is governed by a separate written agreement.']],
      ['Intellectual property', ['The text, design and logos on this site belong to AI AXISS or its licensors. Other company and product names mentioned are the property of their owners.']],
      ['Sample content', ['Screens shown on solution pages are illustrative and use sample data.']],
      ['Third-party links', ['Links to other websites are provided for convenience. We are not responsible for their content.']],
      ['Disclaimer', ['This site is provided as is. We work to keep it accurate and available, but we make no warranties about its completeness or availability.']],
      ['Limitation of liability', ['To the extent the law allows, AI AXISS is not liable for losses arising from use of this website.']],
      ['Changes', ['We may update these terms. The date below shows when they were last changed.']],
    ],
  },
};

export function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const p = legal[kind];
  useMeta(p.title, p.desc);
  return (
    <>
      <PageHero eyebrow="Legal" h1={p.h1} intro={p.intro} cta="Contact us" />
      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <div className="border-t border-line">
          {p.secs.map(([h, paras], i) => (
            <div key={h} className="flex flex-wrap gap-x-12 gap-y-4 border-b border-line py-8">
              <h2 className="w-[280px] shrink-0 font-display text-[22px] font-medium"><span className="mr-3 text-sm text-ac">{String(i + 1).padStart(2, '0')}</span>{h}</h2>
              <div className="flex min-w-[280px] flex-1 flex-col gap-3 text-sub">{paras.map((t) => <p key={t}>{t}</p>)}</div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">Last updated: {p.updated}. Questions: <a className="text-ac" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </>
  );
}

export function NotFound() {
  useMeta('Page not found | AI AXISS', 'This page has moved or never existed.');
  return (
    <>
      <PageHero eyebrow="Error 404" h1={['This page', 'went', 'off the grid']} intro="The page you are looking for has moved or never existed. Try one of these instead." cta="Contact us" />
      <section className="mx-auto flex max-w-[1200px] flex-wrap gap-3 px-6 pb-24">
        <Pill to="/">Home</Pill><Pill to="/solutions">Solutions</Pill><Pill to="/capabilities">Capabilities</Pill><Pill to="/insights">Insights</Pill>
      </section>
    </>
  );
}
