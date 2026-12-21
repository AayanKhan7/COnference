import type {
  AnnouncementItem,
  ArchiveEdition,
  CommitteeGroup,
  ConferenceConfig,
  DepartmentCommitteeGroup,
  DownloadResource,
  FaqItem,
  GalleryPhoto,
  ImportantDateItem,
  RegistrationCategory,
  ResearchTrack,
  SpeakerProfile,
} from '../types/conference';
import { archiveMediaFor } from './archiveMedia.ts';

export const conferenceConfig: ConferenceConfig = {
  shortName: 'ImCReTE 2027',
  namePrefix: 'ImCReTE',
  year: 2027,
  edition: '4ᵗʰ International Conference',
  editionOrdinal: '4ᵗʰ Edition',
  fullTitle:
    '4ᵗʰ International Multidisciplinary Conference on Research, Technology & Engineering',
  theme: null,
  organizers:
    'Department of Computer Engineering and Research & Development (R&D) Cell, Trinity Academy of Engineering, Pune',
  noticeDate: '17ᵗʰ December 2026',
  stage: 'pre-launch',
  dates: {
    confirmed: true,
    displayText: '2ⁿᵈ & 3ʳᵈ April 2027',
    daysText: 'Friday & Saturday',
    // Exact commencement time is configurable here (IST +05:30).
    startDateISO: '2027-04-02T09:00:00+05:30',
    endDateISO: '2027-04-03T17:00:00+05:30',
    commencementTimeLabel: '09:00 AM IST (Configurable)',
  },
  venue: {
    shortName: 'TAE Campus, Pune',
    institutionName: 'Trinity Academy of Engineering, Pune',
    trustName: "KJ's Educational Institutes (KJEI)",
    addressLine1: 'Survey No. 25 & 27, Kondhwa-Saswad Road',
    addressLine2: 'near Bopdeo Ghat',
    cityStatePin: 'Pune – 411048, Maharashtra',
    country: 'India',
    mapQueryUrl:
      'https://maps.google.com/?q=Trinity+Academy+of+Engineering+Survey+No+25+27+Kondhwa+Saswad+Road+near+Bopdeo+Ghat+Pune+411048',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Trinity+Academy+of+Engineering+Pune&output=embed',
  },
  participationMode: {
    confirmed: true,
    displayText: 'Hybrid Mode',
    detailText: 'Online & Offline Participation',
  },
  institution: {
    officialWebsite: 'https://www.kjei.edu.in/trinityacademy/',
    dteCode: 'EN6634',
    naacGrade: 'NAAC "A+" Accredited',
    establishedTae: '2010',
    establishedKjei: '2005',
    affiliation: 'Savitribai Phule Pune University (SPPU)',
    approvals: 'Approved by AICTE, New Delhi & Govt. of Maharashtra',
    phones: ['+91 8446101199', '+91 8446091199'],
    principalEmail: 'principal.tae@kjei.edu.in',
    officeEmail: 'os.tae@kjei.edu.in',
    conferenceEmailStatus: 'Dedicated ImCReTE 2027 secretariat email to be announced',
    socialLinks: {
      facebook: 'https://www.facebook.com/KJEITAE',
      instagram: 'https://www.instagram.com/trinityacademy_pune/',
      linkedin: 'https://www.linkedin.com/company/trinity-academy-of-engineering-pune',
      youtube: 'https://www.youtube.com/@digitaltae5746',
      twitter: 'https://www.twitter.com/TrinityPune?s=08',
    },
  },
  // Explicitly marked as Proposed in official notice dated 17ᵗʰ December 2026
  proposedAssociations: [
    {
      id: 'assoc-langbustech',
      name: 'Langbustech University',
      locationOrScope: 'New Jersey, USA',
      role: 'Academic Partner (Proposed)',
      status: 'Proposed',
    },
    {
      id: 'assoc-publisher',
      name: 'Springer / ASME Publisher',
      locationOrScope: 'Proceedings & Publication',
      role: 'Publishing Partner (Proposed)',
      status: 'Proposed',
    },
  ],
  submissionPortal: {
    available: false,
    label: 'Submit Research Paper',
    platformName: 'Paper Submission Portal',
    url: null,
    unavailableReason:
      'The official paper submission portal link has not been provided. It will be published when approved.',
  },
  registrationPortal: {
    available: false,
    label: 'Register Now',
    platformName: 'Delegate & Author Registration',
    url: null,
    unavailableReason:
      'The registration portal is not available. Proposed fees are for review only; do not make payments until an approved fee schedule and official registration link are published.',
  },
  brochure: {
    available: false,
    url: null,
    unavailableReason:
      'An approved conference brochure has not been provided.',
  },
};

