// One source for the career facts shown on /resume and in the About page's
// Work history. Edit here and both pages update. Keep internal program names
// off: the certification platform is "Skill Passport" on this site.

export interface Role {
  title: string;
  team: string;
  org: string;
  period: string; // shown on /resume, e.g. "Feb 2026 – Present"
  years: string;  // shown on About, e.g. "2026–Present"
  bullets: string[];
}

export const headline = 'Senior Technical Instructional Designer';

export const profile =
  'Senior technical instructional designer with 10 years in eLearning, in-app training, and assessment design. Builds the software behind the learning, including Skill Passport, an AI-graded certification live for 101 managers at 15 sites in 6 business lines.';

export const roles: Role[] = [
  {
    title: 'Senior Technical Instructional Designer',
    team: 'Central Learning Solutions',
    org: 'Amazon',
    period: 'Feb 2026 – Present',
    years: '2026–Present',
    bullets: [
      'Designed and built Skill Passport, a certification program where operations managers work through realistic workplace scenarios and AI grades the leadership skills they show. Live for 101 managers at 15 sites in 6 business lines.',
      'Built the platform as its only developer (852 code commits). AI grading costs $0.25 per certification against a $15 target, and 113 of the 137 scenarios the AI has graded (82%) needed no human review.',
      'Designed AI grading that people can check: for each skill, the AI quotes what the manager said and rates its own confidence, and low-confidence grades go to an expert. Experts agree with the AI on pass or fail in 79 of 93 expert reviews (85%).',
      'Ran a 3-day workshop where 12 operations leaders defined the 9 skills to test and wrote 14 scenarios. In the pilot, managers rated the scenario test above a multiple-choice test on 9 of 10 survey questions.',
      "Ran focus groups with 9 managers at 3 sites and read all 64 transcripts of managers' pilot tests, ranking 251 issues. Fixed the top one the same day: in 30 reruns, the AI challenged a plan step the manager never proposed 0 times, down from 19.",
      'Built AI tools that let designers create a new certification without code: AI suggests the skills to test from uploaded documents and drafts the scenarios. A second Amazon team adopted them and drafted 27 skills for its own pilot.',
      'Facilitated 2 two-day AI workshops where 42 of 48 operations leaders built a working AI prototype (Net Promoter Scores of +58 and +60).',
      'Ran Scrum for a team of 8 across several programs. In the second full quarter, the average gap between planned and actual task hours fell from 4.3 to 0.8 hours a week per person, and days over 8 hours fell from 37% to 31%.',
    ],
  },
  {
    title: 'Senior Technical Instructional Designer',
    team: 'NA Customer Fulfillment',
    org: 'Amazon',
    period: 'Oct 2025 – Feb 2026',
    years: '2025–2026',
    bullets: [
      'Built a self-service page where designers send their own files for translation instead of waiting on a coordinator. Turnaround fell from 3 days to 2 to 4 hours per file.',
      'Wrote a proposal, approved in November 2025, to move 8 instructional designers and 5 program managers to two-week sprints ranked by priority score, then set up the sprint boards and trained the team.',
    ],
  },
  {
    title: 'Technical Instructional Designer',
    team: 'Global Operations and Rapid and Rural Logistics',
    org: 'Amazon',
    period: 'Dec 2022 – Oct 2025',
    years: '2022–2025',
    bullets: [
      "Built a web app that puts a 7-person design team's course quality checks, translation, and file tools in one place. Quality-check time fell 95%, about 16 hours a week per designer.",
      'Built a shared library where designers manage 200+ training files in 6 languages, cutting file-management time 80%.',
      'Built a rubric, then an automated scoring app and intake form, to rank incoming training requests. Decision time fell from 3 to 4 days to 6 minutes, and the form has logged 1,542 requests since August 2025.',
      'Led the Spain rollout of my in-app training, which responds to what employees do in their work software, for a second Amazon business line: 100,000+ learners and $2.3M a year in productivity gains.',
      "Audited 9 business lines' training: closed 9 gaps, retired 399 outdated courses, and saved 4,390 update hours and 14,450 learner hours.",
      'Mentored 4 junior instructional designers, and all 4 earned promotions.',
    ],
  },
  {
    title: 'Learning Experience Designer',
    team: 'Specialty Fulfillment',
    org: 'Amazon',
    period: 'Sep 2021 – Dec 2022',
    years: '2021–2022',
    bullets: [
      'As sole designer and project lead, launched in-app training for 5 work processes in 7 countries. It cut ramp-up time 20% and saves an estimated $12.6M a year in peer-trainer hours, faster starts on real work, and fewer quality defects.',
    ],
  },
  {
    title: 'Instructional Designer',
    team: 'Technology Services Group',
    org: 'BNY Mellon',
    period: 'Nov 2016 – Sep 2021',
    years: '2016–2021',
    bullets: [
      'Designed and taught onboarding for 7 to 8 new-hire classes a year, in person, virtual, and self-paced.',
      'Wrote manuals, how-to guides, and job aids that helped 50,000+ employees worldwide fix technical issues on their own.',
      "Chose Articulate 360 through a cost-benefit review of eLearning tools, onboarded the vendor, and launched the service desk's first online training.",
    ],
  },
];

export const education = [
  { school: 'Boise State University', location: 'Boise, ID', period: 'Expected 2027', degree: 'M.S., Organizational Performance and Workplace Learning' },
  { school: 'Miami University', location: 'Oxford, OH', period: 'Graduated', degree: 'B.A., Japanese, minor in Multimedia Design' },
  { school: 'Amazon Web Services', location: 'Online', period: '2024', degree: 'AWS Certified AI Practitioner' },
  { school: 'Amazon Machine Learning University', location: 'Online', period: '2026', degree: 'Agentic AI Applications: From Concept to Code' },
  { school: 'Amazon Machine Learning University', location: 'Online', period: '2026', degree: 'Building Generative AI Applications on Amazon Bedrock' },
  { school: 'Amazon Machine Learning University', location: 'Online', period: '2026', degree: 'Agentic AI: Essential Concepts for Builders' },
];

