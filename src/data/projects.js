export const PROJECT_FILTERS = [
  'All Projects',
  'Full-Stack Development',
  'Python Projects',
  'AI & Machine Learning',
  'Data Analytics',
  'Web Development',
];

/**
 * Projects curated from verified local workspace code and public GitHub repositories.
 * Note: Projects without a public deployment or public source files are labeled honestly.
 */
export const PROJECTS = [
  {
    id: 'course-compass-lms',
    title: 'Learning Management System (Course Compass)',
    shortLabel: 'Full-Stack Multi-Portal LMS',
    status: 'Collaborative',
    categories: ['Full-Stack Development', 'Web Development'],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    description:
      'A full-stack Learning Management System with dedicated student, instructor, and admin portals backed by a Node.js/Express REST API and PostgreSQL with Prisma ORM.',
    features: [
      'Student portal with course discovery, learning paths, video player, and progress tracking',
      'Instructor portal for course authoring and lesson management',
      'Admin console with platform KPIs, user/course/teacher management, and analytics',
      'Express 5 backend with Prisma ORM, PostgreSQL, JWT role-based access, and OpenAPI docs',
    ],
    githubUrl: 'https://github.com/chandananimishakavi-prog/LMS-system',
    collaborativeRepoUrl: 'https://github.com/rajat-wyrm/LMS-system',
    liveUrl: null,
    repoNote:
      'Personal repository copy alongside collaborative team repository (rajat-wyrm/LMS-system). Edit features in src/data/projects.js to highlight your specific module contributions.',
    visualTheme: 'from-blue-600/30 via-indigo-600/20 to-cyan-500/20',
    visualTag: 'REACT · EXPRESS · PRISMA',
    highlights: ['3 Portals', 'PostgreSQL + Prisma', 'JWT RBAC'],
  },
  {
    id: 'powerbi-sales-dashboard',
    title: 'Data Analytics Dashboard',
    shortLabel: 'Business Intelligence · Power BI',
    status: 'Completed',
    categories: ['Data Analytics'],
    technologies: ['Power BI', 'Data Analytics', 'Data Visualization'],
    description:
      'An interactive Power BI analytics dashboard designed to surface revenue metrics, product performance, and regional sales patterns for business decision-making.',
    features: [
      'Executive KPI cards summarizing core business metrics',
      'Revenue analysis across time and categories',
      'Top 10 product performance breakdown',
      'Country-wise sales visualization with interactive slicers and filters',
    ],
    githubUrl: 'https://github.com/chandananimishakavi-prog/FUTURE_DS_Task01',
    liveUrl: null,
    repoNote: 'Repository initialized at FUTURE_DS_Task01 (Future Interns task).',
    visualTheme: 'from-emerald-600/25 via-cyan-600/20 to-blue-600/25',
    visualTag: 'POWER BI · KPI ANALYTICS',
    highlights: ['KPI Cards', 'Top 10 Products', 'Interactive Slicers'],
  },
  {
    id: 'career-connect',
    title: 'CareerConnect — Job Portal & Mock Test Platform',
    shortLabel: 'PHP & MySQL Web Platform',
    status: 'Completed',
    categories: ['Full-Stack Development', 'Web Development'],
    technologies: ['PHP', 'HTML', 'MySQL', 'SQL'],
    description:
      'A full-stack career portal and online mock-test platform allowing job seekers to browse openings, practice multi-module mock assessments, track scores, and manage subscriptions.',
    features: [
      'User registration, login, profile management, and notifications',
      'Job listings board and admin application review console',
      'Multi-category mock tests (Mock1–Mock8) with question management and saved scorecards',
      'Subscription workflow and dedicated admin management views',
    ],
    githubUrl: 'https://github.com/chandananimishakavi-prog/CareerConnect',
    liveUrl: null,
    visualTheme: 'from-indigo-600/30 via-violet-600/20 to-blue-500/25',
    visualTag: 'PHP · MYSQL · MOCK TESTS',
    highlights: ['Job Listings', '8 Mock Modules', 'Admin Dashboard'],
  },
  {
    id: 'sudoku-game',
    title: 'Interactive Sudoku Game',
    shortLabel: 'Python GUI Puzzle App',
    status: 'Completed',
    categories: ['Python Projects'],
    technologies: ['Python', 'Streamlit'],
    description:
      'An interactive Sudoku game featuring a graphical Streamlit interface and puzzle validation across rows, columns, and 3x3 sub-grids.',
    features: [
      'Clean graphical puzzle board rendered with Streamlit',
      'Real-time input validation against Sudoku constraints',
      'Immediate feedback for valid moves and puzzle completion',
    ],
    githubUrl: null,
    liveUrl: null,
    repoNote: 'Add GitHub repository link in src/data/projects.js when uploaded.',
    visualTheme: 'from-purple-600/25 via-blue-600/20 to-slate-700/30',
    visualTag: 'PYTHON · STREAMLIT',
    highlights: ['Graphical UI', 'Constraint Check', 'Interactive Grid'],
  },
  {
    id: 'hangman-datheon',
    title: 'Hangman Game & Datheon Python Suite',
    shortLabel: 'Datheon Internship Tasks',
    status: 'Completed',
    categories: ['Python Projects'],
    technologies: ['Python', 'CSV', 'Random module', 'OS Module'],
    description:
      'A Python console word-guessing game with input validation, limited attempts, and replay flow — built alongside stock tracking, file automation, and a rule-based chatbot during the Datheon internship.',
    features: [
      'Task 1 — Hangman Game: input validation, attempt limits, and replay functionality',
      'Task 2 — Stock Portfolio Tracker: valuation calculation with CSV performance logging',
      'Task 3 — Automated File Organizer: extension-based folder sorting using Python os module',
      'Task 4 — Terminal Chatbot: rule-based assistant with multi-intent pattern matching',
    ],
    githubUrl: 'https://github.com/chandananimishakavi-prog/Datheon_Python_Programming_Internship',
    liveUrl: null,
    visualTheme: 'from-amber-500/20 via-violet-600/20 to-blue-600/25',
    visualTag: 'PYTHON · CLI & AUTOMATION',
    highlights: ['4 Internship Tasks', 'CSV & OS Modules', 'Input Validation'],
  },
  {
    id: 'nimishakavi-restaurant',
    title: "Nimishakavi's Restaurant Website",
    shortLabel: 'Online Web Application',
    status: 'Repository Initialized',
    categories: ['Web Development'],
    technologies: ['Web Application'],
    description:
      'Online restaurant web application repository initialized under chandananimishakavi-prog. Public source files have not been pushed to the remote branch yet.',
    features: [
      'Public GitHub repository initialized for the restaurant web application',
      'Add verified menu, reservation, or ordering features in src/data/projects.js once code is pushed',
    ],
    githubUrl: 'https://github.com/chandananimishakavi-prog/Nimishakavi-s-Restaurant',
    liveUrl: null,
    repoNote: 'Remote repository currently has no pushed commits; details kept editable.',
    visualTheme: 'from-rose-500/20 via-purple-600/20 to-slate-800/40',
    visualTag: 'WEB APP · PENDING SYNC',
    highlights: ['GitHub Initialized', 'Editable Entry'],
  },
];