function publishedUrl(resource: { available: boolean; url: string | null }) {
  return resource.available && resource.url?.trim() ? resource.url.trim() : null;
}

export const registrationUrl = publishedUrl(conferenceConfig.registrationPortal);
export const submissionUrl = publishedUrl(conferenceConfig.submissionPortal);
export const brochureUrl = publishedUrl(conferenceConfig.brochure);

export const announcements: AnnouncementItem[] = [
  {
    id: 'ann-1',
    category: 'Dates',
    title: 'Proposed Important Dates — Call for Papers Opens 8 January 2027',
    summary:
      'The brochure proposes submission and registration deadlines. Only the conference dates, 2–3 April 2027, are confirmed; other milestones await approval.',
    dateLabel: 'Proposed',
    link: '/important-dates',
    linkLabel: 'View Important Dates',
  },
  {
    id: 'ann-2',
    category: 'Leadership',
    title: 'Conference Convener, Coordinator & Organizing Committee Announced',
    summary:
      'Jointly organized by the Department of Computer Engineering and Research & Development (R&D) Cell, TAE Pune, with faculty representatives across seven departments.',
    dateLabel: '17ᵗʰ Dec 2026',
    link: '/organizing-committee',
    linkLabel: 'View Committees',
  },
  {
    id: 'ann-3',
    category: 'Publication',
    title: 'Proposed Academic & Publishing Associations',
    summary:
      'Proposed associations include Langbustech University, New Jersey, USA, and Springer / ASME Publisher (subject to formal confirmation).',
    dateLabel: 'Proposed',
    link: '/publication',
    linkLabel: 'Publication Info',
  },
  {
    id: 'ann-4',
    category: 'Call for Papers',
    title: 'Proposed Research Areas & Registration Fees',
    summary:
      'Research areas and fees are proposed and await approval.',
    dateLabel: 'Upcoming',
    link: '/call-for-papers',
    linkLabel: 'Call for Papers',
  },
];

// Official ImCReTE 2027 tracks are not yet specified in the 17ᵗʰ Dec 2026 notice.
// Kept configurable here as indicative multidisciplinary domains until ratified.
export const tracksConfirmed = false;

export const researchTracks: ResearchTrack[] = [
  {
    number: '01',
    id: 'track-01',
    title: 'Computing & Digital Technologies',
    category: 'Computing & AI',
    departmentTag: 'Computing & Digital Technologies',
    icon: 'brain',
    shortDescription: 'Proposed research area, pending confirmation.',
    subtopics: [
      'Computer Science',
      'Information Technology',
      'AI/ML',
      'Data Science',
      'Computer Applications',
      'Cybersecurity',
    ],
  },
  {
    number: '02',
    id: 'track-02',
    title: 'Electronics & Communication',
    category: 'Electronics & Robotics',
    departmentTag: 'Electronics & Communication',
    icon: 'radio',
    shortDescription: 'Proposed research area, pending confirmation.',
    subtopics: ['Electronics', 'Communication', 'Instrumentation', 'VLSI', 'Embedded Systems'],
  },
  {
    number: '03',
    id: 'track-03',
    title: 'Mechanical & Allied Engineering',
    category: 'Core & Sustainable Engineering',
    departmentTag: 'Mechanical & Allied Engineering',
    icon: 'cog',
    shortDescription: 'Proposed research area, pending confirmation.',
    subtopics: [
      'Mechanical Engineering',
      'Mechatronics',
      'Robotics',
      'Automation',
      'Production',
      'Automobile',
      'Thermal Engineering',
    ],
  },
  {
    number: '04',
    id: 'track-04',
    title: 'Civil & Environmental Engineering',
    category: 'Core & Sustainable Engineering',
    departmentTag: 'Civil & Environmental Engineering',
    icon: 'building',
    shortDescription: 'Proposed research area, pending confirmation.',
    subtopics: ['Civil Engineering', 'Environmental Engineering', 'Geotechnical Engineering'],
  },
  {
    number: '05',
    id: 'track-05',
    title: 'Applied Science & Sustainability',
    category: 'Interdisciplinary',
    departmentTag: 'Applied & Interdisciplinary Research',
    icon: 'layers',
    shortDescription: 'Proposed research area, pending confirmation.',
    subtopics: ['Applied Science', 'Sustainability', 'Interdisciplinary Research'],
  },
];