const DEVLEARN = 'https://devlearn.com/';
const PRO_LAB_2026 = 'https://devlearn.com/learning-technology-conference-overview/session-details/a0745bc6-066a-49bf-9f37-2ecd0087b0d1/';

export const talks = [
  { year: '2026', title: "Designs That Matter: What AI Can't Replace", href: '/work/designs-that-matter-devlearn-2026', event: 'DevLearn 2026 Pro Lab', eventHref: PRO_LAB_2026, audience: 'about 100 attendees' },
  { year: '2025', title: 'Designs That Matter: Creativity Backed by Science', href: '/work/designs-that-matter-devlearn-2025', event: 'DevLearn 2025', eventHref: DEVLEARN, audience: '200+ attendees' },
  { year: '2025', title: 'Let AI Do the Heavy Lifting: Automating Storyline Content Inventory', href: '/work/let-ai-do-the-heavy-lifting', event: 'DevLearn 2025', eventHref: DEVLEARN, audience: 'about 50 attendees' },
];

export const teachingNote =
  "Also taught Cognitive Load Theory at a partner team's summit and ran an AI working session for a 12-person design team. Two designers I taught went on to build their own tools: a microlearning content generator and an illustration generator.";

export const skills = [
  { group: 'Learning design', items: 'Needs analysis, rubric design, scenario-based assessment, program evaluation, pilot design, Kirkpatrick evaluation' },
  { group: 'Research and delivery', items: "Focus groups, thematic coding, Mayer's principles, Cognitive Load Theory, facilitation, Scrum" },
  { group: 'AI and development', items: 'Amazon Bedrock, Claude, AI agents, human-in-the-loop AI grading, React, AWS Amplify, Lambda, DynamoDB' },
  { group: 'Authoring and design', items: 'Articulate Storyline 360 and Rise 360, Vyond, Figma, Adobe Illustrator, InDesign, Photoshop' },
];

export const affiliations = [
  { name: 'International Society for Performance Improvement (ISPI)', status: 'Member, Present' },
  { name: 'Association for Talent Development (ATD)', status: 'Member, Present' },
];

// Grouped skills for the About page's "Skills and tools" section. Each group
// renders as its own card of chips.
export const skillGroups = [
  { group: 'Learning design', items: ['Needs analysis', 'Competency and rubric design', 'Scenario-based assessment', 'Learning objectives', 'Microlearning', 'Job aids', 'Instructor-led and virtual training'] },
  { group: 'Research and evaluation', items: ['Focus groups', 'Thematic coding', 'Program evaluation', 'Kirkpatrick evaluation', 'Pilot design', 'Performance gap analysis'] },
  { group: 'Learning science', items: ['Cognitive Load Theory', "Mayer's multimedia principles", 'Adult learning', "Gagné's Nine Events", "Bloom's Taxonomy"] },
  { group: 'AI and development', items: ['Amazon Bedrock', 'Claude and Claude Code', 'AI agents', 'Human-in-the-loop AI grading', 'React and JavaScript', 'Python', 'AWS Amplify, Lambda, and DynamoDB'] },
  { group: 'Authoring and media', items: ['Articulate Storyline 360', 'Rise 360', 'Vyond', 'Figma', 'Adobe Illustrator, InDesign, and Photoshop', 'Video production', 'AI voiceover'] },
  { group: 'Program and team operations', items: ['Product requirements', 'Scrum', 'Capacity planning', 'Stakeholder reporting', 'Workshop facilitation', 'Mentoring'] },
];

// Skill chip -> slug of the case study that best shows it. A chip with no
// entry has no real example on the site yet and stays plain text. Keyed by
// slug, so a retitled page keeps its link. Review: portfolio-notes/opwl-build/skills-map.md
export const skillExamples: Record<string, string> = {
  'Competency and rubric design': 'skill-passport',
  'Scenario-based assessment': 'skill-passport',
  'Learning objectives': 'late-projects-gap-analysis-to-lesson-plan',
  'Job aids': 'finding-non-training-solutions',
  'Focus groups': 'pilot-field-research',
  'Thematic coding': 'pilot-field-research',
  'Program evaluation': 'tamrack-evaluation',
  'Kirkpatrick evaluation': 'kirkpatrick-evaluation-audit',
  'Pilot design': 'in-app-training-pilots',
  'Performance gap analysis': 'late-projects-gap-analysis-to-lesson-plan',
  'Cognitive Load Theory': 'designs-that-matter-devlearn-2026',
  "Mayer's multimedia principles": 'mayer-multimedia-checklist',
  "Gagné's Nine Events": 'late-projects-gap-analysis-to-lesson-plan',
  'Amazon Bedrock': 'skill-passport',
  'Claude and Claude Code': 'two-days-with-fable-5',
  'AI agents': 'let-ai-do-the-heavy-lifting',
  'Human-in-the-loop AI grading': 'skill-passport',
  'React and JavaScript': 'skill-passport',
  'Python': 'let-ai-do-the-heavy-lifting',
  'AWS Amplify, Lambda, and DynamoDB': 'skill-passport',
  'Articulate Storyline 360': 'let-ai-do-the-heavy-lifting',
  'Video production': 'finding-non-training-solutions',
  'AI voiceover': 'practice-run',
  'Scrum': 'team-sprint-cadence',
  'Capacity planning': 'team-sprint-cadence',
};
