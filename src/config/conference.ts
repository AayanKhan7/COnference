import type {
  AnnouncementItem,
  ArchiveEdition,
  CommitteeGroup,
  ConferenceConfig,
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
  shortName: 'TECHTONIC 2027',
  year: 2027,
  edition: 'Inaugural International Conference',
  fullTitle:
    'International Conference on Transformative Engineering and Cognitive Technologies for a New Intelligent Century',
  theme: null,
  stage: 'pre-launch',
  dates: {
    confirmed: false,
    displayText: 'Dates to be announced',
    startDateISO: null,
    endDateISO: null,
  },
  venue: {
    shortName: 'TAE Campus, Pune',
    institutionName: 'Trinity Academy of Engineering (TAE)',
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
    confirmed: false,
    displayText: 'Mode to be announced',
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
    conferenceEmailStatus: 'Dedicated conference secretariat email to be announced',
    socialLinks: {
      facebook: 'https://www.facebook.com/KJEITAE',
      instagram: 'https://www.instagram.com/trinityacademy_pune/',
      linkedin: 'https://www.linkedin.com/company/trinity-academy-of-engineering-pune',
      youtube: 'https://www.youtube.com/@digitaltae5746',
      twitter: 'https://www.twitter.com/TrinityPune?s=08',
    },
  },
  association: {
    enabled: true,
    label: 'In Association with',
    partnerName: 'IEEE Pune Section',
    partnerUrl: 'https://ieeepunesection.org/',
    studentBranchName: 'IEEE TAE Student Branch',
    conferenceRecordNumber: null,
  },
  submissionPortal: {
    available: false,
    label: 'Submit Research Paper',
    platformName: 'Microsoft CMT / Submission Portal (To be announced)',
    url: null,
    unavailableReason:
      'The online manuscript submission portal will be activated upon official release of the Call for Papers and conference dates.',
  },
  registrationPortal: {
    available: false,
    label: 'Register Now',
    platformName: 'Delegate & Author Registration (To be announced)',
    url: null,
    unavailableReason:
      'Author and participant registration will open following acceptance notifications and official fee confirmation.',
  },
  brochure: {
    available: false,
    url: null,
    unavailableReason:
      'The official TECHTONIC 2027 brochure PDF is under preparation and will be enabled for download once finalized.',
  },
};