export const importantDates: ImportantDateItem[] = [
  {
    id: 'date-open',
    milestone: 'Call for Papers',
    dateDisplay: '8 January 2027',
    status: 'tentative',
    description:
      'Proposed Call for Papers release date, pending client approval.',
  },
  {
    id: 'date-deadline',
    milestone: 'Full Paper Submission',
    dateDisplay: '28 February 2027',
    status: 'tentative',
    description: 'Proposed full paper submission deadline, pending client approval.',
  },
  {
    id: 'date-notification',
    milestone: 'Acceptance Notification',
    dateDisplay: '12 March 2027',
    status: 'tentative',
    description: 'Proposed acceptance notification date, pending client approval.',
  },
  {
    id: 'date-camera-ready',
    milestone: 'Camera-Ready Paper Submission',
    dateDisplay: '20 March 2027',
    status: 'tentative',
    description: 'Proposed camera-ready submission date, pending client approval.',
  },
  {
    id: 'date-author-reg',
    milestone: 'Author Registration',
    dateDisplay: '22 March 2027',
    status: 'tentative',
    description: 'Proposed author registration date, pending client approval.',
  },
  {
    id: 'date-conference',
    milestone: 'Conference Dates',
    dateDisplay: '2 & 3 April 2027 (Friday & Saturday)',
    status: 'upcoming',
    description: 'Confirmed conference dates for ImCReTE 2027.',
  },
];

export const keynoteSpeakers: SpeakerProfile[] = [];

export const institutionalLeadership: CommitteeGroup[] = [
  {
    id: 'chief-patrons-board',
    title: 'Chief Patrons',
    subtitle: "Chief Patrons of KJ's Educational Institutes (KJEI), Pune.",
    layout: 'leadership',
    emptyMessage: 'Chief Patron details to be announced.',
    members: [
      {
        id: 'cp-1',
        name: 'Hon. Shri Kalyan Jadhav',
        designation: 'Founder President',
        affiliation: 'KJEI, Pune',
        photoUrl: '/images/leadership/01_Kalyan_J_Jadhav.jpg',
        photoPosition: '50% 15%',
        altText:
          "Official portrait of Hon. Shri Kalyan Jadhav, Founder President, KJ's Educational Institutes, Pune",
      },
      {
        id: 'cp-2',
        name: 'Mr. Vinod K. Jadhav',
        designation: 'Treasurer',
        affiliation: 'KJEI, Pune',
        photoUrl: '/images/patrons/vinod-k-jadhav.webp',
        photoPosition: '50% 20%',
        altText: 'Official portrait of Mr. Vinod K. Jadhav, Treasurer, KJEI, Pune',
      },
      {
        id: 'cp-3',
        name: 'Mrs. Harshada V. Jadhav',
        designation: 'Managing Director',
        affiliation: 'KJEI, Pune',
        photoUrl: '/images/patrons/harshada-v-jadhav.webp',
        photoPosition: '50% 20%',
        altText: 'Official portrait of Mrs. Harshada V. Jadhav, Managing Director, KJEI, Pune',
      },
      {
        id: 'cp-4',
        name: 'Mrs. Vibhavari Jadhav-Deshmukh',
        designation: 'Managing Director',
        affiliation: 'KJEI, Pune',
        photoUrl: '/images/patrons/vibhavari-jadhav-deshmukh.webp',
        photoPosition: '50% 20%',
        altText:
          'Official portrait of Mrs. Vibhavari Jadhav-Deshmukh, Managing Director, KJEI, Pune',
      },
    ],
  },
  {
    id: 'patrons-board',
    title: 'Patrons',
    subtitle: 'Institutional leadership guiding ImCReTE 2027.',
    layout: 'leadership',
    emptyMessage: 'Patron details to be announced.',
    members: [
      {
        id: 'pat-1',
        name: 'Maj. Gen. Sameer Kalla, VSM (Retd.)',
        designation: 'Executive Director',
        affiliation: 'KJEI, Pune',
        photoUrl: '/images/patrons/maj-gen-sameer-kalla.webp',
        photoPosition: '50% 20%',
        altText:
          'Official portrait of Maj. Gen. Sameer Kalla, VSM (Retd.), Executive Director, KJEI, Pune',
      },
      {
        id: 'pat-2',
        name: 'Dr. Ajay Fulambarkar',
        designation: 'Technical Director',
        affiliation: 'KJEI, Pune',
        photoUrl: '/images/patrons/dr-ajay-fulambarkar.webp',
        photoPosition: '50% 20%',
        altText:
          'Official portrait of Dr. Ajay Fulambarkar, Technical Director, KJEI, Pune',
      },
      {
        id: 'pat-3',
        name: 'Dr. Hemant Deshmukh',
        designation: 'Dean, Student Development & Welfare',
        affiliation: 'KJEI',
        photoUrl: '/images/patrons/dr-hemant-s-deshmukh.webp',
        photoPosition: '50% 20%',
        altText:
          'Official portrait of Dr. Hemant Deshmukh, Dean of Student Development and Welfare, KJEI',
      },
      {
        id: 'pat-4',
        name: 'Dr. Rupesh J. Patil',
        designation: 'Principal',
        affiliation: 'Trinity Academy of Engineering, Pune',
        photoUrl: '/images/leadership/02_Rupesh_J_Patil.jpg',
        photoPosition: '50% 18%',
        altText:
          'Official portrait of Dr. Rupesh J. Patil, Principal, Trinity Academy of Engineering, Pune',
      },
    ],
  },
];

