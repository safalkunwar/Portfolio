export const profile = {
  name: 'Safal Kunwar',
  location: 'Pokhara, Nepal',
  repositoryCount: '36+',
  headline: 'Full-Stack Web Developer',
  introduction:
    'An Information Technology graduate and Civil Sub-Engineer who brings structural engineering rigor to full-stack software. I build cloud-backed applications, explore trustworthy AI in medical diagnostics, and have coached local and international students in English and PTE Academic for more than two years.',
  education: [
    {
      title: 'Bachelor of Information Technology (BIT)',
      qualification: 'Gandaki University, Nepal · CGPA 3.39',
      status: 'Completed 2026',
    },
    {
      title: 'Sub-Engineer (Civil)',
      qualification: 'Shree Nava Jagriti, Nepal · CGPA 3.32',
      status: 'Completed 2020',
    },
  ],
  experience: [
    {
      title: 'Trustworthy AI in Medical Diagnostics — Research Intern',
      context: 'Xten',
      duration: '3+ months',
      description:
        'Conducted a critical review of trustworthy AI in medical diagnostics, evaluating model reliability, clinical limitations, and responsible deployment frameworks. Authored research and technical documentation on safety and transparency in AI-assisted medical decisions.',
      documentUrl: '/research/trustworthy-ai-internship-report.pdf',
      documentLabel: 'Read the internship report',
      documentNote:
        'Public copy; student number and unfinished approval pages omitted.',
    },
    {
      title: 'PTE & English Language Instructor',
      context: 'Independent Educator · Local & international students',
      duration: '2+ years',
      description:
        'Delivered structured PTE Academic and English instruction through targeted diagnostics and exam-focused coaching. Helped students improve across speaking, writing, reading, and listening with individual practice plans and clear feedback.',
    },
    {
      title: 'Civil Engineering Sub-Engineer — OJT Trainee',
      context: 'Modi Rural Municipality',
      duration: '6 months · 2077/08/21–2078/03/25 BS',
      description:
        'Prepared technical AutoCAD building drawings and detailed construction cost estimates. Participated in site supervision and municipal engineering workflows to check construction against technical specifications.',
    },
  ],
  research: {
    title: 'Will You Trust Your Life with AI?',
    type: 'Independent narrative literature review',
    description:
      'An independent narrative literature review examining trust, reliability, failure modes, and responsible deployment of artificial intelligence in healthcare. This study was conducted separately from my Xten internship and coursework.',
    themes: ['Trust', 'Reliability', 'Responsible AI'],
    documentUrl: '/research/trustworthy-ai-research-manuscript.pdf',
    documentLabel: 'Read the working manuscript',
    documentNote: 'Working manuscript · not published.',
  },
  certifications: [
    {
      title: 'IDP IELTS Train the Trainer Workshop',
      issuer: 'IDP IELTS',
      date: 'May 2025',
      detail: undefined,
      verificationUrl: undefined,
      type: 'Workshop certificate',
      imageUrl: '/images/portfolio/idp-trainer-workshop.jpg',
      imageAlt: 'A participant with a trainer at the IDP IELTS Train the Trainer Workshop.',
    },
    {
      title: 'Qualified UK Knowledge Agent',
      issuer: 'British Council · UK Agent Quality Framework',
      date: 'Valid until 12 June 2028',
      detail: 'Completed UK study-destination assessments and the national code of ethical practice for education agents.',
      verificationUrl: undefined,
      type: 'Training credential',
      imageUrl: '/images/portfolio/uk-knowledge-counsellor.png',
      imageAlt: 'British Council and UK Agent Quality Framework badge for a UK knowledge trained counsellor.',
    },
    {
      title: 'Manus Advanced AI Certificate',
      issuer: 'Manus Academy',
      date: undefined,
      detail: 'Also completed the Manus Intermediate AI certificate and 5-day AI Agents Intensive, Kaggle data science modules, and ICEF Academy international education agent training.',
      verificationUrl:
        'https://academy.manus.im/certificate/manus-advanced-certificate-f7479f52-930e-4192-8798-7079f3a2604d',
      type: 'Verified AI certificate',
      imageUrl: undefined,
      imageAlt: undefined,
    },
    {
      title: 'Mastering the IELTS Assessment Criteria',
      issuer: 'Andrew Steele · IDP IELTS',
      date: '4 April 2025',
      detail: undefined,
      verificationUrl: undefined,
      type: 'Professional development',
      imageUrl: undefined,
      imageAlt: undefined,
    },
  ],
  highlights: [
    {
      title: 'Certificate presentation',
      label: 'Recognition',
      imageUrl: '/images/portfolio/certificate-presentation.jpg',
      imageAlt: 'A participant receiving a certificate at an event.',
    },
    {
      title: 'Unlocking Hackathons: Preparation, Participation & AI Insights',
      label: 'Speaker',
      imageUrl: '/images/portfolio/hackathon-talk.jpg',
      imageAlt: 'A speaker discussing hackathon preparation, participation, and AI insights.',
    },
  ],
  achievements: [
    {
      title: 'Province-Level Hackathon Finalist',
      detail: 'Pokhara Research Centre · 20 December 2025',
    },
    {
      title: 'Hult Prize 2024 Campus Event · Team Loading',
      detail: 'Gandaki University · Developed early-stage product prototypes and social-venture pitches for the global student entrepreneurship competition.',
    },
    {
      title: 'Green Technology-Based Entrepreneurship Support Programme',
      detail: 'Six months · University Grants Commission · June–November 2025',
    },
  ],
  athletics: {
    title: 'Running & athletics',
    description: 'I enjoy staying active, building endurance, and spending time outdoors.',
  },
  selectedProjects: [
    {
      name: 'SATHI',
      category: 'Local experiences · Social platform',
      description:
        'A Nepal-focused platform connecting travelers with local hosts and guides for curated community activities and exploration.',
      technologies: ['React', 'TypeScript', 'Firebase', 'Leaflet'],
      liveUrl: 'https://hamrosathi.vercel.app/',
      repositoryUrl: 'https://github.com/safalkunwar/Rent-a-friend',
      status: 'Live demo',
    },
    {
      name: 'PTE Practice Platform',
      category: 'Learning · AI-assisted assessment',
      description:
        'A web-based exam preparation platform covering all 23 official PTE Academic task types, with AI-assisted assessment and structured performance feedback.',
      technologies: ['TypeScript', 'React', 'Express', 'MySQL'],
      liveUrl: 'https://pte-alpha.vercel.app/',
      repositoryUrl: 'https://github.com/safalkunwar/PTE',
      status: 'Live demo',
    },
    {
      name: 'Lingua Class',
      category: 'Language learning · Classroom tools',
      description:
        'An interactive language-learning platform with level-based lessons and dedicated modules for speaking, reading, listening, and vocabulary.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      liveUrl: 'https://safalkunwar-lingua-class-five.vercel.app/',
      repositoryUrl: 'https://github.com/safalkunwar/lingua-class',
      status: 'Live demo',
    },
  ],
  additionalProjects: [
    {
      name: 'V-TRACK',
      description:
        'A location-aware tracking project using GPS, Google Maps API, and geofencing.',
      url: 'https://github.com/safalkunwar/V-TRACK',
      technologies: 'Campus mobility · GPS · Geofencing',
    },
    {
      name: 'AgriSense',
      description:
        'A technology-driven agricultural solution with crop guidance, weather, and market information.',
      url: 'https://github.com/safalkunwar/Agrisense',
      technologies: 'Agriculture · Weather · Market information',
    },
    {
      name: 'Office Management System',
      description:
        'An app for managing student applications, class enrollments, documents, and staff tasks.',
      url: 'https://github.com/safalkunwar/office',
      technologies: 'Student applications · Enrollment · Documents',
    },
  ],
  skills: [
    {
      category: 'Programming',
      items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'PHP', 'Kotlin'],
      note: 'Languages I use in my software projects.',
    },
    {
      category: 'Frontend development',
      items: ['React', 'Next.js', 'React Native', 'HTML5', 'CSS3', 'Tailwind CSS'],
      note: 'Tools I use to build the parts of an app people see and use.',
    },
    {
      category: 'Backend development',
      items: ['Node.js', 'Express.js', 'Django', 'Spring Boot'],
      note: 'Frameworks I use to build application logic and APIs.',
    },
    {
      category: 'Databases',
      items: ['MySQL', 'MongoDB', 'Firebase', 'SQL'],
      note: 'The server and data tools behind my projects.',
    },
    {
      category: 'Cloud & DevOps',
      items: ['AWS', 'AWS S3', 'Docker', 'GitHub Actions', 'Vercel'],
      note: 'Tools I use to deploy and maintain projects.',
    },
    {
      category: 'Tools & integrations',
      items: ['Git', 'GitHub', 'VS Code', 'Google Maps API', 'GPS / Geolocation', 'Leaflet'],
      note: 'Tools I use for version control, maps, and location features.',
    },
    {
      category: 'Civil sub-engineering',
      items: ['AutoCAD', 'Building estimation', 'Site supervision'],
      note: 'Practical experience from my municipal OJT.',
    },
    {
      category: 'Professional skills',
      items: ['PTE instruction', 'AI research', 'Technical writing', 'Communication', 'Entrepreneurship'],
      note: 'Skills I’ve built through teaching, research, and project work.',
    },
  ],
  links: {
    email: 'sawfallkunwar@gmail.com',
    github: 'https://github.com/safalkunwar',
    linkedin: 'https://www.linkedin.com/in/safal-kunwar95/',
  },
};

// Keep incomplete personal details out of the public page until Safal confirms them.
export const contentToConfirm = [
  'Research review PDF or publication URL, if one is ready to share.',
  'A public verification link for the IDP IELTS Train the Trainer certificate, if available.',
];
