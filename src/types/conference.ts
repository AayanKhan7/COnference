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

export interface ConferenceConfig {
  shortName: string;
  year: number;
  edition: string;
  fullTitle: string;
  theme: string | null;
  stage: ConferenceStage;
  dates: {
    confirmed: boolean;
    displayText: string;
    startDateISO: string | null;
    endDateISO: string | null;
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
  association: {
    enabled: boolean;
    label: string;
    partnerName: string;
    partnerUrl: string;
    studentBranchName: string;
    conferenceRecordNumber: string | null;
  };
  submissionPortal: ConferencePortal;
  registrationPortal: ConferencePortal;
  brochure: BrochureAsset;
}

export interface AnnouncementItem {
  id: string;
  category: 'Notice' | 'Call for Papers' | 'Deadline' | 'Registration' | 'Schedule';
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
  affiliation: string;
  location?: string;
}

export interface CommitteeGroup {
  id: string;
  title: string;
  subtitle: string;
  layout: 'leadership' | 'list';
  members: CommitteeMember[];
  emptyMessage: string;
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
  year: number;
  title: string;
  dates: string;
  highlights: string[];
  brochureUrl?: string;
  proceedingsUrl?: string;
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