export const conferenceLeadership: CommitteeGroup[] = [
  {
    id: 'conf-leadership',
    title: 'Conference Leadership',
    subtitle:
      'Official Convener, Coordinator, and Co-Conveners appointed for ImCReTE 2027 (Notice dated 17ᵗʰ December 2026)',
    layout: 'leadership',
    emptyMessage: 'Conference leadership details to be announced.',
    members: [
      {
        id: 'lead-1',
        name: 'Prof. Lagdive Rambhau Baburao',
        designation: 'Convener',
        department: 'Department of Computer Engineering',
        affiliation: 'Trinity Academy of Engineering, Pune',
        photoUrl: '/images/leadership/03_Rambhau_B_Lagdive.jpg',
        photoPosition: '28% 20%',
        altText:
          'Official portrait of Prof. Lagdive Rambhau Baburao, Convener, Department of Computer Engineering',
      },
      {
        id: 'lead-2',
        name: 'Dr. M. K. Chaudhary',
        designation: 'Coordinator',
        department: 'Department of Mechanical Engineering',
        affiliation: 'Trinity Academy of Engineering, Pune',
        photoUrl: '/images/leadership/04_Manoj_K_Chaudhary.png',
        photoPosition: '50% 10%',
        altText:
          'Official portrait of Dr. M. K. Chaudhary, Coordinator, Department of Mechanical Engineering',
      },
      {
        id: 'lead-3',
        name: 'Dr. Adagale Sushadevi Shamrao',
        designation: 'Co-Convener',
        department: 'Department of Computer Engineering',
        affiliation: 'Trinity Academy of Engineering, Pune',
        photoUrl: '/images/leadership/05_Sushadevi_S_Adagale.png',
        photoPosition: '50% 22%',
        altText:
          'Official portrait of Dr. Adagale Sushadevi Shamrao, Co-Convener, Department of Computer Engineering',
      },
      {
        id: 'lead-4',
        name: 'Dr. Khan Shabeena W.',
        designation: 'Co-Convener',
        department: 'Department of MCA',
        affiliation: 'Trinity Academy of Engineering, Pune',
        photoUrl: '/images/leadership/06_Shabeena_W_Khan.webp',
        photoPosition: '50% 15%',
        altText:
          'Official portrait of Dr. Khan Shabeena W., Co-Convener, Department of MCA',
      },
    ],
  },
];

export const departmentOrganizingCommittee: DepartmentCommitteeGroup[] = [
  {
    id: 'dept-comp',
    department: 'Computer Engineering',
    members: [
      { name: 'Dr. Adagale Sushadevi Shamrao', roleNote: 'Co-Convener & Committee Member' },
      { name: 'Mrs. Joshi Shweta Anand' },
    ],
  },
  {
    id: 'dept-civil',
    department: 'Civil Engineering',
    members: [{ name: 'Prof. K. H. Ghorpade' }],
  },
  {
    id: 'dept-entc',
    department: 'E&TC Engineering',
    members: [{ name: 'Dr. Patil Kranti D.' }, { name: 'Mr. Yawle Rajesh U.' }],
  },
  {
    id: 'dept-it',
    department: 'IT Engineering',
    members: [{ name: 'Dr. Sagale Lakhan Maruti' }, { name: 'Ms. Shaikh Sumaira Anjum' }],
  },
  {
    id: 'dept-mech',
    department: 'Mechanical Engineering',
    members: [{ name: 'Dr. M. K. Chaudhary', roleNote: 'Coordinator & Committee Member' }],
  },
  {
    id: 'dept-mca',
    department: 'MCA',
    members: [
      { name: 'Dr. K. K. Misal' },
      { name: 'Dr. Khan Shabeena W.', roleNote: 'Co-Convener & Committee Member' },
    ],
  },
  {
    id: 'dept-fe',
    department: 'First Year Engineering',
    members: [{ name: 'Dr. Ebhad Swagat Sadashiv' }, { name: 'Dr. Pawar Suvarna S.' }],
  },
];

