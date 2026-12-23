export type ProjectSlug = 'business-operations' | 'communication-platform' | 'education-portal';

export type Project = {
  slug: ProjectSlug;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  filter: string;
  color: string;
  description: string;
  businessProblem: string;
  problem: string;
  requirements: string[];
  solution: string;
  design: string;
  engineering: string;
  functionality: string[];
  technologies: string;
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: 'business-operations',
    number: '01',
    title: 'Business Operations PWA',
    shortTitle: 'Operations, in sync.',
    category: 'PROGRESSIVE WEB APPLICATION',
    filter: 'Applications',
    color: 'violet',
    description:
      'A business operations web application that brings complaints, inventory, operational records and audit history into one workspace.',
    businessProblem:
      'Operational information scattered across spreadsheets, messages and disconnected tools, making it hard to see what needs attention.',
    problem:
      'Operational information can become scattered across conversations, spreadsheets and disconnected tools. This concept explores a clearer home for everyday business workflows.',
    requirements: [
      'A shared view of complaints and their status',
      'An accessible inventory overview',
      'Operational records in one place',
      'A transparent audit trail',
    ],
    solution:
      'A progressive web application concept that brings complaints, inventory, records and audit information into a single, focused workspace. The interactive preview uses fictional sample records only.',
    design:
      'A quiet, information-first interface pairs clear hierarchy with restrained violet accents. Each view prioritizes the next useful action without overwhelming the operator.',
    engineering:
      'The website demonstration is a client-side interface with local sample state. Production data, authentication, offline storage and backend integrations have not been verified and are not represented as implemented.',
    functionality: [
      'Browse sample complaints and update their status',
      'Explore fictional inventory records',
      'Review a sample activity log',
      'Switch between operational views',
    ],
    technologies:
      'The interactive website preview uses React and TypeScript. The original project’s technology stack has not been supplied.',
    outcome:
      'No verified business outcomes or performance statistics have been provided. This is a presentation concept, not a claim about a delivered client project.',
  },
  {
    slug: 'communication-platform',
    number: '02',
    title: 'Communication Platform',
    shortTitle: 'Better, together.',
    category: 'CUSTOM SOFTWARE',
    filter: 'Platforms',
    color: 'mint',
    description:
      'A team communication platform for conversations, follow-ups and shared context — presented with fictional sample data.',
    businessProblem:
      'Conversations split across different tools lose context, and customer or team follow-ups are easy to miss.',
    problem:
      'Important conversations can lose context when they are split between tools. This concept explores a unified, intentional communication experience.',
    requirements: [
      'A readable conversation overview',
      'A clear distinction between threads',
      'A focused message composer',
      'A workflow that is easy to understand',
    ],
    solution:
      'A communication application concept with conversation switching and a local message composer. All people, messages and activity shown in the preview are fictional.',
    design:
      'A calming mint palette and a familiar split-pane layout keep attention on the conversation. Message grouping and generous whitespace improve scanability.',
    engineering:
      'This website preview supports local message state only. Real-time transport, authentication, persistence, delivery receipts and calling are not connected or claimed.',
    functionality: [
      'Switch between sample conversations',
      'Compose a message in a local demonstration',
      'Explore a conversation workflow',
      'See a clearly labelled simulated response',
    ],
    technologies:
      'The interactive website preview uses React and TypeScript. The original project’s technology stack has not been supplied.',
    outcome:
      'No customer names, adoption figures or business results are asserted. Replace this concept with verified project information when available.',
  },
  {
    slug: 'education-portal',
    number: '03',
    title: 'Education Portal',
    shortTitle: 'Space to grow.',
    category: 'LEARNING EXPERIENCE',
    filter: 'Platforms',
    color: 'blue',
    description:
      'An education portal concept for courses, learning progress and student communication, using fictional sample data.',
    businessProblem:
      'Courses, materials and messages spread across channels, leaving learners unsure what to do next.',
    problem:
      'Learning resources and student communication can become disconnected. This concept explores a single, approachable place to find the next learning step.',
    requirements: [
      'An easy-to-browse learning environment',
      'A clear overview of course progress',
      'Messaging and file-sharing entry points',
      'An honest distinction between demo and live features',
    ],
    solution:
      'An education portal concept with sample courses, a local messaging preview and a simulated file-transfer interface. No calling functionality is advertised or presented as operational.',
    design:
      'A bright blue accent and spacious course cards make the experience feel welcoming. Progress indicators and clear lesson states support a calm learning rhythm.',
    engineering:
      'The preview is local to the browser. Real course delivery, accounts, uploads, messaging and video calling are not connected. File selection demonstrates a local UI only; files are not uploaded.',
    functionality: [
      'Browse fictional courses',
      'Mark a sample lesson complete',
      'Explore a messaging preview',
      'Select a file for a local-only transfer demonstration',
    ],
    technologies:
      'The interactive website preview uses React and TypeScript. The original project’s technology stack has not been supplied.',
    outcome:
      'No verified learning outcomes, learner counts or institutional affiliations are claimed. This concept is ready to be replaced with confirmed content.',
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
