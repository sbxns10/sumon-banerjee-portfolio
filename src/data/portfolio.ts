export interface NavItem {
  label: string;
  href: string;
}

export interface StatCard {
  label: string;
  value: string;
  sublabel: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  position: string;
  location: string;
  duration: string;
  context?: string;
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  technologies: string[];
  /** Set to a valid URL once your repository is public; leave null to show a placeholder state. */
  githubUrl: string | null;
  /** Set to a valid URL once deployed; leave null to show a placeholder state. */
  liveDemoUrl: string | null;
}

export interface PublicationItem {
  title: string;
  authors: string[];
  highlightedAuthor: string;
  venue: string;
  doi: string;
  doiUrl: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  specialization: string;
  cgpa: string;
  cgpaNote: string;
  expectedGraduation: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
}

export interface PortfolioConfig {
  personal: {
    name: string;
    initials: string;
    headline: string;
    shortTagline: string;
    heroIntro: string;
    aboutParagraphs: string[];
    focusAreas: {
      title: string;
      description: string;
    }[];
    resumePath: string;
    stats: StatCard[];
  };
  contact: {
    heading: string;
    description: string;
    email: string;
    phoneDisplay: string;
    phoneHref: string;
    location: string;
    linkedinUrl: string;
    /**
     * Add your GitHub profile URL here (e.g. "https://github.com/your-username").
     * Leave as null until configured — the UI keeps the GitHub button disabled until a valid URL is set.
     */
    githubUrl: string | null;
  };
  navigation: NavItem[];
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  publications: PublicationItem[];
  education: EducationItem;
  certifications: CertificationItem[];
}

