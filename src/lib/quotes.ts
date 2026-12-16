// One shared pool of published quotes. About's "What people say", the case study
// pull quotes, and the rotating closing quote all read from here, so a label
// changes in one place. Labels are role or source and year only, with no names.
// `source` is the page the quote belongs to: 'about', 'home', 'work', or a case study slug.
export interface Quote { id: string; quote: string; role: string; source: string }

export const quotes: Quote[] = [
  { id: "about-01", quote: "Casey is one of the best L&D professionals I've worked with, and one of the most consistent.", role: "Safety Stakeholder", source: "about" },
  { id: "about-02", quote: "Casey's superpower is adaptability. I have watched her dive into ambiguous situations and achieve a level of success that is admirable.", role: "Project Manager", source: "about" },
  { id: "about-03", quote: "Casey proactively assesses her team's programs and processes, identifies gaps, and then proposes and builds solutions. She is a strong project manager who carries her ideas from concept to fruition.", role: "Annual review feedback, 2026", source: "about" },
  { id: "about-04", quote: "What distinguishes Casey is her bias toward action: she transforms problems into solutions rather than simply voicing concerns.", role: "Annual review feedback, 2026", source: "about" },
  { id: "about-05", quote: "Casey possesses an innate, unrivaled ability to translate extremely complex problems into helpful solutions for customers.", role: "Peer feedback, 2024", source: "about" },
  { id: "about-06", quote: "Casey was amazing to work with and I honestly did not have any growth ideas for her since she already met and exceeded any of my expectations.", role: "Peer feedback, 2025", source: "about" },
  { id: "about-07", quote: "As my onboarding buddy, Casey went above and beyond by creating an entire digital board game to help me learn about our team and the context of our work. I'm floored by your inventive creativity in the things you build.", role: "Shout-out from a new teammate, 2026", source: "about" },
  { id: "about-08", quote: "You've consistently raised the bar for yourself and your colleagues, created exceptional learning experiences for our customers, and added immeasurable structure and standards to our space.", role: "Shout-out, 2024", source: "about" },
  { id: "about-09", quote: "It is astoundingly rare to find someone who identifies standard slippage and responds with creating and driving adoption for: rubric matrices, learning assessments, upskilling colleagues through a learning demo series, curating content templates and always sharing inspirational articles.", role: "Shout-out from a program manager, 2024", source: "about" },
  { id: "about-10", quote: "Despite a lack of process documentation, she was able to quickly jump in and identify problem areas, work with stakeholders to develop fixes, and create templates to make future content creation a simpler, more streamlined development experience.", role: "Shout-out, 2022", source: "about" },
  { id: "home-ops-stakeholder", quote: "Casey is a pleasure to work with because she is super clear with her communication and she earns a lot of trust by acting reliably on what she has committed to.", role: "Operations Stakeholder", source: "home" },
  { id: "work-finance-customer", quote: "Please let the powers that be know that Casey did a terrific job, and that this is the type of service examples I use when recommending [this company].", role: "Finance Customer", source: "work" },
  { id: "designs-that-matter-devlearn-2025-1", quote: "This was one of my favorite sessions. I got to work in Rise on a new module applying my learnings from your session on my flight home. Thank you for sharing your expertise!", role: "DevLearn 2025 attendee, via LinkedIn", source: "designs-that-matter-devlearn-2025" },
  { id: "designs-that-matter-devlearn-2025-2", quote: "Your talk was one of my favorites of the whole show!", role: "DevLearn 2025 attendee, via LinkedIn", source: "designs-that-matter-devlearn-2025" },
  { id: "designs-that-matter-devlearn-2026-1", quote: "You showed our LXD team how to stop just speeding up the same work and start handing off the repetitive stuff to AI so we can spend our time on the decisions that actually matter.", role: "Shout-out after an internal session on this material, 2026", source: "designs-that-matter-devlearn-2026" },
  { id: "finding-non-training-solutions-1", quote: "Casey's superpower is her working-backwards mentality, consistently solving problems from the customer's perspective.", role: "Peer feedback, 2024", source: "finding-non-training-solutions" },
  { id: "from-shared-drive-to-platform-1", quote: "She expanded her technical skills rapidly to deliver on time... Casey insisted on the highest standards by prioritizing user experience quality despite implementation complexity.", role: "Annual review feedback, 2026", source: "from-shared-drive-to-platform" },
  { id: "from-shared-drive-to-smart-library-1", quote: "Casey demonstrated strong ownership by creating the Vault, an end-to-end file management system built on AWS. She developed it with minimal direction and owned the entire process.", role: "Annual review feedback, 2026", source: "from-shared-drive-to-smart-library" },
  { id: "let-ai-do-the-heavy-lifting-1", quote: "Your hands-on examples, from pulling insights out of storyline files to building AI-powered assessments, made it easy to see how this works in practice.", role: "Shout-out after an internal AI session, 2026", source: "let-ai-do-the-heavy-lifting" },
  { id: "let-ai-do-the-heavy-lifting-2", quote: "She leverages AI to build practical tools including readability reducers and file-zipping utilities, documenting her process so others can replicate her approach.", role: "Annual review feedback, 2026", source: "let-ai-do-the-heavy-lifting" },
  { id: "team-sprint-cadence-1", quote: "She is also instrumental in helping us set up the Scrum process to handle customer requests more effectively and prioritize the right workstreams.", role: "Shout-out from an earlier team, 2024", source: "team-sprint-cadence" },
  { id: "team-sprint-cadence-2", quote: "Casey demonstrated Ownership by leading the team to adopt Scrum Agile methodology for sprint and resource planning, showing long-term thinking.", role: "Annual review feedback, 2026", source: "team-sprint-cadence" },
];

export const quoteById = (id: string): Quote | undefined => quotes.find((q) => q.id === id);

// Stable start index for a page, so neighboring pages open on different quotes.
export function startIndex(key: string, length: number): number {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return length ? h % length : 0;
}