export const announcements: AnnouncementItem[] = [
  {
    id: 'ann-1',
    category: 'Notice',
    title: 'TECHTONIC 2027 Official Portal Live',
    summary:
      'Preliminary conference portal hosted by Trinity Academy of Engineering, Pune. Official conference dates, portal links, and committee rosters will be announced shortly.',
    dateLabel: 'Current Update',
    link: '/call-for-papers',
    linkLabel: 'Call for Papers',
  },
  {
    id: 'ann-2',
    category: 'Call for Papers',
    title: 'Twelve Proposed Interdisciplinary Tracks Published',
    summary:
      'Authors can review proposed tracks across AI, Data Science, Cybersecurity, VLSI, Robotics, Mechanical, Civil, and Sustainable Energy Systems.',
    dateLabel: 'Tentative Scope',
    link: '/tracks',
    linkLabel: 'Explore Tracks',
  },
  {
    id: 'ann-3',
    category: 'Deadline',
    title: 'Submission & Important Dates Schedule',
    summary:
      'Manuscript submission opening, deadline, acceptance notification, and registration windows are currently under review.',
    dateLabel: 'To be announced',
    link: '/important-dates',
    linkLabel: 'Important Dates',
  },
  {
    id: 'ann-4',
    category: 'Registration',
    title: 'Author Guidelines & Publication Standards',
    summary:
      'Prospective contributors may inspect manuscript preparation rules, ethical standards, and publication eligibility policies.',
    dateLabel: 'Author Info',
    link: '/author-guidelines',
    linkLabel: 'Author Guidelines',
  },
];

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
      'Reinforcement Learning & Multi-Agent Systems',
      'Federated & Privacy-Preserving Learning',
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
      'Data Visualization & Decision Support Systems',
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
      'AI-Driven Cyber Threat Intelligence',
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
      'Augmented & Virtual Reality Applications',
    ],
  },
  {
    number: '05',
    id: 'track-05',
    title: 'Internet of Things and Embedded Systems',
    category: 'Electronics & Robotics',
    departmentTag: 'E&TC / Embedded',
    icon: 'cpu',
    shortDescription:
      'Low-power sensor networks, edge intelligence, VLSI accelerators, and real-time systems.',
    subtopics: [
      'Smart Sensor Networks & LPWAN Protocols',
      'Edge AI & TinyML Hardware Implementations',
      'VLSI Design, FPGA & ASIC Architectures',
      'Real-Time Operating Systems & Firmware Security',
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
      'Optical Fiber & Photonic Communications',
      'Satellite & Vehicular Communication Networks',
    ],
  },
  {
    number: '07',
    id: 'track-07',
    title: 'Robotics and Industrial Automation',
    category: 'Electronics & Robotics',
    departmentTag: 'Robotics / Mechanical',
    icon: 'bot',
    shortDescription:
      'Autonomous navigation, precision control, human-robot collaboration, and Industry 4.0.',
    subtopics: [
      'Autonomous Mobile Robots & SLAM',
      'Mechatronics & Intelligent Control Systems',
      'Human-Robot Interaction & Cobots',
      'Industrial Automation & PLC/SCADA Modernization',
      'Unmanned Aerial & Ground Vehicles',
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
      'Thermal Sciences & HVAC Optimization',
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
      'Geotechnical & Water Resource Engineering',
      'Structural Health Monitoring with IoT',
    ],
  },
  {
    number: '10',
    id: 'track-10',
    title: 'Sustainable Engineering and Energy Systems',
    category: 'Core & Sustainable Engineering',
    departmentTag: 'Energy & Environment',
    icon: 'leaf',
    shortDescription:
      'Renewable power integration, electric mobility, smart microgrids, and low-carbon tech.',
    subtopics: [
      'Solar, Wind & Hybrid Renewable Systems',
      'Electric Vehicles, Battery Management & Power Electronics',
      'Smart Grids & Energy Storage Optimization',
      'Circular Economy & Environmental Engineering',
      'Carbon Footprint Reduction & Green Computing',
    ],
  },
  {
    number: '11',
    id: 'track-11',
    title: 'Emerging Computing Technologies',
    category: 'Interdisciplinary',
    departmentTag: 'Emerging Tech',
    icon: 'atom',
    shortDescription:
      'Quantum algorithms, neuromorphic hardware, and high-performance distributed computing.',
    subtopics: [
      'Quantum Computing Algorithms & Cryptography',
      'High-Performance & GPU Cluster Computing',
      'Neuromorphic & Bio-Inspired Computing',
      'Web3, Distributed Ledgers & Decentralized Systems',
      'Software Engineering for Complex Systems',
    ],
  },
  {
    number: '12',
    id: 'track-12',
    title: 'Interdisciplinary Research and Innovation',
    category: 'Interdisciplinary',
    departmentTag: 'Applied Sciences',
    icon: 'layers',
    shortDescription:
      'Cross-domain engineering convergence addressing societal challenges in education and health.',
    subtopics: [
      'AgriTech & Precision Rural Engineering',
      'Assistive Technologies & Healthcare Engineering',
      'Educational Technology & Cognitive Learning Systems',
      'Technology Management & Engineering Entrepreneurship',
      'Ethics, Policy & Societal Impact of Intelligent Systems',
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
    milestone: 'Conference Commencement',
    dateDisplay: 'To be announced',
    status: 'tba',
    description: 'Inaugural ceremony, keynote lectures, and technical sessions at TAE, Pune.',
  },
];

export const keynoteSpeakers: SpeakerProfile[] = [];

