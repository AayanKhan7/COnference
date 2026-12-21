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
  ScheduleDay,
  SpeakerProfile,
} from '../types/conference';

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
    addressLine1: 'Sr. No. 25 & 27, Kondhwa-Saswad Road',
    addressLine2: 'Bopdev Ghat, Pisoli',
    cityStatePin: 'Pune – 411048, Maharashtra',
    country: 'India',
    mapQueryUrl:
      'https://maps.google.com/?q=Trinity+Academy+of+Engineering+Kondhwa+Saswad+Road+Bopdev+Ghat+Pune+411048',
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
      'The online paper submission portal and submission deadlines will be published following formal Call for Papers release.',
  },
  registrationPortal: {
    available: false,
    label: 'Register Now',
    platformName: 'Delegate & Author Registration',
    url: null,
    unavailableReason:
      'Registration categories and fee schedules for ImCReTE 2027 will open after formal schedule and fee approval.',
  },
  brochure: {
    available: false,
    url: null,
    unavailableReason:
      'The official ImCReTE 2027 conference brochure PDF is currently under preparation and will be enabled once released.',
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
    category: 'Official Notice',
    title: 'ImCReTE 2027 Scheduled for 2ⁿᵈ & 3ʳᵈ April 2027 (Hybrid Mode)',
    summary:
      'Per official college notice dated 17ᵗʰ December 2026, the 4ᵗʰ International Multidisciplinary Conference on Research, Technology & Engineering will be hosted at Trinity Academy of Engineering, Pune in Hybrid Mode.',
    dateLabel: '17ᵗʰ Dec 2026',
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
    title: 'Tracks, Submission Deadlines & Registration Fees To Be Announced',
    summary:
      'Confirmed conference theme, research tracks, manuscript submission portal, and registration fee structure will be published once finalized.',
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
    title: 'Artificial Intelligence and Machine Learning',
    category: 'Computing & AI',
    departmentTag: 'Computer / AI & ML',
    icon: 'brain',
    shortDescription:
      'Foundational theory, deep architectures, generative models, and trustworthy AI systems.',
    subtopics: [
      'Deep Learning & Neural Architectures',
      'Explainable, Responsible & Trustworthy AI',
      'Natural Language Processing & Large Language Models',
      'Reinforcement & Federated Learning',
    ],
  },
  {
    number: '02',
    id: 'track-02',
    title: 'Data Science and Big Data Analytics',
    category: 'Computing & AI',
    departmentTag: 'Information Technology',
    icon: 'database',
    shortDescription:
      'Scalable data pipelines, statistical modeling, graph analytics, and decision intelligence.',
    subtopics: [
      'Scalable Data Engineering & Stream Processing',
      'Predictive Modeling & Time-Series Forecasting',
      'Knowledge Graphs & Semantic Analytics',
      'Healthcare, FinTech & Urban Data Analytics',
    ],
  },
  {
    number: '03',
    id: 'track-03',
    title: 'Cybersecurity and Cloud Computing',
    category: 'Computing & AI',
    departmentTag: 'Computer / IT',
    icon: 'shield',
    shortDescription:
      'Resilient distributed infrastructure, cryptographic protocols, and zero-trust security.',
    subtopics: [
      'Network Security & Intrusion Detection',
      'Applied Cryptography & Blockchain Systems',
      'Cloud-Native, Edge & Serverless Architectures',
      'Zero-Trust Security & Digital Forensics',
    ],
  },
  {
    number: '04',
    id: 'track-04',
    title: 'Computer Vision and Intelligent Systems',
    category: 'Computing & AI',
    departmentTag: 'AI & ML / MCA',
    icon: 'eye',
    shortDescription:
      'Visual perception, multimodal understanding, medical imaging, and spatial computing.',
    subtopics: [
      'Object Detection, Segmentation & Scene Understanding',
      'Medical Image Analysis & Biometrics',
      'Multimodal Perception & Spatial Computing',
      'Real-Time Video Analytics & Edge Vision',
    ],
  },
  {
    number: '05',
    id: 'track-05',
    title: 'Internet of Things and Embedded Systems',
    category: 'Electronics & Robotics',
    departmentTag: 'E&TC Engineering',
    icon: 'cpu',
    shortDescription:
      'Low-power sensor networks, edge intelligence, VLSI accelerators, and real-time systems.',
    subtopics: [
      'Smart Sensor Networks & LPWAN Protocols',
      'Edge AI & TinyML Hardware Implementations',
      'VLSI Design, FPGA & ASIC Architectures',
      'Cyber-Physical Systems & Digital Twins',
    ],
  },
  {
    number: '06',
    id: 'track-06',
    title: 'Electronics and Communication Technologies',
    category: 'Electronics & Robotics',
    departmentTag: 'E&TC Engineering',
    icon: 'radio',
    shortDescription:
      'Next-generation wireless networks, RF engineering, signal processing, and optical links.',
    subtopics: [
      '5G/6G Wireless & Massive MIMO Systems',
      'Signal, Speech & Image Processing',
      'RF, Microwave & Smart Antenna Design',
      'Optical & Vehicular Communication Networks',
    ],
  },
  {
    number: '07',
    id: 'track-07',
    title: 'Robotics and Industrial Automation',
    category: 'Electronics & Robotics',
    departmentTag: 'Mechanical / Robotics',
    icon: 'bot',
    shortDescription:
      'Autonomous navigation, precision control, human-robot collaboration, and Industry 4.0.',
    subtopics: [
      'Autonomous Mobile Robots & SLAM',
      'Mechatronics & Intelligent Control Systems',
      'Human-Robot Interaction & Cobots',
      'Industrial Automation & Unmanned Systems',
    ],
  },
  {
    number: '08',
    id: 'track-08',
    title: 'Mechanical and Manufacturing Technologies',
    category: 'Core & Sustainable Engineering',
    departmentTag: 'Mechanical Engineering',
    icon: 'cog',
    shortDescription:
      'Advanced materials, additive manufacturing, thermal sciences, and computational mechanics.',
    subtopics: [
      'Additive Manufacturing & Smart Materials',
      'CAD/CAM, FEA & Computational Fluid Dynamics',
      'Precision Machining & Sustainable Manufacturing',
      'Condition Monitoring & Predictive Maintenance',
    ],
  },
  {
    number: '09',
    id: 'track-09',
    title: 'Civil Engineering and Smart Infrastructure',
    category: 'Core & Sustainable Engineering',
    departmentTag: 'Civil Engineering',
    icon: 'building',
    shortDescription:
      'Resilient structural design, geotechnical innovation, smart mobility, and urban systems.',
    subtopics: [
      'Resilient Structures & Earthquake Engineering',
      'Smart Cities, GIS & Transportation Modeling',
      'Green Concrete & Sustainable Construction Materials',
      'Structural Health Monitoring with IoT',
    ],
  },
  {
    number: '10',
    id: 'track-10',
    title: 'Sustainable Engineering and Energy Systems',
    category: 'Core & Sustainable Engineering',
    departmentTag: 'Multidisciplinary Engineering',
    icon: 'leaf',
    shortDescription:
      'Renewable power integration, electric mobility, smart microgrids, and low-carbon tech.',
    subtopics: [
      'Solar, Wind & Hybrid Renewable Systems',
      'Electric Vehicles & Battery Management',
      'Smart Grids & Energy Storage Optimization',
      'Circular Economy & Green Computing',
    ],
  },
  {
    number: '11',
    id: 'track-11',
    title: 'Emerging Computing & Applied Sciences',
    category: 'Interdisciplinary',
    departmentTag: 'MCA / First Year Engg.',
    icon: 'atom',
    shortDescription:
      'Quantum algorithms, high-performance computing, computational mathematics, and applied sciences.',
    subtopics: [
      'Quantum Computing Algorithms & Cryptography',
      'High-Performance & GPU Cluster Computing',
      'Computational Mathematics & Applied Physics',
      'Software Engineering for Complex Systems',
    ],
  },
  {
    number: '12',
    id: 'track-12',
    title: 'Interdisciplinary Research and Innovation',
    category: 'Interdisciplinary',
    departmentTag: 'R&D Cell / All Depts.',
    icon: 'layers',
    shortDescription:
      'Cross-domain engineering convergence addressing societal, educational, and healthcare challenges.',
    subtopics: [
      'AgriTech & Precision Rural Engineering',
      'Assistive Technologies & Healthcare Engineering',
      'Engineering Education & Cognitive Systems',
      'Technology Entrepreneurship & Policy',
    ],
  },
];

