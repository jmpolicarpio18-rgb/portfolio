export const profile = {
  name: 'Jon Renzo Policarpio',
  role: 'Website Developer & IT Supervisor',
  location: 'Cainta, Rizal, Philippines',
  heroHeadline: 'I build websites and workflow tools that make business operations easier to run.',
  heroParagraphs: [
    'I’m Jon Renzo Policarpio, a hands-on Website Developer and IT Supervisor with 5+ years across web development, QA, support, implementation, and internal systems.',
    'I focus on practical digital solutions: business websites, verification tools, helpdesk workflows, and supportable systems that reduce manual work and improve day-to-day operations.',
  ],
  currentRole: 'Website Developer & IT Supervisor',
  currentCompany: 'AFC SME Finance',
  currentFocus: 'Websites, internal tools, QA, implementation support, and support coordination.',
  phoneLabel: '+63 949 180 1719',
  phoneHref: 'tel:+639491801719',
  emailLabel: 'jmpolicarpio18@gmail.com',
  emailHref: 'mailto:jmpolicarpio18@gmail.com',
  secondaryPhoneLabel: '+63 963 369 0991',
  secondaryPhoneHref: 'tel:+639633690991',
  availability:
    'Open to roles where I can contribute as a Website Developer & IT Supervisor or Business Systems Support professional.',
  availabilityNote: 'Available for full-time roles, contract work, and project-based collaborations.',
  /** Place your PDF at frontend/public/resume.pdf for direct download */
  resumePdfUrl: '/resume.pdf',
}

export const credibilityPills = [
  'Website Development',
  'Internal Tools',
  'QA & Implementation',
  'Support Coordination',
  'Workflow Improvement',
]

export const operatingFocus = [
  {
    title: 'Web Development',
    description: 'Responsive websites, landing pages, service pages, and maintainable front-end interfaces.',
  },
  {
    title: 'Internal Tools',
    description: 'Business tools, verification workflows, support forms, dashboards, and utility pages.',
  },
  {
    title: 'Workflow Improvement',
    description: 'Turning repeated manual steps into clearer tools, checklists, flows, or simple automation.',
  },
  {
    title: 'QA & Implementation',
    description: 'Testing releases, validating workflows, fixing issues, and supporting post-launch adoption.',
  },
  {
    title: 'Documentation',
    description: 'User guides, process notes, troubleshooting references, and handoff-ready documentation.',
  },
  {
    title: 'Support Coordination',
    description: 'Helping clarify issues, prioritize requests, support users, and improve handoffs.',
  },
]

export const projectHighlights = [
  'Builds responsive websites, landing pages, and internal web tools.',
  'Supports internal systems, QA, documentation, and user workflows.',
  'Combines hands-on delivery with growing IT supervision.',
]

export const toolCategories = [
  {
    title: 'Website Development',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue', 'Tailwind CSS', 'Bootstrap', 'Responsive design', 'GitHub Pages', 'Vercel'],
  },
  {
    title: 'Workflow & Business Tools',
    items: ['Power Apps', 'Power Automate', 'Microsoft 365', 'Microsoft Lists', 'Excel', 'Google Sheets'],
  },
  {
    title: 'QA & Delivery',
    items: ['Manual testing', 'Regression testing', 'Test cases', 'Deployment checks', 'Bug tracking', 'User validation'],
  },
  {
    title: 'Support & Productivity',
    items: ['Documentation', 'Issue triage', 'User support', 'GitHub', 'Cursor', 'ChatGPT', 'Asana', 'Slack', 'Figma', 'Canva'],
  },
]