export const organizingCommittees: CommitteeGroup[] = [
  {
    id: 'chief-patrons',
    title: 'Chief Patrons',
    subtitle: "Institutional leadership guiding KJ's Educational Institutes, Pune",
    layout: 'leadership',
    emptyMessage: 'Chief Patron details to be announced.',
    members: [
      {
        id: 'cp-1',
        name: 'Hon. Shri. Kalyan J. Jadhav',
        designation: 'Founder President',
        affiliation: "KJ's Educational Institutes (KJEI), Pune",
      },
    ],
  },
  {
    id: 'patrons',
    title: 'Patrons',
    subtitle: 'Executive governance and academic leadership of KJEI & TAE',
    layout: 'leadership',
    emptyMessage: 'Patron details to be announced.',
    members: [
      {
        id: 'pat-1',
        name: 'Mr. Vinod Jadhav',
        designation: 'Treasurer',
        affiliation: "KJ's Educational Institutes (KJEI), Pune",
      },
      {
        id: 'pat-2',
        name: 'Mrs. Harshada Jadhav',
        designation: 'Managing Director',
        affiliation: "KJ's Educational Institutes (KJEI), Pune",
      },
      {
        id: 'pat-3',
        name: 'Mrs. Vibhavari Jadhav Deshmukh',
        designation: 'Managing Director',
        affiliation: "KJ's Educational Institutes (KJEI), Pune",
      },
      {
        id: 'pat-4',
        name: 'Maj. Gen. Sameer Kalla',
        designation: 'Executive Director',
        affiliation: "KJ's Educational Institutes (KJEI), Pune",
      },
      {
        id: 'pat-5',
        name: 'Dr. Rupesh J. Patil',
        designation: 'Principal',
        affiliation: 'Trinity Academy of Engineering, Pune',
      },
    ],
  },
  {
    id: 'general-chairs',
    title: 'General Chairs',
    subtitle: 'Overall academic direction and conference stewardship',
    layout: 'list',
    members: [],
    emptyMessage: 'General Chairs will be listed upon official institutional appointment.',
  },
  {
    id: 'conveners',
    title: 'Conference Conveners',
    subtitle: 'Coordination of conference tracks, logistics, and institutional operations',
    layout: 'list',
    members: [],
    emptyMessage: 'Conference Conveners will be announced shortly.',
  },
  {
    id: 'organizing-committee',
    title: 'Organizing Committee',
    subtitle: 'Departmental coordinators and faculty organizing team at TAE, Pune',
    layout: 'list',
    members: [],
    emptyMessage: 'Organizing Committee roster is currently being constituted.',
  },
  {
    id: 'publication-committee',
    title: 'Publication Committee',
    subtitle: 'Editorial compliance, formatting verification, and proceedings coordination',
    layout: 'list',
    members: [],
    emptyMessage: 'Publication Committee appointments to be announced.',
  },
];

export const advisoryCommittees: CommitteeGroup[] = [
  {
    id: 'international-advisory',
    title: 'International Advisory Committee',
    subtitle: 'Global academicians, researchers, and industry experts guiding international outreach',
    layout: 'list',
    members: [],
    emptyMessage:
      'International Advisory Committee members will be published following official confirmations.',
  },
  {
    id: 'national-advisory',
    title: 'National Advisory Committee',
    subtitle: 'Senior faculty and academic leaders from premier Indian universities and institutes',
    layout: 'list',
    members: [],
    emptyMessage:
      'National Advisory Committee members will be published following official confirmations.',
  },
];

export const technicalProgramCommittees: CommitteeGroup[] = [
  {
    id: 'tpc-chairs',
    title: 'Technical Program Committee Chairs',
    subtitle: 'Oversight of peer-review rigor, track balance, and editorial decisions',
    layout: 'list',
    members: [],
    emptyMessage:
      'Technical Program Committee Chairs will be announced prior to Call for Papers opening.',
  },
  {
    id: 'tpc-reviewers',
    title: 'Track Chairs & Peer-Review Board',
    subtitle: 'Domain experts across all twelve engineering and cognitive technology tracks',
    layout: 'list',
    members: [],
    emptyMessage:
      'Track Chairs and Reviewer Board roster is currently under formation.',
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
    eligibility: 'Authors and delegates affiliated with institutions outside India',
    earlyBirdINR: '—',
    regularINR: '—',
    internationalUSD: 'To be announced',
  },
];

export const downloadResources: DownloadResource[] = [
  {
    id: 'dl-brochure',
    title: 'TECHTONIC 2027 Official Conference Brochure',
    description:
      'Complete overview of conference scope, tracks, leadership, important dates, and institutional profile.',
    fileType: 'PDF',
    available: false,
    url: null,
    statusNote: 'Available once official brochure is approved',
  },
  {
    id: 'dl-paper-template',
    title: 'Manuscript Preparation Template (DOCX / LaTeX)',
    description:
      'Standard two-column conference manuscript formatting template aligned with proceedings requirements.',
    fileType: 'DOCX / ZIP',
    available: false,
    url: null,
    statusNote: 'To be published upon proceedings partner confirmation',
  },
  {
    id: 'dl-ppt-template',
    title: 'Author Presentation Slide Template',
    description:
      'Official TECHTONIC 2027 widescreen (16:9) presentation deck template for technical presenters.',
    fileType: 'PPTX',
    available: false,
    url: null,
    statusNote: 'Will be released ahead of technical sessions',
  },
  {
    id: 'dl-copyright',
    title: 'Author Copyright & Publication Consent Form',
    description:
      'Mandatory publication agreement required during camera-ready manuscript submission for accepted papers.',
    fileType: 'PDF',
    available: false,
    url: null,
    statusNote: 'Pending final proceedings partner confirmation',
  },
];

