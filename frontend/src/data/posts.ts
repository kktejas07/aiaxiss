// Blog posts for the Insights page. To add a post, add an entry at the top of this list.
export type Post = { slug: string; title: string; date: string; category: string; minutes: number; excerpt: string; body: { h?: string; p: string[] }[] };

export const posts: Post[] = [
  {
    slug: 'ai-in-production',
    title: 'What it really takes to run AI in production',
    date: '2026-12-28', category: 'AI in production', minutes: 4,
    excerpt: 'A demo proves an idea. Production proves a system. The gap between the two is where most AI projects stall.',
    body: [
      { p: ['A working demo is the easy part of an AI project. It runs on clean examples, in front of a friendly audience, with someone watching the output. Production is different: real users, messy inputs, and nobody checking every answer. Most AI projects that stall do so in the space between those two.', 'The good news is that the gap is well understood. It comes down to a handful of engineering habits that are unglamorous and worth doing from the first sprint.'] },
      { h: 'Decide what "good" means before you build', p: ['You cannot improve what you have not defined. Before writing prompts or choosing a model, collect a set of real examples with the answers you would accept. That set becomes your test suite. Every change to a prompt, a model or a data source gets run against it, so you know whether the system got better or worse.'] },
      { h: 'Ground answers in your own data', p: ['A model on its own answers from what it learned in training. For business use, answers need to come from your documents, your records and your policies. Retrieval, where the system looks up relevant material and answers from it, keeps responses current and makes them checkable, because each answer can point to its source.'] },
      { h: 'Put guardrails where mistakes are expensive', p: ['Not every output carries the same risk. A draft email can be wrong and get corrected. A payment instruction cannot. Map where the system acts on its own and where a person approves first, and put the human check at the points where an error costs money, trust or compliance.'] },
      { h: 'Watch it after launch', p: ['AI systems drift. Data changes, user behaviour changes, and models get updated. Log inputs and outputs, sample them regularly, track cost and response time, and keep the test set growing with the cases that went wrong. Launch is the start of the work, not the end.'] },
      { p: ['None of this is exotic. It is ordinary software discipline applied to a new kind of component. Teams that treat AI that way ship systems people can rely on.'] },
    ],
  },
  {
    slug: 'add-ai-to-existing-software',
    title: 'How to add AI to software you already run',
    date: '2026-12-21', category: 'AI integration', minutes: 4,
    excerpt: 'You rarely need a new platform. The fastest wins come from putting AI inside the tools your teams already use.',
    body: [
      { p: ['When companies talk about adopting AI, the conversation often jumps to new platforms and large programmes. In practice, the quickest and safest gains come from adding AI to systems that already exist: the support desk, the document workflow, the internal portal people open every morning.'] },
      { h: 'Start with a task, not a technology', p: ['Look for work that is frequent, text-heavy and follows a pattern: summarising long documents, answering the same questions, pulling fields out of forms, drafting replies. These are tasks where current models are strong and where time saved is easy to measure.'] },
      { h: 'Meet people where they work', p: ['An assistant in a separate tab gets forgotten. The same assistant inside the ticket screen, with the customer history already loaded, gets used. Integration is mostly this: giving the model the right context at the right moment, and returning its output in the place where the person is already working.'] },
      { h: 'Keep the system of record in charge', p: ['Your existing applications hold the rules, the permissions and the audit trail. Let AI suggest, summarise and draft, and let the existing system keep deciding who can see and change what. This keeps security reviews simple, because access control has not moved.'] },
      { h: 'Pilot small, measure, then widen', p: ['Pick one team and one workflow. Run it for a few weeks on real work. Measure time saved and error rates against the old way. If the numbers hold, roll out to the next team. If they do not, you have learned cheaply.'] },
      { p: ['Adding AI this way is less dramatic than a platform launch, and far more likely to still be in use a year later.'] },
    ],
  },
  {
    slug: 'hire-on-real-work',
    title: 'Hire engineers on real work, not on resumes',
    date: '2026-12-14', category: 'Hiring and assessment', minutes: 3,
    excerpt: 'Resumes describe where someone has been. A practical assessment shows what they can do on Monday morning.',
    body: [
      { p: ['A resume is a list of places and titles. It tells you very little about whether a person can read unfamiliar code, find a bug, or explain a trade-off to a colleague. Yet many hiring processes spend most of their time on the resume and only a little on the work.'] },
      { h: 'Test the job, not trivia', p: ['The best assessment looks like a small piece of the real job. For a backend engineer, that might be fixing a failing endpoint in a small service. For a QA engineer, writing test cases for a feature with unclear requirements. Puzzle questions measure puzzle practice. Job-shaped tasks measure the job.'] },
      { h: 'Keep it short and fair', p: ['Good candidates have limited time. An assessment that takes about an hour, with clear instructions and a clear scoring guide, respects that. Score against the same criteria for everyone, so decisions are comparable and easier to defend.'] },
      { h: 'Look at how, not only what', p: ['Two candidates can reach the same answer in very different ways. One writes tests first and names things clearly. The other gets there by trial and error. A structured review of the approach tells you who will be easy to work with.'] },
      { h: 'Use AI tools the way the job does', p: ['Engineers now work with AI assistants every day. Decide deliberately whether your assessment allows them. If the job does, the fair test is whether a candidate can direct those tools well and check their output.'] },
      { p: ['Assessing real work takes a little more preparation than reading resumes. It pays back the first week a new hire starts contributing.'] },
    ],
  },
  {
    slug: 'application-support-done-well',
    title: 'What good application support looks like',
    date: '2026-12-07', category: 'Application support', minutes: 3,
    excerpt: 'Support is not only fixing what breaks. Done well, it steadily removes the reasons things break.',
    body: [
      { p: ['Every business-critical application needs people who keep it running. The difference between average and good support is rarely speed alone. It is whether the same problems keep coming back.'] },
      { h: 'Know the system before the first incident', p: ['A support team that learns an application during an outage is learning at the worst possible time. Good onboarding means reading the code, mapping the integrations, and writing runbooks for the common failures before taking over.'] },
      { h: 'Clear ownership for every incident', p: ['When something fails, one named person owns it until it is resolved. They coordinate, they update the business in plain language, and they make sure the incident is written up afterwards. Shared ownership usually means no ownership.'] },
      { h: 'Fix causes, not only symptoms', p: ['Restarting a service clears the alert. Finding out why it needed restarting clears the problem. Keep a list of recurring issues and spend part of every cycle removing them at the source. Over time the ticket volume falls, and the team gets time back for improvements.'] },
      { h: 'Report what matters', p: ['A useful support report shows incidents by cause, time to resolve, what was fixed for good, and what is still at risk. It should be short enough that people read it.'] },
      { p: ['Good support is quiet. The measure of success is how rarely the business has to think about the application at all.'] },
    ],
  },
  {
    slug: 'one-team-two-time-zones',
    title: 'Making onshore and offshore work as one team',
    date: '2026-11-30', category: 'Delivery', minutes: 3,
    excerpt: 'Two locations can mean handoff problems or round-the-clock progress. The difference is in how the team is set up.',
    body: [
      { p: ['Splitting a team across the United States and India is common, and it goes wrong in familiar ways: requirements lost in handoffs, one side waiting a day for answers, two groups that never quite trust each other. It also goes right, and when it does the team makes progress nearly around the clock.'] },
      { h: 'One team, one backlog', p: ['The most important decision is structural. If onshore writes requirements and offshore implements them, you have built a handoff into every task. One shared backlog, with people in both locations picking up the same kind of work, removes it.'] },
      { h: 'Protect the overlap hours', p: ['There are a few hours each day when both locations are working. Use them for the conversations that need real-time discussion: planning, design questions, unblocking. Everything else can be written down.'] },
      { h: 'Write things down properly', p: ['A distributed team runs on written context. Decisions, the reasons for them, and the current state of the work should be findable without asking anyone. A clear end-of-day note from one location becomes a running start for the other.'] },
      { h: 'Give both sides the full picture', p: ['People do better work when they understand the customer and the goal. Include everyone in demos and reviews, and rotate who presents. A team that shares the context shares the ownership.'] },
      { p: ['Distance is a fact. Whether it becomes a cost or an advantage is a matter of how the team is organised.'] },
    ],
  },
];
