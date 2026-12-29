// Open roles shown on the Careers page. `posted` must be the real date the role went live on the site.
// To add a role, add an entry at the top with today's date. To close one, delete its entry.
export type Job = { id: string; title: string; team: string; location: string; type: string; posted: string; summary: string; duties: string[]; requirements: string[] };

export const jobs: Job[] = [
  {
    id: 'ai-ml-engineer', title: 'AI / ML Engineer', team: 'AI solutions', location: 'Hyderabad, India or Princeton, NJ', type: 'Full time', posted: '2026-12-30',
    summary: 'Build AI assistants, agents and retrieval systems for enterprise clients and for our own products.',
    duties: ['Design and build LLM-based features: retrieval, agents and document intelligence', 'Create evaluation sets and guardrails, and monitor systems after launch', 'Integrate AI features into existing client applications and data', 'Work with product and client teams to turn business needs into working software'],
    requirements: ["Bachelor's degree in computer science, engineering or a related field", 'Professional experience building software in Python', 'Hands-on experience with LLM APIs, prompt design and retrieval techniques', 'Clear written and spoken communication'],
  },
  {
    id: 'backend-engineer', title: 'Backend Engineer (Python)', team: 'Engineering', location: 'Hyderabad, India or Princeton, NJ', type: 'Full time', posted: '2026-12-30',
    summary: 'Design and build the APIs, services and data models behind our products and client systems.',
    duties: ['Build and maintain REST APIs and services with Python and FastAPI', 'Model data and write efficient SQL for PostgreSQL', 'Write tests and take part in code reviews', 'Deploy and operate services on AWS with CI/CD'],
    requirements: ["Bachelor's degree in computer science, engineering or a related field", 'Professional experience with Python and a web framework', 'Strong SQL and data modelling skills', 'Experience with cloud deployment and version control'],
  },
  {
    id: 'frontend-mobile-developer', title: 'Frontend / Mobile Developer (React, React Native)', team: 'Engineering', location: 'Hyderabad, India or Princeton, NJ', type: 'Full time', posted: '2026-12-30',
    summary: 'Build web and mobile interfaces for our products and client applications.',
    duties: ['Build responsive web apps with React and TypeScript', 'Build iOS and Android apps with React Native', 'Turn designs into accessible, well-tested screens', 'Work with backend engineers on API design'],
    requirements: ["Bachelor's degree in computer science, engineering or a related field", 'Professional experience with React and TypeScript', 'Experience shipping a mobile app with React Native or native Android', 'An eye for detail in UI and interaction'],
  },
  {
    id: 'qa-engineer', title: 'QA Engineer', team: 'Quality', location: 'Hyderabad, India or Princeton, NJ', type: 'Full time', posted: '2026-12-30',
    summary: 'Own the quality of web, mobile and API releases across our projects.',
    duties: ['Write test plans and test cases from requirements', 'Build and maintain automated tests for web, mobile and APIs', 'Report, track and verify defects through to release', 'Work with developers to prevent issues early'],
    requirements: ["Bachelor's degree in computer science, engineering or a related field", 'Professional experience in software testing', 'Experience with a test automation tool such as Playwright, Selenium or Appium', 'Clear, precise defect reporting'],
  },
  {
    id: 'application-support-engineer', title: 'Application Support Engineer', team: 'Support', location: 'Hyderabad, India or Princeton, NJ', type: 'Full time', posted: '2026-12-30',
    summary: 'Keep business-critical applications running and remove the causes of recurring issues.',
    duties: ['Provide L2 and L3 support for production applications', 'Monitor systems, respond to incidents and write incident reviews', 'Diagnose issues using logs, SQL and application code', 'Deliver small fixes and enhancements each release'],
    requirements: ["Bachelor's degree in computer science, engineering or a related field", 'Professional experience supporting production applications', 'Good SQL and scripting skills', 'Willingness to work with teams across US and India time zones'],
  },
];