export const importantDates: ImportantDateItem[] = [
  {
    id: 'date-open',
    milestone: 'Paper Submission Opening',
    dateDisplay: 'To be announced',
    status: 'tba',
    description: 'Activation of the online manuscript submission portal for prospective authors.',
  },
  {
    id: 'date-deadline',
    milestone: 'Paper Submission Deadline',
    dateDisplay: 'To be announced',
    status: 'tba',
    description: 'Final date for submitting full-length original research manuscripts.',
  },
  {
    id: 'date-notification',
    milestone: 'Notification of Acceptance',
    dateDisplay: 'To be announced',
    status: 'tba',
    description: 'Communication of peer-review decisions and reviewer feedback to authors.',
  },
  {
    id: 'date-early-bird',
    milestone: 'Early Bird Registration',
    dateDisplay: 'To be announced',
    status: 'tba',
    description: 'Priority registration window for authors of accepted manuscripts and early delegates.',
  },
  {
    id: 'date-final-reg',
    milestone: 'Final Registration Deadline',
    dateDisplay: 'To be announced',
    status: 'tba',
    description: 'Closing date for author and participant conference registration.',
  },
  {
    id: 'date-camera-ready',
    milestone: 'Camera-Ready Paper Submission',
    dateDisplay: 'To be announced',
    status: 'tba',
    description: 'Submission of formatted final manuscripts incorporating reviewer revisions.',
  },
  {
    id: 'date-conference',
    milestone: 'Conference Dates (ImCReTE 2027)',
    dateDisplay: '2ⁿᵈ & 3ʳᵈ April 2027',
    status: 'upcoming',
    description:
      'Friday & Saturday — Two-day international conference in Hybrid Mode at Trinity Academy of Engineering, Pune.',
  },
];

