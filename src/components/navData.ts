import {
  Award,
  BookOpen,
  CalendarDays,
  CalendarRange,
  Clock,
  Download,
  FileText,
  GraduationCap,
  Images,
  Info,
  Landmark,
  Layers,
  Library,
  MapPin,
  Mic,
  Send,
  Ticket,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { conferenceConfig, previousEditions, submissionDeadline } from '../config/conference';

export type NavLinkItem = { label: string; to: string };
export type NavChild = NavLinkItem & {
  icon: LucideIcon;
  hint?: string;
};
export type NavFeature = {
  eyebrow: string;
  title: string;
  body: string;
  to: string;
  cta: string;
  image?: string;
  imageAlt?: string;
};
export type NavGroup = {
  label: string;
  children: NavChild[];
  feature: NavFeature;
};

const { shortName, stage, dates, participationMode, institution } = conferenceConfig;

export const primaryActionPath = stage === 'registration-open' ? '/registration' : '/paper-submission';
export const primaryActionLabel = stage === 'registration-open' ? 'Register Now' : 'Submit Paper';
export const primaryPhone = institution.phones[0];
export const primaryPhoneHref = 'tel:' + primaryPhone.replace(/\s+/g, '');

export const navItems: (NavLinkItem | NavGroup)[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    children: [
      {
        label: 'About ' + shortName,
        to: '/about-conference',
        icon: Info,
        hint: 'Scope, theme & organizers',
      },
      {
        label: 'About TAE & KJEI',
        to: '/about-tae',
        icon: Landmark,
        hint: 'Host institution profile',
      },
      {
        label: 'Campus Gallery',
        to: '/gallery',
        icon: Images,
        hint: 'Library, labs & grounds',
      },
      {
        label: 'Venue & Accommodation',
        to: '/venue',
        icon: MapPin,
        hint: 'Kondhwa-Saswad Rd, Pune',
      },
    ],
    feature: {
      eyebrow: 'Host Campus',
      title: 'Trinity Academy of Engineering',
      body: 'Set beside Bopdeo Ghat in Pune — welcoming delegates in person and online.',
      to: '/venue',
      cta: 'Venue details',
      image: '/images/banner1.jpg',
      imageAlt: 'Trinity Academy of Engineering campus',
    },
  },
  {
    label: 'Program',
    children: [
      {
        label: 'Call for Papers',
        to: '/call-for-papers',
        icon: FileText,
        hint: 'Scope & review overview',
      },
      {
        label: 'Research Tracks',
        to: '/tracks',
        icon: Layers,
        hint: '5 multidisciplinary domains',
      },
      {
        label: 'Important Dates',
        to: '/important-dates',
        icon: CalendarDays,
        hint: 'Confirmed & proposed milestones',
      },
      {
        label: 'Conference Schedule',
        to: '/schedule',
        icon: Clock,
        hint: 'Session plan (pending approval)',
      },
      {
        label: 'Publication & Associations',
        to: '/publication',
        icon: BookOpen,
        hint: 'Proposed partners & proceedings',
      },
    ],
    feature: {
      eyebrow: 'Confirmed Dates',
      title: dates.displayText,
      body: `${participationMode.displayText} (${participationMode.detailText}). Proposed full paper deadline: ${submissionDeadline}.`,
      to: '/important-dates',
      cta: 'View milestones',
    },
  },
  {
    label: 'Authors',
    children: [
      {
        label: 'Author Guidelines',
        to: '/author-guidelines',
        icon: BookOpen,
        hint: 'Manuscript standards & ethics',
      },
      {
        label: 'Paper Submission',
        to: '/paper-submission',
        icon: Send,
        hint: 'Portal status & instructions',
      },
      {
        label: 'Registration & Fees',
        to: '/registration',
        icon: Ticket,
        hint: 'Proposed fee categories',
      },
      {
        label: 'Downloads & Resources',
        to: '/downloads',
        icon: Download,
        hint: 'Templates & notices',
      },
    ],
    feature: {
      eyebrow: 'Submission Status',
      title: stage === 'registration-open' ? 'Registration open' : 'Portal opening soon',
      body: 'Prepare original research across engineering, computing, and applied sciences.',
      to: '/call-for-papers',
      cta: 'Read Call for Papers',
    },
  },
  {
    label: 'Committees',
    children: [
      {
        label: 'Organizing Committee',
        to: '/organizing-committee',
        icon: Users,
        hint: 'Patrons & leadership chairs',
      },
      {
        label: 'Advisory Committee',
        to: '/advisory-committee',
        icon: Award,
        hint: 'National & international advisors',
      },
      {
        label: 'Technical Program Committee',
        to: '/technical-program-committee',
        icon: GraduationCap,
        hint: 'Track & review committee',
      },
      {
        label: 'Keynote Speakers',
        to: '/speakers',
        icon: Mic,
        hint: 'Announcements pending confirmation',
      },
    ],
    feature: {
      eyebrow: 'Governance',
      title: 'Led by TAE & R&D Cell',
      body: 'Guided by KJ’s Educational Institutes leadership and faculty across seven departments.',
      to: '/organizing-committee',
      cta: 'Meet leadership',
    },
  },
  {
    label: 'Archive',
    children: [
      {
        label: 'All Conferences',
        to: '/previous-conferences',
        icon: Library,
        hint: 'Verified edition ledger',
      },
      ...previousEditions
        .slice()
        .reverse()
        .map(({ name, slug, date }) => ({
          label: name,
          to: '/previous-conferences/' + slug,
          icon: CalendarRange,
          hint: date,
        })),
    ],
    feature: {
      eyebrow: 'Conference Legacy',
      title: `${previousEditions.length} Archived Editions`,
      body: 'Explore verified photographs, ISBN proceedings, and historical records since 2023.',
      to: '/previous-conferences',
      cta: 'Open full archive',
    },
  },
  { label: 'Contact', to: '/contact' },
];
