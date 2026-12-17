export type ConferenceStage =
  | 'pre-launch'
  | 'cfp-open'
  | 'review'
  | 'registration-open'
  | 'conference-live'
  | 'concluded';

export type MilestoneStatus = 'completed' | 'active' | 'upcoming' | 'tba';

export type TrackCategory =
  | 'Computing & AI'
  | 'Electronics & Robotics'
  | 'Core & Sustainable Engineering'
  | 'Interdisciplinary';

export type TrackIconKey =
  | 'brain'
  | 'database'
  | 'shield'
  | 'eye'
  | 'cpu'
  | 'radio'
  | 'bot'
  | 'cog'
  | 'building'
  | 'leaf'
  | 'atom'
  | 'layers';

export interface ConferencePortal {
  available: boolean;
  label: string;
  platformName: string;
  url: string | null;
  unavailableReason: string;
}

export interface BrochureAsset {
  available: boolean;
  url: string | null;
  fileSize?: string;
  unavailableReason: string;
}

export interface ProposedAssociation {
  id: string;
  name: string;
  locationOrScope: string;
  role: 'Academic Partner (Proposed)' | 'Publishing Partner (Proposed)';
  status: 'Proposed';
}

export interface ConferenceConfig {
  shortName: string;
  namePrefix: string;
  year: number;
  edition: string;
  editionOrdinal: string;
  fullTitle: string;
  theme: string | null;
  organizers: string;
  noticeDate: string;
  stage: ConferenceStage;
  dates: {
    confirmed: boolean;
    displayText: string;
    daysText: string;
    startDateISO: string | null;
    endDateISO: string | null;
    commencementTimeLabel: string;
  };
  venue: {
    shortName: string;
    institutionName: string;
    trustName: string;
    addressLine1: string;
    addressLine2: string;
    cityStatePin: string;
    country: string;
    mapQueryUrl: string;
    mapEmbedUrl: string;
  };
  participationMode: {
    confirmed: boolean;
    displayText: string;
    detailText: string;
  };
  institution: {
    officialWebsite: string;
    dteCode: string;
    naacGrade: string;
    establishedTae: string;
    establishedKjei: string;
    affiliation: string;
    approvals: string;
    phones: string[];
    principalEmail: string;
    officeEmail: string;
    conferenceEmailStatus: string;
    socialLinks: {
      facebook: string;
      instagram: string;
      linkedin: string;
      youtube: string;
      twitter: string;
    };
  };
  proposedAssociations: ProposedAssociation[];
  submissionPortal: ConferencePortal;
  registrationPortal: ConferencePortal;
  brochure: BrochureAsset;
}

export interface AnnouncementItem {
  id: string;
  category: 'Official Notice' | 'Call for Papers' | 'Leadership' | 'Dates' | 'Publication';
  title: string;
  summary: string;
  dateLabel: string;
  link: string;
  linkLabel: string;
}

export interface ResearchTrack {
  number: string;
  id: string;
  title: string;
  category: TrackCategory;
  departmentTag: string;
  icon: TrackIconKey;
  shortDescription: string;
  subtopics: string[];
}

export interface ImportantDateItem {
  id: string;
  milestone: string;
  dateDisplay: string;
  status: MilestoneStatus;
  description: string;
}

export interface SpeakerProfile {
  id: string;
  name: string;
  designation: string;
  institution: string;
  country: string;
  expertise: string[];
  sessionTitle?: string;
  biography: string;
  photoUrl?: string;
  role: 'Keynote Speaker' | 'Plenary Speaker' | 'Invited Speaker';
}

export interface CommitteeMember {
  id: string;
  name: string;
  designation: string;
  department?: string;
  affiliation: string;
}

export interface CommitteeGroup {
  id: string;
  title: string;
  subtitle: string;
  layout: 'leadership' | 'list';
  members: CommitteeMember[];
  emptyMessage: string;
}

export interface DepartmentCommitteeGroup {
  id: string;
  department: string;
  members: {
    name: string;
    roleNote?: string;
  }[];
}

export interface RegistrationCategory {
  id: string;
  category: string;
  eligibility: string;
  earlyBirdINR: string;
  regularINR: string;
  internationalUSD: string;
}

export interface DownloadResource {
  id: string;
  title: string;
  description: string;
  fileType: string;
  fileSize?: string;
  available: boolean;
  url: string | null;
  statusNote: string;
}

export interface ScheduleSlot {
  id: string;
  timeRange: string;
  title: string;
  type: 'Ceremony' | 'Keynote' | 'Technical Session' | 'Panel' | 'Workshop' | 'Break';
  trackId?: string;
  venue: string;
  speakerOrChair?: string;
}

export interface ScheduleDay {
  id: string;
  dayLabel: string;
  dateLabel: string;
  tentative: boolean;
  slots: ScheduleSlot[];
}

export interface ArchiveEdition {
  id: string;
  slug: string;
  name: string;
  editionLabel: string | null;
  isImcreteSeries: boolean;
  fullTitle: string;
  year: number;
  date: string;
  description: string;
  institution: string;
  mode: string | null;
  convener: string | null;
  associations: string[];
  isbn: string | null;
  publicationNotice: string | null;
  posterImage: string | null;
  brochureUrl: string | null;
  websiteUrl: string | null;
  researchAreas: string[];
  speakers: { name: string; affiliation: string; role?: string }[];
  committeeMembers: { name: string; role: string; department?: string }[];
  galleryImages: { src: string; alt: string; caption: string }[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'Campus' | 'Academic';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
