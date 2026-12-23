import { Braces, Globe2, Layers3, Workflow, type LucideIcon } from 'lucide-react';

export type ServiceSlug =
  'website-development' | 'progressive-web-apps' | 'custom-software' | 'business-automation';

export type ServiceCategory = 'website' | 'pwa' | 'software' | 'workflow';

export type Service = {
  slug: ServiceSlug;
  title: string;
  navLabel: string;
  tagline: string;
  summary: string;
  description: string;
  problems: string[];
  features: string[];
  benefits: string[];
  audiences: string[];
  process: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  relatedProjects: string[];
  category: ServiceCategory;
  color: 'violet' | 'mint' | 'blue' | 'cyan';
  icon: LucideIcon;
  showcaseCaption: string;
  showcaseProject: string;
};

export const services: Service[] = [
  {
    slug: 'website-development',
    title: 'Website Development',
    navLabel: 'Website Development',
    tagline: 'A professional website that earns trust and generates enquiries.',
    summary:
      'Professional, responsive websites designed to establish credibility, attract customers and generate enquiries.',
    description:
      'We design and build company websites that explain clearly what you do, who you help and how to get in touch. Every page is structured around the questions your customers actually ask, so visitors can understand your business in seconds and take the next step without friction.',
    problems: [
      'Visitors cannot quickly tell what the business offers or why to choose it',
      'The site looks dated or broken on phones, undermining trust',
      'Enquiry buttons are hard to find, so interested visitors leave without contacting you',
      'Old content is slow to update, so information quickly goes out of date',
    ],
    features: [
      'Mobile-first, responsive layouts for phones, tablets and desktops',
      'Clear page structure: services, proof of work, and contact routes',
      'Fast-loading pages with local fonts and optimised images',
      'Accessible markup, labelled forms and keyboard-friendly navigation',
      'SEO foundations: unique titles, descriptions, sitemap and social cards',
      'An enquiry form connected to your preferred delivery channel',
    ],
    benefits: [
      'A credible first impression that supports your pricing and reputation',
      'More enquiries from the same traffic, because the next step is always obvious',
      'Pages that load quickly and work reliably on slower mobile connections',
      'A structure you can grow — new services and pages can be added cleanly',
    ],
    audiences: [
      'Small and medium-sized businesses launching or replacing their website',
      'Startups that need a credible presence before pitching customers or investors',
      'Service businesses that rely on enquiries rather than online checkout',
      'Organisations that need a clearer, more accessible public website',
    ],
    process: [
      {
        title: 'Understand',
        text: 'We agree who the website is for, what it must achieve, and which pages it needs — before any design work starts.',
      },
      {
        title: 'Design',
        text: 'We shape the layout and visual hierarchy around your content, then refine it with you in a browser preview.',
      },
      {
        title: 'Build',
        text: 'We build the site responsively with performance and accessibility checks at every breakpoint.',
      },
      {
        title: 'Launch & support',
        text: 'We verify every link, form and page on real devices, then hand over a site that is ready to grow.',
      },
    ],
    faqs: [
      {
        question: 'Can you redesign our existing website?',
        answer:
          'Yes. We can keep what works, replace what does not, and preserve your important pages and search visibility by redirecting old addresses to their new equivalents.',
      },
      {
        question: 'Will the website work well on phones?',
        answer:
          'Yes. Every layout is designed mobile-first and checked at phone widths, so text stays readable and buttons remain easy to tap.',
      },
      {
        question: 'Can enquiries come straight to us?',
        answer:
          'The enquiry form can deliver to a webhook endpoint you control (for example an email service or CRM). Until that is connected, the site stores enquiries on the server and tells visitors honestly that email is not yet connected.',
      },
    ],
    relatedProjects: ['education-portal', 'communication-platform'],
    category: 'website',
    color: 'violet',
    icon: Globe2,
    showcaseCaption: 'Responsive interfaces for every screen size',
    showcaseProject: 'education-portal',
  },
  {
    slug: 'progressive-web-apps',
    title: 'Progressive Web Applications',
    navLabel: 'Progressive Web Apps',
    tagline: 'An installable app-like experience, without app-store distribution.',
    summary:
      'Installable web applications that provide an app-like experience across supported devices, without traditional app-store distribution.',
    description:
      'A progressive web application (PWA) runs in the browser like a website, but can be installed on a device and opened full-screen like an app. It is a practical choice when your users need a focused, repeatable tool — a dashboard, a tracker, a booking or operations workspace — without the cost and review process of native app stores.',
    problems: [
      'A spreadsheet or chat thread is being used to run an operational process',
      'Users on different devices see inconsistent versions of information',
      'Native apps are too expensive or too slow to approve for the job',
      'Teams need one shared, up-to-date view of tasks, records and statuses',
    ],
    features: [
      'Installable on supported devices with an app-like, full-screen experience',
      'Shared operational views: records, statuses, search and filters',
      'Designed for phones, tablets and desktops from a single codebase',
      'Clear empty, loading and error states so users always know what happened',
      'Optional offline behaviour where the agreed requirements justify it',
      'Audit trails and role-based views can be included where needed',
    ],
    benefits: [
      'One link to share — no app-store approval before users can start',
      'Lower distribution friction for customers and internal teams',
      'Consistent information everywhere, instead of competing spreadsheet copies',
      'Easier updates: improvements reach everyone immediately',
    ],
    audiences: [
      'Operations teams managing complaints, jobs, inventory or records',
      'Businesses giving customers a self-service portal or tracker',
      'Field or office teams who need structured workflows on any device',
      'Startups validating a product before committing to native apps',
    ],
    process: [
      {
        title: 'Map the workflow',
        text: 'We document the exact steps, records and statuses the application must handle — the screens follow from that.',
      },
      {
        title: 'Prototype the workspace',
        text: 'You see the main views with realistic sample data and confirm the flow before full development.',
      },
      {
        title: 'Build the application',
        text: 'We build the installable experience, data views and interactions, testing on phone and desktop sizes.',
      },
      {
        title: 'Launch & iterate',
        text: 'We deploy, verify installation and core journeys, then plan the next improvements from real feedback.',
      },
    ],
    faqs: [
      {
        question: 'Does a PWA need to be published in an app store?',
        answer:
          'No. Users open it from a link and can install it on supported devices. That avoids store review timelines, although native-only features (certain device hardware integrations) still require a native app.',
      },
      {
        question: 'Can it work offline?',
        answer:
          'Offline support is possible for agreed parts of the application, such as viewing recently loaded records. We scope this explicitly, because offline claims that are not engineered properly create data problems.',
      },
      {
        question: 'Is a PWA right for my business?',
        answer:
          'If people need a focused workspace in a browser — especially across mixed devices — a PWA is usually the fastest practical route. Tell us the workflow and we will advise honestly if a standard website fits better.',
      },
    ],
    relatedProjects: ['business-operations'],
    category: 'pwa',
    color: 'mint',
    icon: Layers3,
    showcaseCaption: 'One workspace for desktop and mobile teams',
    showcaseProject: 'business-operations',
  },
  {
    slug: 'custom-software',
    title: 'Custom Software Development',
    navLabel: 'Custom Software',
    tagline: 'Business software shaped around how your organisation actually works.',
    summary:
      'Tailored applications designed around your specific business processes, workflows and operational requirements.',
    description:
      'When off-the-shelf tools force your team into awkward workarounds, custom software can match the process instead of fighting it. We build focused business applications — dashboards, portals, internal tools and customer platforms — scoped around real requirements, with honest boundaries about what is included.',
    problems: [
      'The team juggles several tools that do not share information',
      'Staff spend hours copying data between spreadsheets and systems',
      'Customers or partners have no clear digital way to interact with you',
      'Reporting depends on whoever kept the master spreadsheet',
    ],
    features: [
      'Requirements-led scope agreed before development begins',
      'Custom workflows, dashboards, reporting and data views',
      'Customer portals and internal tools with clear permissions',
      'Practical integrations with existing services where APIs allow',
      'Maintainable, documented code with sensible architecture',
      'Testing of key journeys before handover',
    ],
    benefits: [
      'Software that fits your process, instead of staff fitting around software',
      'One reliable source of truth for records and reporting',
      'Less re-typing and fewer copy-paste errors between systems',
      'Room to add features as the business grows, without starting over',
    ],
    audiences: [
      'SMEs whose operations have outgrown spreadsheets and generic tools',
      'Organisations building a customer or partner portal',
      'Teams that need a shared dashboard across departments or locations',
      'Businesses replacing a fragile internal tool with a maintainable one',
    ],
    process: [
      {
        title: 'Requirements first',
        text: 'We interview the people who do the work and document scope, data and success criteria — fixed before we quote development.',
      },
      {
        title: 'Design the system',
        text: 'We prototype the key screens and workflows so you can validate the approach early and cheaply.',
      },
      {
        title: 'Engineer in stages',
        text: 'We build in testable increments, keeping you updated on progress against the agreed scope.',
      },
      {
        title: 'Launch & evolve',
        text: 'We verify the critical journeys, prepare deployment and handover, then plan sensible next iterations.',
      },
    ],
    faqs: [
      {
        question: 'How is scope and cost agreed?',
        answer:
          'We start with a short requirements discussion through the enquiry form, then agree a written scope — features, exclusions and milestones — before development. You are never locked into building features you have not approved.',
      },
      {
        question: 'Can custom software connect to tools we already use?',
        answer:
          'Often, yes — where the existing service offers an API or webhook. We confirm what is technically available during scoping rather than promising integrations blindly.',
      },
      {
        question: 'Who owns the software?',
        answer:
          'Ownership and handover terms are agreed in writing before work begins, including code, data and deployment access.',
      },
    ],
    relatedProjects: ['business-operations', 'communication-platform'],
    category: 'software',
    color: 'blue',
    icon: Braces,
    showcaseCaption: 'Dashboards shaped around real operations',
    showcaseProject: 'communication-platform',
  },
  {
    slug: 'business-automation',
    title: 'Business Process Automation',
    navLabel: 'Business Automation',
    tagline: 'Fewer repetitive tasks. Clearer workflows. Fewer errors.',
    summary:
      'Digital workflows that reduce repetitive manual tasks, improve accuracy and increase operational efficiency.',
    description:
      'Automation replaces repetitive, rule-based manual steps — re-typing data, chasing approvals, compiling routine reports — with a clear digital workflow. We start with the tasks that waste the most time, automate those first, and keep a human in control where judgement matters.',
    problems: [
      'Staff re-enter the same data into multiple systems every day',
      'Approvals and follow-ups depend on memory, chat messages or email chains',
      'Routine reports take hours to compile by hand',
      'Errors and missed steps only surface when a customer complains',
    ],
    features: [
      'Workflow digitisation for approvals, handovers and follow-ups',
      'Automatic notifications and reminders instead of manual chasing',
      'Data capture once, reused everywhere it is needed',
      'Scheduled or triggered reports generated from live records',
      'Audit trails showing who did what, and when',
      'Human approval points kept exactly where judgement is required',
    ],
    benefits: [
      'Hours returned to your team every week from repetitive tasks',
      'Fewer transcription errors because data is entered once',
      'Consistent handling of every case, every time',
      'Visibility: bottlenecks become obvious instead of anecdotal',
    ],
    audiences: [
      'Operations and admin teams drowning in repetitive processing',
      'Businesses handling high volumes of similar requests or cases',
      'Managers who need reliable, timely operational reporting',
      'Organisations preparing to scale without adding headcount for manual work',
    ],
    process: [
      {
        title: 'Find the waste',
        text: 'We identify the highest-volume repetitive tasks and measure roughly how long they take today.',
      },
      {
        title: 'Design the workflow',
        text: 'We map the automated steps, approval points and exceptions on paper before building anything.',
      },
      {
        title: 'Automate & connect',
        text: 'We build the workflow and connect it to the tools and data you already use, where practical.',
      },
      {
        title: 'Measure & refine',
        text: 'We compare before-and-after effort, fix friction points and extend automation where it pays off.',
      },
    ],
    faqs: [
      {
        question: 'Will automation replace our team?',
        answer:
          'No — it removes repetitive steps so your team can focus on judgement, customers and exceptions. Approval and override points stay under human control.',
      },
      {
        question: 'Where should we start?',
        answer:
          'With the task your team repeats most often and trusts least. Describe it in the project brief and we will tell you honestly whether it is automatable and what it involves.',
      },
      {
        question: 'Can automation work with our existing tools?',
        answer:
          'Usually through APIs, webhooks, exports or shared data. We verify what each tool actually supports during scoping before committing to an approach.',
      },
    ],
    relatedProjects: ['business-operations'],
    category: 'workflow',
    color: 'cyan',
    icon: Workflow,
    showcaseCaption: 'Connected workflows, approvals and audit trails',
    showcaseProject: 'business-operations',
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function serviceCategoryForSlug(slug: string): ServiceCategory | undefined {
  return getService(slug)?.category;
}