export const advisoryCommittees: CommitteeGroup[] = [
  {
    id: 'international-advisory',
    title: 'International Advisory Committee (Proposed)',
    subtitle:
      'International advisors from the previous edition, subject to written confirmation for 2027',
    layout: 'list',
    emptyMessage:
      'International Advisory Committee members will be announced once officially confirmed.',
    members: [
      {
        id: 'adv-int-1',
        name: 'Dr. Ranjana U.K. Piyadasa',
        designation: 'International Advisor (Proposed)',
        affiliation: 'University of Colombo, Sri Lanka',
      },
      {
        id: 'adv-int-2',
        name: 'Dr. Sher Afghan Khan',
        designation: 'International Advisor (Proposed)',
        affiliation: 'IIUM, Kuala Lumpur, Malaysia',
      },
      {
        id: 'adv-int-3',
        name: 'Dr. Sunil Kumar Ramamoorthy',
        designation: 'International Advisor (Proposed)',
        affiliation: 'University of Borås, Sweden',
      },
      {
        id: 'adv-int-4',
        name: 'Dr. K S Charak',
        designation: 'International Advisor (Proposed)',
        affiliation: 'Langbustech University, USA',
      },
    ],
  },
  {
    id: 'national-advisory',
    title: 'National Advisory Committee (Proposed)',
    subtitle:
      'National advisors from the previous edition, subject to written confirmation for 2027',
    layout: 'list',
    emptyMessage:
      'National Advisory Committee members will be announced once officially confirmed.',
    members: [
      {
        id: 'adv-nat-1',
        name: 'Dr. Eknath B. Khedkar',
        designation: 'National Advisor (Proposed)',
        affiliation: 'Ajeenkya DY Patil Group, Pune',
      },
      {
        id: 'adv-nat-2',
        name: 'Dr. Suhas Deshmukh',
        designation: 'National Advisor (Proposed)',
        affiliation: 'NCVET, New Delhi',
      },
      {
        id: 'adv-nat-3',
        name: 'Dr. Sachin Kumar Singh',
        designation: 'National Advisor (Proposed)',
        affiliation: 'IIT Dhanbad',
      },
      {
        id: 'adv-nat-4',
        name: 'Dr. Prabhat Kumar',
        designation: 'National Advisor (Proposed)',
        affiliation: 'NIT Manipur',
      },
      {
        id: 'adv-nat-5',
        name: 'Dr. Deepak Kumar',
        designation: 'National Advisor (Proposed)',
        affiliation: 'NIT Durgapur',
      },
      {
        id: 'adv-nat-6',
        name: 'Dr. Vinod Kumar Sharma',
        designation: 'National Advisor (Proposed)',
        affiliation: 'NIT Calicut',
      },
      {
        id: 'adv-nat-7',
        name: 'Dr. Pradeep A. Patil',
        designation: 'National Advisor (Proposed)',
        affiliation: 'Savitribai Phule Pune University (Mechanical & Automobile)',
      },
      {
        id: 'adv-nat-8',
        name: 'Dr. Rahul S. Hingole',
        designation: 'National Advisor (Proposed)',
        affiliation: "MSP's Rajiv Gandhi COE",
      },
      {
        id: 'adv-nat-9',
        name: 'Dr. Dineshsingh G. Thakur',
        designation: 'National Advisor (Proposed)',
        affiliation: 'DIAT Pune',
      },
    ],
  },
  {
    id: 'local-advisory',
    title: 'Local Advisory Committee (Proposed)',
    subtitle:
      'Proposed for reconfirmation from the previous edition at Trinity Academy of Engineering, Pune',
    layout: 'list',
    emptyMessage:
      'Local Advisory Committee members will be announced once officially confirmed.',
    members: [
      {
        id: 'adv-loc-1',
        name: 'Dr. Vaishali M. Joshi',
        designation: 'Dean Academics',
        affiliation: 'Trinity Academy of Engineering, Pune',
      },
      {
        id: 'adv-loc-2',
        name: 'Dr. Deepthi D. Kulkarni',
        designation: 'HOD, E&TC Engineering',
        affiliation: 'Trinity Academy of Engineering, Pune',
      },
      {
        id: 'adv-loc-3',
        name: 'Dr. Amit A. Bhusari',
        designation: 'HOD, MCA',
        affiliation: 'Trinity Academy of Engineering, Pune',
      },
      {
        id: 'adv-loc-4',
        name: 'Mrs. Pratima R. Patil',
        designation: 'HOD, Information Technology',
        affiliation: 'Trinity Academy of Engineering, Pune',
      },
      {
        id: 'adv-loc-5',
        name: 'Mr. Pravin A. Manatkar',
        designation: 'HOD, Civil Engineering',
        affiliation: 'Trinity Academy of Engineering, Pune',
      },
      {
        id: 'adv-loc-6',
        name: 'Dr. Vijay A. Galande',
        designation: 'HOD, Engineering Science',
        affiliation: 'Trinity Academy of Engineering, Pune',
      },
    ],
  },
];