export const scheduleFramework: ScheduleDay[] = [
  {
    id: 'day-1',
    dayLabel: 'Day 01',
    dateLabel: 'Date to be announced',
    tentative: true,
    slots: [
      {
        id: 'd1-s1',
        timeRange: '09:00 – 09:45',
        title: 'Registration Desk & Delegate Check-In',
        type: 'Break',
        venue: 'Main Auditorium Foyer, TAE',
      },
      {
        id: 'd1-s2',
        timeRange: '09:45 – 10:45',
        title: 'Inaugural Ceremony & Welcome Address',
        type: 'Ceremony',
        venue: 'Central Auditorium, TAE',
        speakerOrChair: 'Patrons & General Chairs (TBA)',
      },
      {
        id: 'd1-s3',
        timeRange: '10:45 – 11:45',
        title: 'Opening Keynote Address (Speaker To Be Announced)',
        type: 'Keynote',
        venue: 'Central Auditorium, TAE',
      },
      {
        id: 'd1-s4',
        timeRange: '12:00 – 13:30',
        title: 'Technical Paper Sessions — Computing, AI & Data Science Tracks',
        type: 'Technical Session',
        trackId: 'track-01',
        venue: 'Academic Seminar Halls (TBA)',
      },
      {
        id: 'd1-s5',
        timeRange: '13:30 – 14:30',
        title: 'Networking Lunch Break',
        type: 'Break',
        venue: 'Campus Dining Hall',
      },
      {
        id: 'd1-s6',
        timeRange: '14:30 – 16:30',
        title: 'Technical Paper Sessions & Invited Workshop — Electronics & Embedded Systems',
        type: 'Workshop',
        trackId: 'track-05',
        venue: 'Departmental Labs & Seminar Rooms (TBA)',
      },
    ],
  },
  {
    id: 'day-2',
    dayLabel: 'Day 02',
    dateLabel: 'Date to be announced',
    tentative: true,
    slots: [
      {
        id: 'd2-s1',
        timeRange: '09:30 – 10:30',
        title: 'Plenary Keynote Lecture (Speaker To Be Announced)',
        type: 'Keynote',
        venue: 'Central Auditorium, TAE',
      },
      {
        id: 'd2-s2',
        timeRange: '10:45 – 13:00',
        title: 'Technical Paper Sessions — Robotics, Core & Sustainable Engineering Tracks',
        type: 'Technical Session',
        trackId: 'track-09',
        venue: 'Academic Seminar Halls (TBA)',
      },
      {
        id: 'd2-s3',
        timeRange: '13:00 – 14:00',
        title: 'Lunch Break',
        type: 'Break',
        venue: 'Campus Dining Hall',
      },
      {
        id: 'd2-s4',
        timeRange: '14:00 – 15:15',
        title: 'Academic–Industry Panel Discussion',
        type: 'Panel',
        venue: 'Central Auditorium, TAE',
      },
      {
        id: 'd2-s5',
        timeRange: '15:30 – 16:45',
        title: 'Valedictory Function, Best Paper Recognition & Closing Ceremony',
        type: 'Ceremony',
        venue: 'Central Auditorium, TAE',
      },
    ],
  },
];

export const previousEditions: ArchiveEdition[] = [];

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
    question: 'When will the official conference dates and paper submission portal open?',
    answer:
      'The Organizing Committee is finalizing the official conference calendar and manuscript portal (such as Microsoft CMT). Dates and submission links will be published on the Important Dates and Paper Submission pages once formally approved.',
  },
  {
    id: 'faq-2',
    question: 'Who is eligible to submit a research paper to TECHTONIC 2027?',
    answer:
      'Academicians, faculty members, Ph.D. research scholars, postgraduate/undergraduate students, and industry practitioners worldwide may submit original, unpublished research aligned with the proposed conference tracks.',
  },
  {
    id: 'faq-3',
    question: 'Where can I download the manuscript template and conference brochure?',
    answer:
      'Official manuscript templates (DOCX/LaTeX), presentation decks, and the conference brochure will be hosted on the Downloads & Resources page as soon as proceedings partner specifications are confirmed.',
  },
  {
    id: 'faq-4',
    question: 'What are the publication and indexing arrangements for accepted papers?',
    answer:
      'All accepted and presented manuscripts will be considered for proceedings inclusion subject to peer-review quality standards. Official publisher and indexing confirmations will be announced exclusively upon formal agreement.',
  },
  {
    id: 'faq-5',
    question: 'What mode will TECHTONIC 2027 be conducted in?',
    answer:
      'The participation mode (in-person at Trinity Academy of Engineering, Pune or hybrid) is currently under finalization and will be updated across the homepage and Venue page.',
  },
];
