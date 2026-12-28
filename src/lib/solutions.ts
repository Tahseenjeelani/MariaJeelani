import {
  Boxes,
  Briefcase,
  GraduationCap,
  Package,
  Globe2,
  Settings2,
  Truck,
  Users,
  type LucideIcon,
} from 'lucide-react';

export type Solution = {
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string;
  status: 'Available now' | 'Demonstration available' | 'Coming Soon';
  href: string;
  cta: string;
};

export const availableSolutions: Solution[] = [
  {
    icon: Globe2,
    title: 'Digital Business Solutions',
    description:
      'Websites and business applications that give customers and teams a clear way to work with you online.',
    detail:
      'From a credibility-building website to an operational workspace, we build the digital front door and back office your processes need — scoped honestly and built to be maintained.',
    status: 'Available now',
    href: '/services/custom-software',
    cta: 'Explore custom software',
  },
  {
    icon: Settings2,
    title: 'Business Operations',
    description:
      'Digitise records, workflows, reporting and routine administrative processes in one clear workspace.',
    detail:
      'Complaints, records, statuses and audit history in a single view, so nothing depends on one person’s spreadsheet or inbox.',
    status: 'Demonstration available',
    href: '/portfolio/business-operations',
    cta: 'See the operations demo',
  },
  {
    icon: Boxes,
    title: 'Inventory Management',
    description:
      'Improve stock visibility, inventory tracking and operational control instead of scattered spreadsheets.',
    detail:
      'Stock levels, movements and low-stock signals in one place, integrated with the wider operational picture rather than floating in a separate file.',
    status: 'Demonstration available',
    href: '/portfolio/business-operations',
    cta: 'See inventory in the demo',
  },
  {
    icon: Users,
    title: 'Customer Management',
    description:
      'Organise customer information, enquiries and service conversations so nothing important gets lost.',
    detail:
      'Shared context for every conversation and follow-up, so customers get consistent answers whoever on the team picks up the thread.',
    status: 'Demonstration available',
    href: '/portfolio/communication-platform',
    cta: 'See the communication demo',
  },
  {
    icon: GraduationCap,
    title: 'Education Management',
    description:
      'Support digital learning, course communication and educational administration in one portal.',
    detail:
      'Courses, progress and messages in a single approachable space for learners and administrators.',
    status: 'Demonstration available',
    href: '/portfolio/education-portal',
    cta: 'See the education demo',
  },
  {
    icon: Package,
    title: 'Workflow Automation',
    description:
      'Automate approvals, reminders, reporting and data hand-offs between the tools you already use.',
    detail:
      'Start with the most repetitive task, automate it end-to-end, and keep human approval exactly where judgement matters.',
    status: 'Available now',
    href: '/services/business-automation',
    cta: 'Explore automation',
  },
];

export const futureSolutions: Solution[] = [
  {
    icon: Truck,
    title: 'Logistics Technology',
    description:
      'Planned technology to support shipment coordination, operational tracking and day-to-day logistics workflows.',
    detail:
      'This is a planned future direction, not a current service. We are not accepting logistics orders or promising dates for this capability.',
    status: 'Coming Soon',
    href: '/contact?category=other',
    cta: 'Register your interest',
  },
  {
    icon: Package,
    title: 'Supply Chain Solutions',
    description:
      'Planned future solutions for supply-chain coordination, visibility and operational control across partners.',
    detail:
      'Under development as a future offering. Requirements conversations are welcome; delivery commitments are not yet available.',
    status: 'Coming Soon',
    href: '/contact?category=other',
    cta: 'Register your interest',
  },
  {
    icon: Briefcase,
    title: 'Business Administration Solutions',
    description:
      'Planned business administration support to help organisations run documentation, coordination and routine operations more efficiently.',
    detail:
      'A future service area we are preparing carefully. It is clearly separated from the digital services available today.',
    status: 'Coming Soon',
    href: '/contact?category=other',
    cta: 'Register your interest',
  },
  {
    icon: Settings2,
    title: 'Operational Management Systems',
    description:
      'Planned systems to coordinate operational records, responsibilities, reporting and day-to-day management workflows.',
    detail:
      'This is a long-term direction, not a current service. Requirements discussions are welcome, but no operational delivery is claimed yet.',
    status: 'Coming Soon',
    href: '/contact?category=other',
    cta: 'Register your interest',
  },
];