export const technicalProgramCommittees: CommitteeGroup[] = [
  {
    id: 'tpc-chairs',
    title: 'Technical Program Committee Chairs',
    subtitle: 'Oversight of peer-review rigor, track evaluation, and editorial quality',
    layout: 'list',
    members: [],
    emptyMessage:
      'Technical Program Committee Chairs will be announced once finalized.',
  },
  {
    id: 'tpc-reviewers',
    title: 'Track Chairs & Peer-Review Board',
    subtitle: 'Subject-matter reviewers across multidisciplinary engineering and technology domains',
    layout: 'list',
    members: [],
    emptyMessage:
      'Track Chairs and Reviewer Board appointments will be published prior to CFP opening.',
  },
];

export const registrationCategories: RegistrationCategory[] = [
  {
    id: 'reg-ug',
    category: 'UG',
    maximumAuthors: 5,
    proposedFee: 'INR 2,000',
  },
  {
    id: 'reg-pg',
    category: 'PG',
    maximumAuthors: 3,
    proposedFee: 'INR 2,500',
  },
  {
    id: 'reg-scholar',
    category: 'Research Scholar',
    maximumAuthors: 3,
    proposedFee: 'INR 3,000',
  },
  {
    id: 'reg-international',
    category: 'Foreign Participants',
    maximumAuthors: 3,
    proposedFee: 'USD 100',
  },
];

export const submissionDeadline =
  importantDates.find((date) => date.id === 'date-deadline')?.dateDisplay ?? 'To be announced';

export const downloadResources: DownloadResource[] = [
  {
    id: 'dl-brochure',
    title: 'ImCReTE 2027 Conference Brochure',
    description:
      'The approved conference brochure will be available here when released.',
    fileType: 'PDF',
    available: Boolean(brochureUrl),
    url: brochureUrl,
    statusNote: conferenceConfig.brochure.unavailableReason,
  },
  {
    id: 'dl-paper-template',
    title: 'Author Paper Template (DOCX / LaTeX)',
    description: 'The approved paper template and formatting requirements have not been supplied.',
    fileType: 'DOCX / ZIP',
    available: false,
    url: null,
    statusNote: 'Pending client approval and publication guidance',
  },
  {
    id: 'dl-ppt-template',
    title: 'Author Presentation Slide Template',
    description:
      'An approved presentation template has not been supplied.',
    fileType: 'PPTX',
    available: false,
    url: null,
    statusNote: 'Pending client approval',
  },
  {
    id: 'dl-copyright',
    title: 'Author Copyright & Publication Consent Form',
    description:
      'No copyright or publication consent form has been supplied.',
    fileType: 'PDF',
    available: false,
    url: null,
    statusNote: 'Pending client approval and publisher confirmation',
  },
];