export const portfolioData: PortfolioConfig = {
  personal: {
    name: "Sumon Banerjee",
    initials: "SB",
    headline:
      "Computer Science Undergraduate | Data Science | AI & Machine Learning Enthusiast",
    shortTagline: "Computer Science | Data Science | AI/ML",
    heroIntro:
      "I am a Computer Science undergraduate specializing in Data Science at SRM Institute of Science and Technology. I am interested in building intelligent, data-driven applications using machine learning, artificial intelligence and modern software technologies.",
    aboutParagraphs: [
      "I am currently pursuing a Bachelor of Technology in Computer Science with a specialization in Data Science at SRM Institute of Science and Technology (expected graduation 2027), maintaining a CGPA of 9.08/10 across six semesters.",
      "My academic and technical focus sits at the intersection of applied machine learning, data science, and full-stack software engineering. I enjoy taking problems from exploratory data analysis and model experimentation through to clean APIs and responsive web interfaces.",
      "Through academic research in transfer learning and retrieval-augmented generation, as well as my software internship at Larsen & Toubro (L&T), I have developed a structured approach to translating complex requirements, workflows, and datasets into reliable, well-documented solutions.",
    ],
    focusAreas: [
      {
        title: "Applied AI & Machine Learning",
        description:
          "Developing deep learning, computer vision, NLP, and RAG-based systems designed for practical real-world use cases.",
      },
      {
        title: "Data Science & Analytics",
        description:
          "Working with structured and unstructured data using Python, Pandas, NumPy, Scikit-learn, SQL, and visualization tools.",
      },
      {
        title: "Full-Stack Engineering",
        description:
          "Integrating machine learning models with modern web architectures using React, Next.js, TypeScript, Node.js, and REST APIs.",
      },
    ],
    resumePath: "/resume.pdf",
    stats: [
      {
        label: "Academic CGPA",
        value: "9.08 / 10",
        sublabel: "Across Six Semesters",
      },
      {
        label: "Expected Graduation",
        value: "2027",
        sublabel: "B.Tech CSE (Data Science)",
      },
    ],
  },
  contact: {
    heading: "Let's Connect!",
    description:
      "I am open to internship opportunities, collaborations and conversations around AI, Data Science and technology.",
    email: "banerjeesumon08@gmail.com",
    phoneDisplay: "+91 74394 73494",
    phoneHref: "+917439473494",
    location: "India",
    linkedinUrl: "https://www.linkedin.com/in/sumon-banerjee10",
    githubUrl: "https://github.com/sbxns10",
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Publications", href: "#publications" },
    { label: "Contact", href: "#contact" },
  ],
  skills: [
    {
      id: "programming",
      title: "Programming",
      description: "Core languages for algorithmic problem-solving, backend systems, and web applications.",
      skills: ["Python", "Java", "C++", "JavaScript", "TypeScript"],
    },
    {
      id: "web-development",
      title: "Web Development",
      description: "Modern frontend frameworks and backend APIs for scalable web applications.",
      skills: ["React.js", "Next.js", "Node.js", "REST APIs"],
    },
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      description: "Model training, vision architectures, generative AI, and retrieval-augmented pipelines.",
      skills: [
        "Machine Learning",
        "Deep Learning",
        "Transfer Learning",
        "Computer Vision",
        "Generative AI",
        "RAG",
      ],
    },
    {
      id: "data-science",
      title: "Data Science",
      description: "Data manipulation, numerical computing, and classical machine learning workflows.",
      skills: ["Pandas", "NumPy", "Scikit-learn"],
    },
    {
      id: "databases-tools",
      title: "Databases & Tools",
      description: "Relational and NoSQL data stores, BI platforms, testing, and CI/CD tooling.",
      skills: [
        "SQL",
        "MSSQL",
        "MySQL",
        "MongoDB",
        "Tableau",
        "Power BI",
        "MS Excel",
        "KNIME",
        "Postman",
        "Jupyter",
        "Google Colab",
        "Git",
        "CI/CD (Jenkins)",
      ],
    },
  ],
  experience: [
    {
      company: "Larsen & Toubro (L&T)",
      position: "Software Intern",
      location: "Kolkata, West Bengal, India",
      duration: "June 2025 – July 2025",
      context: "Enterprise Software & Workflow Systems",
      responsibilities: [
        "Analyzed enterprise workflows and approval hierarchies within an Employee Skill Management System.",
        "Worked on accurate data capture and audit readiness for internal reporting.",
        "Authored process documentation and workflow maps.",
        "Identified operational gaps and supported internal stakeholder reviews.",
        "Collaborated with cross-functional teams to translate business requirements into verification checkpoints.",
      ],
    },
  ],
  projects: [
    {
      id: "chicktech",
      title: "ChickTech – AI-Powered Poultry Disease Diagnosis",
      subtitle: "Computer Vision & Retrieval-Augmented Generation",
      description:
        "An AI-powered poultry disease diagnosis system using CNN/MobileNetV2 for multi-class image classification.",
      features: [
        "Deep learning-based poultry disease classification.",
        "RAG pipeline integrated with Gemini.",
        "Context-aware treatment and prevention recommendations.",
        "Full-stack integration.",
      ],
      technologies: [
        "Python",
        "CNN",
        "MobileNetV2",
        "Flask",
        "Next.js",
        "TypeScript",
        "Firebase",
        "Gemini",
        "RAG",
      ],
      githubUrl: null,
      liveDemoUrl: null,
    },
    {
      id: "emotional-shift-analyzer",
      title: "Emotional Shift Analyzer",
      subtitle: "Natural Language Processing & Sentiment Dynamics",
      description:
        "An AI system designed to analyze emotional changes in conversations and identify shifts in sentiment over time.",
      features: [
        "NLP-based conversational analysis.",
        "Extraction of emotional patterns.",
        "Identification of changes in sentiment.",
        "Visualization of conversational emotional trends.",
      ],
      technologies: [
        "Python",
        "NLP",
        "Machine Learning",
        "Data Visualization",
      ],
      githubUrl: null,
      liveDemoUrl: null,
    },
  ],
  publications: [
    {
      title:
        "Chicktech AI: Automated Detection of Poultry Diseases Through Transfer Learning and Multi-Class Convolutional Neural Network Classification.",
      authors: [
        "Kunal Bishwal",
        "Aman Patel",
        "Sumon Banerjee",
        "Monica Bhavani M.",
      ],
      highlightedAuthor: "Sumon Banerjee",
      venue:
        "Adroid Conference Series: Engineering and Technology, Volume 2, Issue 3 (2026), Pages 152–161.",
      doi: "10.63503/acset.120",
      doiUrl: "https://doi.org/10.63503/acset.120",
    },
  ],
  education: {
    institution: "SRM Institute of Science and Technology",
    degree: "Bachelor of Technology in Computer Science",
    specialization: "Specialization in Data Science",
    cgpa: "9.08 / 10",
    cgpaNote: "Six Semesters",
    expectedGraduation: "2027",
  },
  certifications: [
    {
      title: "Introduction to Machine Learning",
      issuer: "NPTEL",
      category: "Machine Learning",
    },
    {
      title: "Networking Basics",
      issuer: "Cisco",
      category: "Computer Networks",
    },
    {
      title: "Java Development Bootcamp",
      issuer: "Udemy",
      category: "Software Development",
    },
    {
      title: "Foundations of Project Management",
      issuer: "Google Coursera",
      category: "Project Management",
    },
  ],
};
