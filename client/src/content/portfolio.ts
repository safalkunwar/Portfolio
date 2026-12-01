export const profile = {
  name: 'Safal Kunwar',
  location: 'Nepal',
  headline: 'Full-Stack Web Developer & Software Developer',
  introduction:
    "Hi, I'm Safal. I build web apps from the front end to the back end, and work on software projects that solve everyday problems. I studied Information Technology and have a civil sub-engineering background. I'm also curious about AI, especially its use in medical diagnosis.",
  education: [
    {
      title: 'Information Technology',
      qualification: 'Bachelor of Information Technology (BIT)',
      status: 'Graduate',
    },
    {
      title: 'Civil Sub-Engineering',
      qualification: 'Sub-Engineering studies',
      status: 'Academic foundation',
    },
  ],
  experience: [
    {
      title: 'English & PTE teaching',
      context: 'Teaching',
      duration: 'About two years',
      description:
        'I taught English and helped students prepare for the PTE. Lessons focused on steady practice and feedback they could put to use.',
    },
    {
      title: 'Trustworthy AI in Medical Diagnosis',
      context: 'Research internship · Xten',
      duration: undefined,
      description:
        'At Xten, I looked at how AI can support medical diagnosis, where it can fall short, and what it takes for people to trust its results.',
    },
  ],
  research: {
    title: 'Will You Trust Your Life with AI?',
    type: 'Independent literature review',
    description:
      'I looked at what published research says about AI in medical diagnosis: where it can help, where it can fail, and why that matters to the people relying on it.',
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
    description: 'I placed in university 400 m and 800 m races.',
    events: ['400 m', '800 m'],
  },
  selectedProjects: [
    {
      name: 'SATHI',
      category: 'Local experiences · Social platform',
      description:
        'A platform that helps travelers find local companions for a walk, a tea stop, or a hike.',
      technologies: ['React', 'TypeScript', 'Firebase', 'Leaflet'],
      liveUrl: 'https://hamrosathi.vercel.app/',
      repositoryUrl: 'https://github.com/safalkunwar/Rent-a-friend',
      status: 'Live demo',
    },
    {
      name: 'PTE Practice Platform',
      category: 'Learning · AI-assisted assessment',
      description:
        'A place to practise PTE-style tasks and get AI-assisted scores and feedback.',
      technologies: ['TypeScript', 'React', 'Express', 'MySQL'],
      liveUrl: 'https://pte-alpha.vercel.app/',
      repositoryUrl: 'https://github.com/safalkunwar/PTE',
      status: 'Live demo',
    },
    {
      name: 'Lingua Class',
      category: 'Language learning · Classroom tools',
      description:
        'A language-learning app with lessons, flashcards, speaking practice, and classroom tools.',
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
        'A campus transport project exploring GPS updates, route tracking, and geofencing.',
      url: 'https://github.com/safalkunwar/V-TRACK',
      technologies: 'Campus mobility · GPS · Geofencing',
    },
    {
      name: 'AgriSense',
      description:
        'An agriculture dashboard concept with crop suggestions, weather, and market updates.',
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
      items: ['TypeScript', 'JavaScript'],
      note: 'Languages I use in my software projects.',
    },
    {
      category: 'Frontend development',
      items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      note: 'Tools I use to build the parts of an app people see and use.',
    },
    {
      category: 'Backend & data',
      items: ['Node.js', 'Express', 'Firebase', 'MySQL'],
      note: 'The server and data tools behind my projects.',
    },
    {
      category: 'AI & research',
      items: ['AI-assisted assessment', 'Trustworthy AI', 'Literature review'],
      note: 'Things I have explored through my PTE project and AI research.',
    },
    {
      category: 'Tools & platforms',
      items: ['Git', 'GitHub Actions', 'Vercel', 'Leaflet'],
      note: 'Tools I use to manage code, deploy apps, and build maps.',
    },
  ],
  links: {
    github: 'https://github.com/safalkunwar',
    linkedin: 'https://www.linkedin.com/in/safalkunwar/',
  },
};

// Keep incomplete personal details out of the public page until Safal confirms them.
export const contentToConfirm = [
  'Institution names and attendance/graduation dates for BIT and civil sub-engineering.',
  'Xten internship dates, title, and public-safe description of responsibilities.',
  'Research review PDF or publication URL, if one is ready to share.',
  'A public scan or verification link for the IDP IELTS Train the Trainer certificate, if available.',
  'The university, specific position, and event year for the 400 m and 800 m placements.',
  'A professional email and genuine portrait photo, if they should appear publicly.',
];