// Historical archive in chronological order.
export const previousEditions: ArchiveEdition[] = [
  {
    id: 'arch-ash-2023',
    slug: 'ash-2023',
    recordStatus: 'verified',
    name: 'ASH 2023',
    editionLabel: null,
    isImcreteSeries: false,
    fullTitle: 'National Conference on Multidisciplinary Approaches in Arts, Social Sciences & Humanities',
    year: 2023,
    date: '24–25 February 2023',
    description: 'National conference on multidisciplinary approaches in arts, social sciences and humanities.',
    institution: 'Trinity Academy of Engineering, Pune',
    mode: null,
    convener: null,
    associations: [],
    isbn: '978-93-91535-41-4',
    publicationNotice: null,
    sourceUrl: 'https://www.conferenceworld.in/indi-gallery.php?cID=1457',
    posterImage: null,
    brochureUrl: null,
    websiteUrl: null,
    researchAreas: [],
    speakers: [],
    committeeMembers: [],
    thumbnailImage: '/images/past-conferences/2023/ash-2023/covers-posters/proceedings-cover.webp',
    galleryImages: archiveMediaFor('ASH 2023'),
  },
  {
    id: 'arch-esm-2023',
    slug: 'esm-2023',
    recordStatus: 'verified',
    name: 'ESM 2023',
    editionLabel: null,
    isImcreteSeries: false,
    fullTitle: 'National Conference on Multidisciplinary Approaches in Engineering, Science & Management',
    year: 2023,
    date: '24–25 February 2023',
    description: 'National conference on multidisciplinary approaches in engineering, science and management.',
    institution: 'Trinity Academy of Engineering, Pune',
    mode: null,
    convener: null,
    associations: [],
    isbn: '978-93-91535-40-7',
    publicationNotice: null,
    sourceUrl: 'https://www.conferenceworld.in/indi-gallery.php?cID=1458',
    posterImage: null,
    brochureUrl: null,
    websiteUrl: null,
    researchAreas: [],
    speakers: [],
    committeeMembers: [],
    thumbnailImage: '/images/past-conferences/2023/esm-2023/covers-posters/proceedings-cover.webp',
    galleryImages: archiveMediaFor('ESM 2023'),
  },
  {
    id: 'arch-icgrthe-2023',
    slug: 'icgrthe-2023',
    recordStatus: 'verified',
    name: 'ICGRTHE 2023',
    editionLabel: null,
    isImcreteSeries: false,
    fullTitle: 'International Conference on Global Research Trends in Higher Education',
    year: 2023,
    date: '30 September 2023',
    description: 'International conference on global research trends in higher education.',
    institution: 'Trinity Academy of Engineering, Pune',
    mode: null,
    convener: null,
    associations: [],
    isbn: '978-93-91535-95-7',
    publicationNotice: null,
    sourceUrl: 'https://kjei.edu.in/trinityacademy/assets/pdf/RnD/06_International_Conference_Details.pdf',
    posterImage: null,
    brochureUrl: null,
    websiteUrl: null,
    researchAreas: [],
    speakers: [],
    committeeMembers: [],
    thumbnailImage: '/images/past-conferences/2023/icgrthe-2023/covers-posters/conference-cover.webp',
    galleryImages: archiveMediaFor('ICGRTHE 2023', 'ICGRTHE / ICSETI 2023'),
  },
  {
    id: 'arch-icseti-2023',
    slug: 'icseti-2023',
    recordStatus: 'verified',
    name: 'ICSETI 2023',
    editionLabel: null,
    isImcreteSeries: false,
    fullTitle: 'International Conference on Science, Engineering & Technological Innovations',
    year: 2023,
    date: '30 September 2023',
    description: 'International conference on science, engineering and technological innovations.',
    institution: 'Trinity Academy of Engineering, Pune',
    mode: null,
    convener: null,
    associations: [],
    isbn: '978-93-91535-83-4',
    publicationNotice: null,
    sourceUrl: 'https://kjei.edu.in/trinityacademy/assets/pdf/RnD/06_International_Conference_Details.pdf',
    posterImage: null,
    brochureUrl: null,
    websiteUrl: null,
    researchAreas: [],
    speakers: [],
    committeeMembers: [],
    thumbnailImage: '/images/past-conferences/2023/icseti-2023/covers-posters/conference-cover.webp',
    galleryImages: archiveMediaFor('ICSETI 2023', 'ICGRTHE / ICSETI 2023'),
  },
  {
    id: 'arch-sem-2024',
    slug: 'sem-2024',
    recordStatus: 'verified',
    name: 'SEM 2024',
    editionLabel: null,
    isImcreteSeries: false,
    fullTitle: 'International Conference on Recent Advances in Science, Engineering and Management',
    year: 2024,
    date: '30 November 2024',
    description: 'International conference on recent advances in science, engineering and management.',
    institution: 'Trinity Academy of Engineering, Pune',
    mode: null,
    convener: null,
    associations: [],
    isbn: '978-93-91535-75-9',
    publicationNotice: null,
    sourceUrl: 'https://kjei.edu.in/trinityacademy/assets/pdf/RnD/06_International_Conference_Details.pdf',
    posterImage: null,
    brochureUrl: null,
    websiteUrl: null,
    researchAreas: [],
    speakers: [],
    committeeMembers: [],
    thumbnailImage: '/images/past-conferences/2024/sem-2024/photos/inaugural-address.webp',
    galleryImages: archiveMediaFor('SEM 2024'),
  },
  {
    id: 'arch-2025-pending',
    slug: '2025-pending-verification',
    recordStatus: 'pending-confirmation',
    name: '2025 conference details pending verification',
    editionLabel: null,
    isImcreteSeries: false,
    fullTitle: 'No independently verified conference details or event media are available.',
    year: 2025,
    date: 'Pending verification',
    description: 'No independently verified 2025 conference details or event media are available.',
    institution: 'Trinity Academy of Engineering, Pune',
    mode: null,
    convener: null,
    associations: [],
    isbn: null,
    publicationNotice: 'No 2025 photographs are published; the available report material is dated 30 November 2024.',
    posterImage: null,
    brochureUrl: null,
    websiteUrl: null,
    researchAreas: [],
    speakers: [],
    committeeMembers: [],
    thumbnailImage: null,
    galleryImages: [],
  },
  {
    id: 'arch-imcrete-2026',
    slug: 'imcrete-2026',
    recordStatus: 'verified',
    name: 'ImCReTE 2026',
    editionLabel: '3rd Edition',
    isImcreteSeries: true,
    fullTitle: '3rd International Multidisciplinary Conference on Research, Technology & Engineering',
    year: 2026,
    date: '11 April 2026',
    description: 'The third ImCReTE conference, held in hybrid mode with international academic partners.',
    institution: 'Trinity Academy of Engineering, Pune',
    mode: 'Hybrid',
    convener: null,
    associations: ['University of Colombo, Sri Lanka', 'Langbustech University, USA'],
    isbn: '978-81-999684-1-7',
    publicationNotice: null,
    sourceUrl: 'https://kjei.edu.in/trinityacademy/assets/pdf/RnD/06_International_Conference_Details.pdf',
    proceedingsUrl: 'https://kjei.edu.in/trinityacademy/assets/pdf/RnD/13_Research_Papers_IMCRETE-2026.pdf',
    highlights: [
      { value: '275', label: 'abstracts submitted' },
      { value: '225', label: 'abstracts shortlisted' },
      { value: '148', label: 'offline paper presentations' },
      { value: '54', label: 'online paper presentations' },
      { value: '202', label: 'papers selected for proceedings' },
    ],
    posterImage: null,
    brochureUrl: null,
    websiteUrl: null,
    researchAreas: [],
    speakers: [],
    committeeMembers: [],
    thumbnailImage: '/images/past-conferences/2026/imcrete-2026/photos/stage-group-photo.webp',
    galleryImages: archiveMediaFor('ImCReTE 2026'),
  },
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: '/images/banner1.jpg',
    alt: "KJ's Educational Institutes and Trinity Academy of Engineering campus nestled against Bopdev Ghat hills in Pune",
    caption:
      'Panoramic view of the 125-acre green valley campus at Bopdev Ghat, Kondhwa-Saswad Road, Pune.',
    category: 'Campus',
  },
  {
    id: 'gal-2',
    src: '/images/learning1.jpg',
    alt: 'Students collaborating with laptops and reference books inside the Trinity Academy of Engineering central library',
    caption: 'Collaborative academic study and literature review inside the TAE Central Library.',
    category: 'Academic',
  },
  {
    id: 'gal-3',
    src: '/images/learning3.jpg',
    alt: 'Engineering students working in a computing laboratory at Trinity Academy of Engineering',
    caption: 'Departmental computing laboratory supporting undergraduate and postgraduate research.',
    category: 'Academic',
  },
  {
    id: 'gal-4',
    src: '/images/learning2.jpg',
    alt: 'TAE students engaged in peer project discussions on the campus grounds',
    caption: 'Student teams engaged in interdisciplinary project discussions on campus.',
    category: 'Campus',
  },
  {
    id: 'gal-5',
    src: '/images/banner.jpg',
    alt: 'Trinity Academy of Engineering students collaborating outdoors on campus with laptops',
    caption: 'TAE engineering students collaborating on technical projects on campus.',
    category: 'Campus',
  },
];