export const featuredProjects = [
  {
    category: 'Business Website',
    title: 'AFC SME Website',
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive web design', 'Hosting/deployment support'],
    href: 'https://afcsme.com.ph',
    linkLabel: 'Visit Website',
    note: '',
    caseStudy: {
      summary:
        'A responsive company website built to improve AFC SME Finance’s online presence and service communication.',
      whatBuilt:
        'Structured pages, responsive layout, service content presentation, front-end implementation, and post-launch updates.',
      myRole: 'Website developer, implementer, QA tester, maintainer.',
      outcome: 'Improved online credibility and gave the business a clearer digital channel for clients and stakeholders.',
    },
  },
  {
    category: 'Verification Tool',
    title: 'AFC SME Image Verification',
    stack: ['HTML', 'CSS', 'JavaScript', 'Camera/upload handling', 'Responsive UI'],
    href: 'https://afc-dev-src.github.io/Afcsme-Image-verification/',
    linkLabel: 'View Live Tool',
    note: '',
    caseStudy: {
      summary: 'A verification tool designed to make image checking more consistent, trackable, and easier for users.',
      whatBuilt:
        'Capture/upload flow, validation steps, responsive UI, and workflow support for verification handling.',
      myRole: 'Developer, QA tester, deployment support, documentation, user support.',
      outcome: 'Improved verification consistency and reduced manual follow-up.',
    },
  },
  {
    category: 'Internal Workflow',
    title: 'Power Apps Helpdesk',
    stack: ['Power Apps', 'Power Automate', 'Microsoft 365', 'Microsoft Lists'],
    note: 'Private Internal Project',
    caseStudy: {
      summary: 'A helpdesk-style workflow for tracking support requests, ownership, status, and follow-up.',
      whatBuilt: 'Request logging flow, assignment/status tracking, support categories, and follow-up process.',
      myRole: 'Workflow builder, tester, support process improver.',
      outcome: 'Created a foundation for cleaner support handling and better request visibility.',
    },
  },
  {
    category: 'Utility Tool',
    title: 'Converto',
    stack: ['PDF tools', 'File conversion', 'Desktop workflow'],
    note: 'Private Utility Preview',
    caseStudy: {
      summary: 'A utility concept for simplifying repeated PDF, image, and document conversion tasks.',
      whatBuilt:
        'Conversion workflow for PDF-to-image, PDF merge, image-to-PDF, Office-to-PDF, and PDF password handling.',
      myRole: 'Developer, workflow designer, tester, maintainer.',
      outcome: 'Reduced manual handling and made recurring file conversion tasks easier to execute.',
    },
    terminalPreview: [
      'AFC SME TOOL',
      'CONVERTO',
      '',
      'Choose an action:',
      '1) Convert PDF(s) to JPG(s)',
      '2) Merge PDF(s) into one PDF',
      '3) Merge image file(s) into one PDF',
      '4) Convert Word / Excel / PowerPoint file(s) to PDF',
      '5) Add password to PDF file(s)',
    ],
  },
  {
    category: 'Web Utility',
    title: 'Signature Redirect',
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    href: 'https://afc-dev-src.github.io/signature.redirect/',
    linkLabel: 'Open Project',
    note: '',
    caseStudy: {
      summary: 'A lightweight redirect utility that helps users access signature-related resources faster.',
      whatBuilt: 'Simple redirect page, routing logic, and user-friendly access flow.',
      myRole: 'Developer, tester, and implementation support.',
      outcome: 'Improved usability for a small but recurring workflow.',
    },
  },
  {
    category: 'Internal Systems',
    title: 'Private Workflow Improvements',
    stack: ['Power Apps', 'Power Automate', 'Microsoft 365', 'Documentation', 'Deployment support'],
    note: 'Private Internal Work',
    caseStudy: {
      summary:
        'Internal workflow and deployment support work created to reduce repeated manual handling and improve consistency.',
      whatBuilt: 'Workflow helpers, deployment support notes, environment support, and process documentation.',
      myRole: 'Workflow tool builder, deployment support, documentation owner.',
      outcome: 'Improved repeatability, maintainability, and handoff readiness.',
    },
  },
]

export const itExperience = [
  {
    role: 'Website Developer & IT Supervisor',
    company: 'AFC SME Finance',
    location: 'Philippines',
    period: 'December 1, 2025 - Present',
    scope:
      'Hands-on role covering business websites, internal tools, QA, implementation support, documentation, and IT support coordination for finance operations.',
    keyContributions: [
      'Built and maintained business websites, internal tools, verification workflows, reporting support, and support-related systems.',
      'Translated business and user needs into practical web, system, and workflow improvements.',
      'Supported QA, deployment checks, issue fixing, post-release updates, and user assistance.',
      'Created documentation and support references for repeatable handling.',
      'Continued building supervisory skills through prioritization, handoffs, reporting, and service improvement.',
    ],
  },
  {
    role: 'QA Manual Tester',
    company: 'WeServ Systems International / Fujitsu',
    location: 'Taguig, Philippines',
    period: 'Previous role',
    summary: 'Delivered manual QA across test planning, execution, documentation, and release support.',
    highlights: [
      'Executed functional, regression, and integration testing.',
      'Prepared test cases, defect reports, and release-ready QA notes.',
    ],
  },
  {
    role: 'Image Analyst',
    company: 'CamFind Phils. Inc.',
    location: 'Rizal, Philippines',
    period: 'Previous role',
    summary:
      'Analyzed and described images accurately for an application designed to help visually impaired users.',
  },
]

export const hardwareSupportExperience = {
  role: 'IT Hardware Support / Technical Support',
  company: 'Startek Philippines / ASUS',
  location: 'Philippines',
  period: 'Previous role',
  summary:
    'Provided phone and email support for hardware-related concerns, including routers, motherboards, and warranty workflows.',
  highlights: [
    'Guided users through troubleshooting for networking and hardware concerns.',
    'Handled return and warranty processes with clear customer communication.',
  ],
}

export const education = {
  school: 'STI College Ortigas - Cainta',
  degree: 'BS in Computer Engineering',
  details: ['Coursework in programming, networking, and database fundamentals.'],
}

export const trainings = [
  {
    title: 'Oracle AI Fundamentals',
    description: 'Training focused on AI basics, concepts, and practical business use cases.',
  },
  {
    title: 'Testing and QA Training',
    description: 'Manual testing, regression testing, test case design, and Selenium-related exposure.',
  },
  {
    title: 'Programming and Database Training',
    description: 'Java, Python, C#, MySQL, and foundational development skills used in school and project work.',
  },
]

export const contactItems = [
  {
    label: 'Email',
    value: profile.emailLabel,
    href: profile.emailHref,
  },
  {
    label: 'Phone',
    value: profile.phoneLabel,
    href: profile.phoneHref,
  },
  {
    label: 'Phone 2',
    value: profile.secondaryPhoneLabel,
    href: profile.secondaryPhoneHref,
  },
  {
    label: 'Location',
    value: profile.location,
  },
  {
    label: 'Availability',
    value: profile.availabilityNote,
  },
]
