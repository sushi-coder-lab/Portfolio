export const seedProjects = [
  {
    title: 'E-commerce Application',
    slug: 'ecommerce-application',
    shortDescription:
      'A full-stack e-commerce application built with HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.',
    description:
      'A full-stack e-commerce web application combining a structured frontend storefront with a Node.js and Express.js backend connected to MongoDB for managing application data.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Responsive storefront interface built with HTML, CSS, and JavaScript',
      'Backend REST API powered by Node.js and Express.js',
      'MongoDB database integration for structured data persistence',
      'End-to-end client and server request handling',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    image: '/images/projects/ecommerce.svg',
    category: 'Full-Stack Web App',
    featured: true,
    displayOrder: 1,
    isPlaceholderLinks: true,
  },
  {
    title: 'MindOrbit',
    slug: 'mindorbit',
    shortDescription:
      'An AI-powered career and learning companion designed to help students navigate career decisions and learning opportunities.',
    description:
      'MindOrbit is an AI-powered career and learning companion built to support students as they explore career paths, organize learning goals, and evaluate educational opportunities.',
    technologies: ['JavaScript', 'AI Integration', 'HTML5', 'CSS3'],
    features: [
      'AI-assisted guidance tailored for student career exploration',
      'Structured interface for discovering learning opportunities',
      'Interactive frontend built with modern JavaScript',
      'Focused on clarity and usability for students',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    image: '/images/projects/mindorbit.svg',
    category: 'AI & EdTech',
    featured: true,
    displayOrder: 2,
    isPlaceholderLinks: true,
  },
  {
    title: 'Quiz Master',
    slug: 'quiz-master',
    shortDescription:
      'An interactive quiz application featuring aptitude and reasoning questions, score tracking, and local storage.',
    description:
      'Quiz Master is a browser-based interactive quiz application focused on aptitude and reasoning practice, featuring immediate score tracking and persistent results via local storage.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Local Storage'],
    features: [
      'Aptitude and logical reasoning question workflows',
      'Real-time score calculation and progress feedback',
      'Score persistence using browser local storage',
      'Clean, responsive layout for desktop and mobile practice',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    image: '/images/projects/quiz-master.svg',
    category: 'Frontend Application',
    featured: true,
    displayOrder: 3,
    isPlaceholderLinks: true,
  },
  {
    title: 'Gemini AI Application',
    slug: 'gemini-ai-application',
    shortDescription:
      'An AI-powered application that allows users to interact with AI through a custom interface.',
    description:
      'A full-stack AI interface built with JavaScript, Node.js, and Express.js that connects to the Gemini API, giving users a clean custom UI for sending prompts and viewing responses.',
    technologies: ['JavaScript', 'Node.js', 'Express.js', 'Gemini API'],
    features: [
      'Custom conversational prompt interface',
      'Express.js server layer handling Gemini API requests securely',
      'Structured request/response flow with clean error states',
      'Responsive UI designed for readable AI outputs',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    image: '/images/projects/gemini-ai.svg',
    category: 'AI Integration',
    featured: true,
    displayOrder: 4,
    isPlaceholderLinks: true,
  },
];

export const seedSkills = [
  {
    category: 'Frontend',
    description: 'Core technologies used to craft responsive, accessible user interfaces.',
    displayOrder: 1,
    items: [
      {
        name: 'HTML5',
        context: 'Semantic markup and accessible document structure',
        focusLevel: 'Primary Focus',
      },
      {
        name: 'CSS3',
        context: 'Responsive layouts, Flexbox, Grid, and modern styling',
        focusLevel: 'Primary Focus',
      },
      {
        name: 'JavaScript',
        context: 'ES6+, DOM manipulation, async APIs, and application logic',
        focusLevel: 'Primary Focus',
      },
      {
        name: 'React.js',
        context: 'Component-driven interfaces, hooks, and client routing',
        focusLevel: 'Primary Focus',
      },
    ],
  },
  {
    category: 'Backend',
    description: 'Server-side frameworks and runtimes for building REST APIs.',
    displayOrder: 2,
    items: [
      {
        name: 'Node.js',
        context: 'Server-side JavaScript runtime for web services',
        focusLevel: 'Hands-on Practice',
      },
      {
        name: 'Express.js',
        context: 'RESTful routing, middleware, and MVC API structure',
        focusLevel: 'Hands-on Practice',
      },
      {
        name: 'Python',
        context: 'Scripting, problem solving, and backend fundamentals',
        focusLevel: 'Working Knowledge',
      },
      {
        name: 'FastAPI',
        context: 'Building structured Python API endpoints',
        focusLevel: 'Working Knowledge',
      },
    ],
  },
  {
    category: 'Database',
    description: 'Data modeling and persistence across NoSQL and relational databases.',
    displayOrder: 3,
    items: [
      {
        name: 'MongoDB',
        context: 'Document schemas and Mongoose ODM integration',
        focusLevel: 'Hands-on Practice',
      },
      {
        name: 'PostgreSQL',
        context: 'Relational database modeling and structured queries',
        focusLevel: 'Working Knowledge',
      },
      {
        name: 'SQL',
        context: 'Writing queries, joins, and schema fundamentals',
        focusLevel: 'Working Knowledge',
      },
    ],
  },
  {
    category: 'Tools',
    description: 'Everyday engineering workflow, version control, and API tooling.',
    displayOrder: 4,
    items: [
      {
        name: 'Git',
        context: 'Branching, commits, and collaborative version control',
        focusLevel: 'Hands-on Practice',
      },
      {
        name: 'GitHub',
        context: 'Repository hosting, pull requests, and project tracking',
        focusLevel: 'Hands-on Practice',
      },
      {
        name: 'VS Code',
        context: 'Primary code editor, debugging, and extensions workflow',
        focusLevel: 'Primary Focus',
      },
      {
        name: 'REST APIs',
        context: 'Designing, consuming, and testing HTTP JSON endpoints',
        focusLevel: 'Hands-on Practice',
      },
    ],
  },
];

export const seedExperience = [
  {
    role: 'DISCO – Discipline Coordinator',
    organization: 'NavGurukul Campus Community',
    duration: 'Current',
    type: 'Leadership',
    current: true,
    summary:
      'Coordinating campus discipline and community operations while supporting a large cohort of peers.',
    responsibilities: [
      'Currently contributing to student discipline and campus activities.',
      'Supporting coordination for 150+ students across daily campus routines.',
      'Developing strong communication, teamwork, and leadership skills in a peer-led environment.',
    ],
    displayOrder: 1,
  },
  {
    role: 'Peer Mentoring',
    organization: 'NavGurukul Learning Community',
    duration: 'Ongoing',
    type: 'Mentorship',
    current: true,
    summary:
      'Supporting fellow learners in building foundational coding confidence and debugging skills.',
    responsibilities: [
      'Helped junior students understand core programming concepts and syntax.',
      'Guided peers through problem-solving approaches and debugging exercises.',
      'Encouraged collaborative learning and consistent practice habits.',
    ],
    displayOrder: 2,
  },
  {
    role: 'Workout Facilitator',
    organization: 'NavGurukul Campus Wellness',
    duration: '~6 Months',
    type: 'Facilitation',
    current: false,
    summary:
      'Led regular physical fitness and group workout routines for campus peers.',
    responsibilities: [
      'Facilitated structured workout activities for approximately six months.',
      'Maintained consistency, participation, and encouraging group energy.',
    ],
    displayOrder: 3,
  },
  {
    role: 'Health Facilitator',
    organization: 'NavGurukul Campus Wellness',
    duration: '~1 Month',
    type: 'Facilitation',
    current: false,
    summary:
      'Assisted with student health coordination and everyday campus wellbeing support.',
    responsibilities: [
      'Worked in a health facilitation role for approximately one month.',
      'Supported peers with basic wellness coordination and timely follow-ups.',
    ],
    displayOrder: 4,
  },
];