export const keynoteSpeakers: SpeakerProfile[] = [];

export const institutionalLeadership: CommitteeGroup[] = [
  {
    id: 'chief-patron',
    title: 'Institutional Leadership',
    subtitle: "Executive patronage guiding KJ's Educational Institutes and Trinity Academy of Engineering",
    layout: 'leadership',
    emptyMessage: 'Institutional leadership details to be announced.',
    members: [
      {
        id: 'inst-1',
        name: 'Hon. Shri. Kalyan J. Jadhav',
        designation: 'Founder President (Chief Patron)',
        affiliation: "KJ's Educational Institutes (KJEI), Pune",
      },
      {
        id: 'inst-2',
        name: 'Dr. Rupesh J. Patil',
        designation: 'Principal (Patron)',
        affiliation: 'Trinity Academy of Engineering, Pune (NAAC A+ | Affiliated to SPPU)',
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
        department: 'Computer Engineering',
        affiliation: 'Department of Computer Engineering, Trinity Academy of Engineering, Pune',
      },
      {
        id: 'lead-2',
        name: 'Dr. M. K. Chaudhary',
        designation: 'Coordinator',
        department: 'Mechanical Engineering',
        affiliation: 'Department of Mechanical Engineering, Trinity Academy of Engineering, Pune',
      },
      {
        id: 'lead-3',
        name: 'Dr. Adagale Sushadevi Shamrao',
        designation: 'Co-Convener',
        department: 'Computer Engineering',
        affiliation: 'Department of Computer Engineering, Trinity Academy of Engineering, Pune',
      },
      {
        id: 'lead-4',
        name: 'Dr. Khan Shabeena W.',
        designation: 'Co-Convener',
        department: 'MCA',
        affiliation: 'Department of MCA, Trinity Academy of Engineering, Pune',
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
    title: 'International Advisory Committee',
    subtitle: 'Global academicians and research leaders advising ImCReTE 2027',
    layout: 'list',
    members: [],
    emptyMessage:
      'International Advisory Committee members will be announced once officially confirmed.',
  },
  {
    id: 'national-advisory',
    title: 'National Advisory Committee',
    subtitle: 'Senior faculty and domain leaders from Indian universities and R&D institutes',
    layout: 'list',
    members: [],
    emptyMessage:
      'National Advisory Committee members will be announced once officially confirmed.',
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
    id: 'reg-student',
    category: 'UG / PG Students',
    eligibility: 'Full-time undergraduate or postgraduate students with valid institutional ID',
    earlyBirdINR: 'To be announced',
    regularINR: 'To be announced',
    internationalUSD: 'To be announced',
  },
  {
    id: 'reg-scholar',
    category: 'Research Scholars (Ph.D.)',
    eligibility: 'Full-time or part-time doctoral scholars presenting accepted work or attending',
    earlyBirdINR: 'To be announced',
    regularINR: 'To be announced',
    internationalUSD: 'To be announced',
  },
  {
    id: 'reg-academician',
    category: 'Academicians / Faculty',
    eligibility: 'Faculty members and researchers from universities, colleges, and R&D institutes',
    earlyBirdINR: 'To be announced',
    regularINR: 'To be announced',
    internationalUSD: 'To be announced',
  },
  {
    id: 'reg-industry',
    category: 'Industry Professionals',
    eligibility: 'Practicing engineers, R&D professionals, and corporate delegates',
    earlyBirdINR: 'To be announced',
    regularINR: 'To be announced',
    internationalUSD: 'To be announced',
  },
  {
    id: 'reg-international',
    category: 'International Participants',
    eligibility: 'Authors and online/offline delegates affiliated with institutions outside India',
    earlyBirdINR: '—',
    regularINR: '—',
    internationalUSD: 'To be announced',
  },
];

export const submissionDeadline =
  importantDates.find((date) => date.id === 'date-deadline')?.dateDisplay ?? 'To be announced';

export const downloadResources: DownloadResource[] = [
  {
    id: 'dl-brochure',
    title: 'ImCReTE 2027 Official Conference Brochure',
    description:
      'Complete overview of the 4ᵗʰ edition, conference scope, leadership, important dates, and host institution.',
    fileType: 'PDF',
    available: Boolean(brochureUrl),
    url: brochureUrl,
    statusNote: conferenceConfig.brochure.unavailableReason,
  },
  {
    id: 'dl-paper-template',
    title: 'Manuscript Preparation Template (DOCX / LaTeX)',
    description:
      'Formatted conference paper template aligned with finalized publisher guidelines.',
    fileType: 'DOCX / ZIP',
    available: false,
    url: null,
    statusNote: 'To be published upon publishing partner confirmation',
  },
  {
    id: 'dl-ppt-template',
    title: 'Author Presentation Slide Template',
    description:
      'Official ImCReTE 2027 presentation template for hybrid (online and offline) paper presenters.',
    fileType: 'PPTX',
    available: false,
    url: null,
    statusNote: 'Will be released ahead of technical sessions',
  },
  {
    id: 'dl-copyright',
    title: 'Author Copyright & Publication Consent Form',
    description:
      'Publication agreement required during camera-ready manuscript submission for accepted papers.',
    fileType: 'PDF',
    available: false,
    url: null,
    statusNote: 'Pending final publishing partner confirmation',
  },
];

export const scheduleFramework: ScheduleDay[] = [
  {
    id: 'day-1',
    dayLabel: 'Day 01 — Friday',
    dateLabel: '2ⁿᵈ April 2027',
    tentative: true,
    slots: [
      {
        id: 'd1-s1',
        timeRange: 'Time TBA',
        title: 'Delegate Registration & Hybrid Check-In',
        type: 'Break',
        venue: 'Trinity Academy of Engineering, Pune & Online Portal',
      },
      {
        id: 'd1-s2',
        timeRange: 'Time TBA',
        title: 'Inaugural Ceremony & Welcome Address',
        type: 'Ceremony',
        venue: 'TAE Campus Auditorium & Hybrid Stream',
        speakerOrChair: 'Convener, Coordinator & Institutional Leadership',
      },
      {
        id: 'd1-s3',
        timeRange: 'Time TBA',
        title: 'Keynote Session I (Speaker To Be Announced)',
        type: 'Keynote',
        venue: 'TAE Campus Auditorium & Hybrid Stream',
      },
      {
        id: 'd1-s4',
        timeRange: 'Time TBA',
        title: 'Technical Paper Presentation Sessions — Day 1',
        type: 'Technical Session',
        venue: 'Departmental Seminar Halls & Online Rooms (TBA)',
      },
    ],
  },
  {
    id: 'day-2',
    dayLabel: 'Day 02 — Saturday',
    dateLabel: '3ʳᵈ April 2027',
    tentative: true,
    slots: [
      {
        id: 'd2-s1',
        timeRange: 'Time TBA',
        title: 'Keynote Session II (Speaker To Be Announced)',
        type: 'Keynote',
        venue: 'TAE Campus Auditorium & Hybrid Stream',
      },
      {
        id: 'd2-s2',
        timeRange: 'Time TBA',
        title: 'Technical Paper Presentation Sessions — Day 2',
        type: 'Technical Session',
        venue: 'Departmental Seminar Halls & Online Rooms (TBA)',
      },
      {
        id: 'd2-s3',
        timeRange: 'Time TBA',
        title: 'Panel Discussion & Interdisciplinary Colloquium',
        type: 'Panel',
        venue: 'TAE Campus Auditorium & Hybrid Stream',
      },
      {
        id: 'd2-s4',
        timeRange: 'Time TBA',
        title: 'Valedictory Function & Closing Ceremony',
        type: 'Ceremony',
        venue: 'TAE Campus Auditorium & Hybrid Stream',
      },
    ],
  },
];

// Verified historical conference archive (reverse chronological order).
// Optional poster/brochure/committee/speaker/gallery fields remain null/empty until source files are added.
export const previousEditions: ArchiveEdition[] = [
  {
    id: 'arch-imcrete-2026',
    slug: 'imcrete-2026',
    name: 'ImCReTE 2026',
    editionLabel: '3ʳᵈ Edition',
    isImcreteSeries: true,
    fullTitle:
      '3ʳᵈ International Multidisciplinary Conference on Research, Technology & Engineering',
    year: 2026,
    date: '11ᵗʰ April 2026',
    description:
      'Third edition of the ImCReTE international multidisciplinary conference series hosted by Trinity Academy of Engineering, Pune in Hybrid Mode in association with University of Colombo, Sri Lanka.',
    institution: 'Trinity Academy of Engineering, Pune',
    mode: 'Hybrid Mode',
    convener: null,
    associations: ['University of Colombo, Sri Lanka'],
    isbn: '978-81-999684-1-7',
    publicationNotice:
      'The archived conference poster announced ISBN proceedings (ISBN: 978-81-999684-1-7) and publication opportunities for selected papers in Springer, subject to its stated policies.',
    posterImage: null,
    brochureUrl: null,
    websiteUrl: 'https://kjei.edu.in/imcrete2026/index.html',
    researchAreas: [
      'Multidisciplinary Research',
      'Technology & Engineering',
      'Applied Sciences & Computing',
    ],
    speakers: [],
    committeeMembers: [],
    galleryImages: [],
  },
  {
    id: 'arch-icseti-2023',
    slug: 'icseti-2023',
    name: 'ICSETI 2023',
    editionLabel: 'TAE Hosted Conference',
    isImcreteSeries: false,
    fullTitle: 'International Conference on Science, Engineering & Technological Innovations',
    year: 2023,
    date: '30ᵗʰ September 2023',
    description:
      'Focused on research, technological advancements and innovation across engineering, science and management. Organized by Trinity Academy of Engineering, Pune (separate conference series).',
    institution: 'Trinity Academy of Engineering, Pune',
    mode: null,
    convener: 'Dr. Mukund B. Wagh',
    associations: [],
    isbn: null,
    publicationNotice: null,
    posterImage: null,
    brochureUrl: null,
    websiteUrl: null,
    researchAreas: ['Engineering', 'Science', 'Management', 'Technological Innovations'],
    speakers: [],
    committeeMembers: [
      {
        name: 'Dr. Mukund B. Wagh',
        role: 'Convener',
        department: 'Trinity Academy of Engineering, Pune',
      },
    ],
    galleryImages: [],
  },
  {
    id: 'arch-icgrthe-2023',
    slug: 'icgrthe-2023',
    name: 'ICGRTHE 2023',
    editionLabel: 'TAE Hosted Conference',
    isImcreteSeries: false,
    fullTitle: 'International Conference on Global Research Trends in Higher Education',
    year: 2023,
    date: '30ᵗʰ September 2023',
    description:
      'Focused on multidisciplinary academic research across arts, social sciences, humanities and higher education. Organized by Trinity Academy of Engineering, Pune (separate conference series).',
    institution: 'Trinity Academy of Engineering, Pune',
    mode: null,
    convener: 'Dr. Manoj K. Chaudhary',
    associations: [],
    isbn: null,
    publicationNotice: null,
    posterImage: null,
    brochureUrl: null,
    websiteUrl: null,
    researchAreas: ['Arts', 'Social Sciences', 'Humanities', 'Higher Education'],
    speakers: [],
    committeeMembers: [
      {
        name: 'Dr. Manoj K. Chaudhary',
        role: 'Convener',
        department: 'Trinity Academy of Engineering, Pune',
      },
    ],
    galleryImages: [],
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
    question: 'When will paper submission deadlines, tracks, and registration fees be announced?',
    answer:
      'The official conference theme, confirmed track list, submission portal, deadlines, and registration fee structure are currently under committee finalization and will be updated across the website as soon as released.',
  },
  {
    id: 'faq-5',
    question: 'Can international and outstation participants attend online?',
    answer:
      'Yes. ImCReTE 2027 will be conducted in Hybrid Mode, supporting both in-person attendance at the TAE campus in Pune and online presentation/participation.',
  },
];
