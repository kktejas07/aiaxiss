// Visitors write everything shown here, so it is only ever added as text, never as HTML.
const $ = (id) => document.getElementById(id);
const KEY = 'axiss-inbox-token';
const state = { kind: 'enquiries', enquiries: [], applications: [] };
const LABEL = { enquiries: 'Enquiries', applications: 'Applications' };

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}
const say = (text) => { $('msg').textContent = text; };

async function api(path, options = {}) {
  const res = await fetch('/api/' + path, { ...options, cache: 'no-store', headers: { Authorization: `Bearer ${sessionStorage.getItem(KEY)}`, 'Content-Type': 'application/json' } });
  if (res.status === 401) { signOut('That token was not accepted. Check ADMIN_TOKEN on the Backend app.'); throw new Error('401'); }
  if (res.status === 429) { signOut('Too many wrong tokens. Wait 10 minutes, then try again.'); throw new Error('401'); }
  if (!res.ok) throw new Error(String(res.status));
  return res;
}

function signOut(text = '') {
  sessionStorage.removeItem(KEY);
  state.enquiries = []; state.applications = [];
  $('list').replaceChildren();
  $('box').hidden = true; $('out').hidden = true; $('login').hidden = false;
  say(text);
}

async function load() {
  say('Loading…');
  $('login').hidden = true;
  try {
    const [e, a] = await Promise.all([api('enquiries'), api('applications')]);
    state.enquiries = await e.json(); state.applications = await a.json();
  } catch (err) {
    if (err.message !== '401') { $('login').hidden = false; say("Couldn't load the inbox. Check that the backend is connected to its database, then try again."); }
    return;
  }
  $('box').hidden = false; $('out').hidden = false;
  say(''); render();
}

// ---- Reply drafts: starting points to edit, not finished answers ----
const SIGN = 'Regards,\nAI AXISS\nhr@aiaxiss.com | +1 609-434-9913';
const first = (name) => name.trim().split(/\s+/)[0];
const QUESTIONS = {
  'AI and tech staffing': ['Which roles do you need, and how many people?', 'Should they work onshore, offshore or both?', 'When should they start, and for how long?'],
  'Application support': ['Which applications need support, and what are they built with?', 'What hours of cover do you need?', 'Who supports them today?'],
  'IT support': ['How many people and locations need support?', 'What hours of cover do you need?', 'Who supports them today?'],
};
const DEFAULT_QUESTIONS = ['What problem should this solve, and for whom?', 'Which systems does it need to work with?', 'Do you have a target date?'];

function drafts(kind, r) {
  const hi = `Hi ${first(r.name)},\n\n`;
  if (kind === 'enquiries') {
    const topic = r.need && r.need !== 'Something else' ? ` about ${r.need}` : '';
    const subject = `Your enquiry to AI AXISS${topic}`;
    const list = (Object.hasOwn(QUESTIONS, r.need || '') ? QUESTIONS[r.need] : DEFAULT_QUESTIONS).map((q) => `- ${q}`).join('\n');
    return [
      ['Ask for details', subject, `${hi}Thank you for contacting AI AXISS${topic}.\n\nSo the right person can help you, could you tell us:\n${list}\n\nIf a call is easier, send two times that suit you and your time zone.\n\n${SIGN}`],
      ['Offer a call', subject, `${hi}Thank you for contacting AI AXISS${topic}.\n\nWe would like to hear more on a short call. Could you send two times that suit you this week or next, with your time zone?\n\n${SIGN}`],
      ['Not a fit', subject, `${hi}Thank you for contacting AI AXISS${topic}.\n\nThis is not something we can take on at the moment, so we would rather tell you now than keep you waiting. We wish you well with it.\n\n${SIGN}`],
    ];
  }
  const general = !r.job_title || r.job_title === 'General application';
  const role = general ? '' : ` for the ${r.job_title} role`;
  const subject = general ? 'Your application to AI AXISS' : `Your application: ${r.job_title}`;
  return [
    ['Application received', subject, `${hi}Thank you for applying to AI AXISS${role}. We have your resume and will review it.\n\nWe will email you if we would like to talk further.\n\n${SIGN}`],
    ['Invite to a first call', subject, `${hi}Thank you for applying to AI AXISS${role}. We would like to have a first call with you.\n\nCould you send:\n- Two times that suit you, with your time zone\n- Your notice period\n\n${SIGN}`],
    ['Not moving forward', subject, `${hi}Thank you for applying to AI AXISS${role} and for the time you put into it.\n\nWe will not be moving forward with your application this time. We wish you well in your search.\n\n${SIGN}`],
  ];
}

