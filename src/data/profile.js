import profilePhoto from '../assets/profile.jpg';

/**
 * Central profile configuration.
 * Update social links, email, profileImage, and resumeUrl here.
 */
export const PROFILE = {
  name: 'Chandana Nimishakavi',
  shortLogo: 'CN',
  roleLabel: 'Software Engineer',
  heroEyebrow: "HELLO, I'M",
  heroTitle: 'Software Engineer | Full-Stack Developer | AI/ML Enthusiast',
  extendedTitle: 'Software Engineer | Full-Stack Developer | AI/ML Enthusiast | Data Analytics',
  heroDescription:
    'I build web applications, intelligent systems, and data-driven solutions using modern technologies.',
  educationBadge: 'Master of Computer Applications (MCA)',
  introParagraph:
    "Hi, I'm Chandana Nimishakavi, an aspiring Software Engineer passionate about building meaningful digital experiences and intelligent applications. I enjoy working across full-stack development, Python programming, artificial intelligence, machine learning, and data analytics. I love transforming ideas into practical solutions and continuously learning new technologies.",
  aboutParagraphs: [
    'I am currently pursuing a Master of Computer Applications (MCA), building a strong academic foundation in software engineering principles, data structures, databases, and object-oriented programming.',
    'Across my academic coursework, internships, and collaborative builds, I have worked on full-stack web platforms using React, Node.js, Express.js, PostgreSQL, Prisma, MongoDB, and PHP, alongside Python scripting and automation.',
    'I am particularly drawn to practical AI/ML and data analytics — from NLP-based career recommendation systems using TF-IDF, Cosine Similarity, and KNN to LangGraph/Groq workflows and interactive Power BI dashboards.',
  ],
  // To use your real photo, place it in `src/assets/profile.jpg` and import it above.
  profileImage: profilePhoto,
  hasCustomPhoto: true,

  // GitHub is verified from your account.
  githubUsername: 'chandananimishakavi-prog',
  githubUrl: 'https://github.com/chandananimishakavi-prog',

  // Add your LinkedIn profile URL and email address when ready.
  linkedinUrl: 'www.linkedin.com/in/nimishakavichandana',
  email: 'chandananimishakavi@gmail.com',

  // External link (e.g., Google Drive) or local path to your resume PDF.
  resumeUrl: 'https://drive.google.com/file/d/1NU3ie__JiAMw467W1UJPjuEF7eP-6mS7/view?usp=drive_link',
  resumePdfAvailable: true,
};

/**
 * Opens the configured resume URL (in a new tab for external links, or direct download for local PDFs)
 * and falls back to the in-app resume preview modal when unavailable.
 */
export function openResume(onFallbackModal) {
  if (PROFILE.resumePdfAvailable && PROFILE.resumeUrl) {
    if (/^https?:\/\//i.test(PROFILE.resumeUrl)) {
      window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
    } else {
      const a = document.createElement('a');
      a.href = PROFILE.resumeUrl;
      a.download = 'Chandana_Nimishakavi_Resume.pdf';
      a.click();
    }
    return;
  }
  onFallbackModal?.();
}

export const ABOUT_CARDS = [
  {
    id: 'education',
    title: 'Education',
    subtitle: 'Master of Computer Applications (MCA)',
    description:
      'Focused on software engineering, algorithms, database management systems, and object-oriented programming in Java and Python.',
    icon: 'GraduationCap',
    accent: 'from-violet-500/20 to-purple-500/5 border-violet-500/30 text-violet-400',
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Full-Stack Web Engineering',
    description:
      'Building end-to-end applications with React, Node.js, Express.js, REST APIs, PostgreSQL, Prisma, MongoDB, and PHP.',
    icon: 'Code2',
    accent: 'from-blue-500/20 to-indigo-500/5 border-blue-500/30 text-blue-400',
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    subtitle: 'Applied Intelligence & NLP',
    description:
      'Designing recommendation engines and AI analytics workflows with Scikit-learn, TF-IDF, Cosine Similarity, KNN, LangGraph, and Groq API.',
    icon: 'BrainCircuit',
    accent: 'from-cyan-500/20 to-sky-500/5 border-cyan-500/30 text-cyan-400',
  },
  {
    id: 'analytics',
    title: 'Data Analytics',
    subtitle: 'Insights & Visualization',
    description:
      'Transforming raw datasets into actionable decisions using Power BI dashboards, Pandas, NumPy, and Matplotlib.',
    icon: 'BarChart3',
    accent: 'from-emerald-500/20 to-teal-500/5 border-emerald-500/30 text-emerald-400',
  },
];