export const conferenceFaqs: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'When and where is ImCReTE 2027 being held?',
    answer:
      'ImCReTE 2027 (4ᵗʰ International Multidisciplinary Conference on Research, Technology & Engineering) is scheduled for 2ⁿᵈ & 3ʳᵈ April 2027 (Friday and Saturday) at Trinity Academy of Engineering, Pune in Hybrid Mode (both online and offline participation).',
  },
  {
    id: 'faq-2',
    question: 'Who is organizing ImCReTE 2027?',
    answer:
      'ImCReTE 2027 is jointly organized by the Department of Computer Engineering and the Research & Development (R&D) Cell of Trinity Academy of Engineering, Pune, supported by faculty organizing committee members across seven engineering and MCA departments.',
  },
  {
    id: 'faq-3',
    question: 'What are the proposed university and publishing associations?',
    answer:
      'As per the official notice dated 17ᵗʰ December 2026, Langbustech University (New Jersey, USA) and Springer / ASME Publisher are proposed associations. Official confirmation and indexing details will be published once finalized.',
  },
  {
    id: 'faq-4',
    question: 'What are the key submission deadlines, and when will tracks and fees be finalized?',
    answer:
      'Proposed dates are Call for Papers on 8 January 2027, full paper submission on 28 February 2027, acceptance notification on 12 March 2027, camera-ready submission on 20 March 2027, and author registration on 22 March 2027. These milestones, research areas, and fees await client approval.',
  },
  {
    id: 'faq-5',
    question: 'Can international and outstation participants attend online?',
    answer:
      'Yes. ImCReTE 2027 will be conducted in Hybrid Mode, supporting both in-person attendance at the TAE campus in Pune and online presentation/participation.',
  },
];