function draftBox(kind, r) {
  const all = drafts(kind, r);
  const pick = el('select');
  all.forEach(([label], i) => pick.append(el('option', { value: i, textContent: label })));
  const subject = el('input', { type: 'text' });
  const body = el('textarea');
  const fill = () => { [, subject.value, body.value] = all[pick.value]; };
  pick.onchange = fill; fill();
  const open = el('button', { type: 'button', className: 'main', textContent: 'Open in email app' });
  open.onclick = () => {
    location.href = `mailto:${encodeURIComponent(r.email)}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body.value.replace(/\n/g, '\r\n'))}`;
  };
  const copy = el('button', { type: 'button', textContent: 'Copy text' });
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(body.value); copy.textContent = 'Copied'; } catch { body.select(); copy.textContent = 'Press Ctrl+C to copy'; }
  };
  return el('div', { className: 'draft' },
    el('label', {}, 'Draft', pick), el('label', {}, 'Subject', subject), el('label', {}, 'Message', body),
    el('div', { className: 'row' }, open, copy, el('span', { className: 'hint', textContent: 'Nothing is sent from here. After sending, mark it as replied.' })));
}

async function download(r) {
  try {
    const blob = await (await api(`applications/${r.id}/resume`)).blob();
    const a = el('a', { href: URL.createObjectURL(blob), download: r.resume_name });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  } catch { say("Couldn't download that resume. Try again."); }
}

async function setStatus(kind, r, status) {
  try { await api(`${kind}/${r.id}/status`, { method: 'POST', body: JSON.stringify({ status }) }); r.status = status; say(''); render(); } catch { say("Couldn't save the status. Try again."); return false; }
  return true;
}

function card(kind, r) {
  const app = kind === 'applications';
  const when = new Date(r.created_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  const status = el('select', { ariaLabel: `Status of ${r.name}` });
  for (const s of ['new', 'replied', 'closed']) status.append(el('option', { value: s, textContent: s[0].toUpperCase() + s.slice(1), selected: s === r.status }));
  status.onchange = async () => { if (!(await setStatus(kind, r, status.value))) status.value = r.status; };
  const reply = el('button', { type: 'button', className: 'main', textContent: 'Draft a reply' });
  const node = el('article', {},
    el('div', { className: 'top' }, el('h2', { textContent: r.name }), el('span', { className: `tag ${r.status}`, textContent: r.status })),
    el('p', { className: 'meta', textContent: [app ? r.job_title || 'General application' : r.need, r.company, when].filter(Boolean).join(' · ') }),
    el('p', { className: 'text', textContent: [r.email, r.phone, r.linkedin].filter(Boolean).join('\n') }),
    (r.message || r.note) && el('p', { className: 'text', textContent: r.message || r.note }));
  const row = el('div', { className: 'row' }, reply);
  if (app) { const b = el('button', { type: 'button', textContent: 'Download resume' }); b.onclick = () => download(r); row.append(b); }
  row.append(status);
  node.append(row);
  reply.onclick = () => {
    const open = node.querySelector('.draft');
    if (open) { open.remove(); reply.textContent = 'Draft a reply'; } else { node.append(draftBox(kind, r)); reply.textContent = 'Close draft'; }
  };
  return node;
}

function render() {
  for (const b of document.querySelectorAll('[data-kind]')) {
    const k = b.dataset.kind;
    b.textContent = `${LABEL[k]} (${state[k].filter((r) => r.status === 'new').length} new)`;
    b.setAttribute('aria-pressed', String(k === state.kind));
  }
  const f = $('filter').value;
  const rows = state[state.kind].filter((r) => f === 'all' || (f === 'open' ? r.status !== 'closed' : r.status === f));
  $('list').replaceChildren(...(rows.length ? rows.map((r) => card(state.kind, r)) : [el('p', { className: 'hint', textContent: 'Nothing here.' })]));
}

for (const b of document.querySelectorAll('[data-kind]')) b.onclick = () => { state.kind = b.dataset.kind; render(); };
$('filter').onchange = render;
$('refresh').onclick = load;
$('out').onclick = () => signOut();
$('login').onsubmit = (e) => { e.preventDefault(); sessionStorage.setItem(KEY, $('token').value.trim()); $('token').value = ''; load(); };
if (sessionStorage.getItem(KEY)) load(); else $('login').hidden = false;
