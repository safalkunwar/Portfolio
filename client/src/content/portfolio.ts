export const profile = {
  name: 'Safal Kunwar',
  location: 'Nepal',
  headline: 'Building practical technology. Exploring intelligent solutions.',
  introduction:
    "I'm an Information Technology graduate with a background in Civil Engineering, interested in building useful software products, exploring artificial intelligence, and solving practical problems through technology and research.",
  education: [
    {
      title: 'Information Technology',
      qualification: 'Bachelor of Information Technology (BIT)',
      status: 'Graduate',
    },
    {
      title: 'Civil Engineering',
      qualification: 'Civil Engineering / Sub-Engineering background',
      status: 'Academic foundation',
    },
  ],
  experience: [
    {
      title: 'PTE & English language teaching',
      context: 'Teaching experience',
      duration: 'Approximately two years',
      description:
        'English language instruction and PTE preparation, with an emphasis on practice, clear feedback, and student communication.',
    },
    {
      title: 'Trustworthy AI in Medical Diagnostics',
      context: 'Xten internship / research',
      duration: undefined,
      description:
        'Research and analytical work focused on evaluating the reliability and limitations of AI in medical diagnostics.',
    },
  ],
  research: {
    title: 'Will You Trust Your Life with AI?',
    type: 'Independent narrative literature review',
    description:
      'A critical exploration of trust in AI-assisted medical diagnosis, including reliability, limitations, and the evidence people need before relying on an AI system.',
    themes: ['Trust', 'Reliability', 'Limitations'],
  },
  certifications: [
    {
      title: 'IDP IELTS Train the Trainer Workshop',
      issuer: 'IDP IELTS',
      date: undefined,
      verificationUrl: undefined,
      type: 'Workshop certificate',
      imageUrl: '/images/portfolio/idp-trainer-workshop.jpg',
      imageAlt: 'Safal at the IDP IELTS Train the Trainer Workshop with his certificate.',
    },
    {
      title: 'UK Knowledge Trained Counsellor',
      issuer: 'British Council · UK Agent Quality Framework',
      date: undefined,
      verificationUrl: undefined,
      type: 'Training credential',
      imageUrl: '/images/portfolio/uk-knowledge-counsellor.png',
      imageAlt: 'British Council and UK Agent Quality Framework badge for a UK knowledge trained counsellor.',
    },
    {
      title: 'Manus Advanced Certificate',
      issuer: 'Manus Academy',
      date: 'May 3, 2026',
      verificationUrl:
        'https://academy.manus.im/certificate/manus-advanced-certificate-f7479f52-930e-4192-8798-7079f3a2604d',
      type: 'Verified certificate',
      imageUrl: undefined,
      imageAlt: undefined,
    },
  ],
  highlights: [
    {
      title: 'Certificate presentation',
      label: 'Recognition',
      imageUrl: '/images/portfolio/certificate-presentation.jpg',
      imageAlt: 'Safal receiving a certificate at an event.',
    },
    {
      title: 'Unlocking Hackathons: Preparation, Participation & AI Insights',
      label: 'Speaker',
      imageUrl: '/images/portfolio/hackathon-talk.jpg',
      imageAlt: 'Safal speaking at an event about hackathon preparation, participation, and AI insights.',
    },
  ],
  athletics: {
    title: 'University athletics',
    description: 'Position holder in university-level 400 m and 800 m races.',
    events: ['400 m', '800 m'],
  },
  selectedProjects: [
    {
      name: 'SATHI',
      category: 'Local experiences · Social platform',
      description:
        'A Nepal-focused platform connecting travelers with local companions for cultural outings, tea spots, and hikes.',
      technologies: ['React', 'TypeScript', 'Firebase', 'Leaflet'],
      liveUrl: 'https://hamrosathi.vercel.app/',
      repositoryUrl: 'https://github.com/safalkunwar/Rent-a-friend',
      status: 'Live demo',
    },
    {
      name: 'PTE Practice Platform',
      category: 'Learning · AI-assisted assessment',
      description:
        'A practice platform for PTE-style tasks, with AI-assisted scoring, feedback, and skill diagnostics described in the project repository.',
      technologies: ['TypeScript', 'React', 'Express', 'MySQL'],
      liveUrl: 'https://pte-alpha.vercel.app/',
      repositoryUrl: 'https://github.com/safalkunwar/PTE',
      status: 'Live demo',
    },
    {
      name: 'Lingua Class',
      category: 'Language learning · Classroom tools',
      description:
        'An interactive language-learning app with lessons, flashcards, speech exercises, and classroom features.',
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
        'A campus vehicle-tracking project exploring GPS location updates, route visibility, and geofencing.',
      url: 'https://github.com/safalkunwar/V-TRACK',
      technologies: 'Campus mobility · GPS · Geofencing',
    },
    {
      name: 'AgriSense',
      description:
        'An agriculture dashboard concept covering crop recommendations, weather, and market information.',
      url: 'https://github.com/safalkunwar/Agrisense',
      technologies: 'Agriculture · Weather · Market information',
    },
    {
      name: 'Office Management System',
      description:
        'An internal operations app for student applications, class enrollments, documents, and staff activity.',
      url: 'https://github.com/safalkunwar/office',
      technologies: 'Student applications · Enrollment · Documents',
    },
  ],
  skills: [
    {
      category: 'Programming',
      items: ['TypeScript', 'JavaScript'],
      note: 'Languages used across the selected software projects.',
    },
    {
      category: 'Frontend development',
      items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      note: 'Libraries and frameworks found in the project repositories.',
    },
    {
      category: 'Backend & data',
      items: ['Node.js', 'Express', 'Firebase', 'MySQL'],
      note: 'Application and data technologies used across project work.',
    },
    {
      category: 'AI & research',
      items: ['AI-assisted assessment', 'Trustworthy AI', 'Literature review'],
      note: 'Topics connected to the PTE project and independent review.',
    },
    {
      category: 'Tools & platforms',
      items: ['Git', 'GitHub Actions', 'Vercel', 'Leaflet'],
      note: 'Source control, deployment, and mapping tools in the repositories.',
    },
  ],
  links: {
    github: 'https://github.com/safalkunwar',
    linkedin: 'https://www.linkedin.com/in/safalkunwar/',
  },
};

// Keep incomplete personal details out of the public page until Safal confirms them.
export const contentToConfirm = [
  'Institution names and attendance/graduation dates for BIT and Civil Engineering.',
  'Xten internship dates, title, and public-safe description of responsibilities.',
  'Research review PDF or publication URL, if one is ready to share.',
  'A public scan or verification link for the IDP IELTS Train the Trainer certificate, if available.',
  'The university, specific position, and event year for the 400 m and 800 m placements.',
  'A professional email and genuine portrait photo, if they should appear publicly.',
];
