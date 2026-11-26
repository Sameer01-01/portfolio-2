export interface PersonalDetails {
  fullName: string;
  email: string;
  phone: string;
  linkedIn: string;
  gitHub: string;
  leetCode: string;
}

export interface StatHighlight {
  label: string;
  value: string;
  subtext?: string;
  icon?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  durationOrYear: string;
  details: string;
  score: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  repoUrl: string;
  award?: string;
  bullets: string[];
  techMentioned?: string[];
  keyMetric?: string;
  researchPaperUrl?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface HackathonAward {
  hackathon: string;
  result: string;
  project: string;
}

export interface AchievementDetails {
  technicalLeadership: string;
  technicalMembership: string;
  hackathonAchievements: string;
  namedAwards: HackathonAward[];
  note: string;
}

export interface CertificationItem {
  id: number;
  name: string;
  url: string;
}

export const PERSONAL_DETAILS: PersonalDetails = {
  fullName: "Sameer Yadav",
  email: "hisameer001@gmail.com",
  phone: "+91-9264973340",
  linkedIn: "https://www.linkedin.com/in/sameer001",
  gitHub: "https://github.com/Sameer01-01",
  leetCode: "https://leetcode.com/u/hisameer/",
};

export const ABOUT_TEXT: string =
  "Computer Science undergraduate with hands-on experience in Full-Stack Development, Machine Learning, Deep Learning, and AI-driven applications. Skilled in building web applications, developing ML models, and working on end-to-end projects through industry internships and independent projects. Strong foundation in programming, problem-solving, and software development, with leadership experience in college technical clubs and 8 hackathon wins.";

export const STAT_HIGHLIGHTS: StatHighlight[] = [
  { label: "Hackathon Wins", value: "8", subtext: "College & inter-college wins" },
  { label: "College Clubs as Technical Lead", value: "4", subtext: "Technical Leadership" },
  { label: "College Clubs as Member", value: "17", subtext: "Active Technical Contributions" },
  { label: "Industry Internships", value: "2", subtext: "Full Stack & Machine Learning" },
  { label: "Major Projects", value: "4", subtext: "Award-winning & Research based" },
  { label: "Certifications", value: "4", subtext: "Oracle, Cisco & ML" },
  { label: "Current B.Tech GPA", value: "8.75/10", subtext: "SRM Institute of Science & Tech" },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: "srm",
    institution: "SRM Institute of Science and Technology",
    degree: "B.Tech in Computer Science and Engineering",
    durationOrYear: "2023 – 2027",
    details: "Degree: B.Tech in Computer Science and Engineering",
    score: "GPA: 8.75/10",
  },
  {
    id: "kv-12",
    institution: "Kendriya Vidyalaya Aliganj Lucknow (Class XII)",
    degree: "Class XII – CBSE",
    durationOrYear: "2022",
    details: "Class XII – CBSE · mpc (Maths, Physics, Chemistry stream)",
    score: "78.2%",
  },
  {
    id: "kv-10",
    institution: "Kendriya Vidyalaya Aliganj Lucknow (Class X)",
    degree: "Class X – CBSE",
    durationOrYear: "2020",
    details: "Class X – CBSE · mpc",
    score: "83.8%",
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: "niramaya",
    company: "Niramaya",
    role: "Full Stack Developer Intern",
    location: "Chennai",
    duration: "Aug 2025 – Oct 2025",
    bullets: [
      "Developed scalable RESTful APIs and optimized backend workflows using modular architecture, improving application performance and reliability.",
      "Worked with structured healthcare data and relational databases, while debugging and optimizing application components for efficient data processing and system performance.",
    ],
  },
  {
    id: "real-it",
    company: "Real IT Solutions",
    role: "Machine Learning Intern",
    location: "Chennai",
    duration: "May 2025 – July 2025",
    bullets: [
      "Developed and evaluated Machine Learning models using Python and Scikit-learn, applying feature engineering, data preprocessing, hyperparameter optimization, and model evaluation to improve predictive performance.",
      "Conducted model experimentation and error analysis across multiple ML approaches, debugging and refining ML pipelines to improve model accuracy, reliability, and generalization.",
    ],
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "fitverse-ai",
    title: "Fitverse AI",
    repoUrl: "https://github.com/Sameer01-01/Fitverse_AI",
    award: "First Prize, Bajaj Finserv Flex it Out Hackathon 2025",
    techMentioned: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TensorFlow.js",
      "MediaPipe",
      "WebGPU",
      "Socket.IO",
      "WebRTC",
    ],
    bullets: [
      "Developed an AI-powered fitness and health platform using React, Node.js, Express.js, and MongoDB, enabling personalized workout and nutrition planning with real-time health data management.",
      "Integrated TensorFlow.js and MediaPipe for WebGPU-accelerated real-time pose detection and exercise form analysis, with Socket.IO/WebRTC communication and interactive health analytics dashboards.",
      "This project won First prize at Bajaj Finserv Flex it Out Hackathon 2025",
    ],
  },
  {
    id: "10x-coders",
    title: "10xCoders",
    repoUrl: "https://github.com/Sameer01-01/10xCoders-main",
    award: "Second Prize, Quadfusion 2025 Hackathon",
    bullets: [
      "Developed an all-in-one learning platform offering personalized learning roadmaps, coding practice, interview preparation, and career guidance to help students become job-ready.",
      "Integrated AI-powered resume enhancement, mock interviews, and career recommendations to improve learning efficiency and interview readiness.",
      "Won Second Prize in Quadfusion 2025 Hackathon.",
    ],
  },
  {
    id: "hr-workflow",
    title: "HR Workflow Manager",
    repoUrl: "https://github.com/Sameer01-01/HR-workflow-manager",
    award: "Third Prize, Nexora Hacks Hackathon 2026",
    bullets: [
      "Developed an HR workflow automation platform to design, manage, and simulate HR processes such as employee onboarding, leave approvals, compliance checks, and performance reviews.",
      "Built a drag-and-drop workflow designer with branching logic, approval steps, parallel tasks, reusable templates, automatic saving, undo/redo, and workflow simulation to test processes before deployment.",
      "This project won Third prize at Nexora Hacks Hackathon 2026.",
    ],
  },
  {
    id: "diabetic-retinopathy",
    title: "Automated Diabetic Retinopathy Detection & Severity Classification",
    repoUrl: "https://github.com/Sameer01-01/Diabetic_Retinopathy_Minor_Project",
    researchPaperUrl: "https://drive.google.com/file/d/1mQ19ZO_DMDJeoRNzyMpKVHV9YBGL7CAO/view?usp=sharing",
    keyMetric: "75%+ validation accuracy, 5-class severity classification",
    techMentioned: [
      "ResNet50",
      "TensorFlow",
      "Transfer Learning",
      "Deep Learning",
      "Computer Vision",
    ],
    bullets: [
      "Built and fine-tuned a ResNet50-based Deep Learning and Computer Vision model using TensorFlow for 5-class diabetic retinopathy severity classification, applying Transfer Learning, data augmentation, class-imbalance mitigation, and model evaluation to achieve 75%+ validation accuracy.",
      "Conducted Deep Learning research and experimentation on retinal image classification, with findings and model evaluation documented in a Research Paper.",
    ],
  },
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: ["Python", "C++", "C", "Java", "JavaScript", "TypeScript"],
  },
  {
    category: "Machine Learning",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Data Preprocessing",
      "Feature Engineering",
      "Model Training and Evaluation",
    ],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn"],
  },
  {
    category: "ML Models",
    skills: ["CNN", "ResNet50", "XGBoost", "Random Forest", "LSTM"],
  },
  {
    category: "Web Development",
    skills: ["React.js", "Next.js", "FastAPI", "Flask", "Node.js", "REST APIs"],
  },
  {
    category: "Databases & Tools",
    skills: [
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Git",
      "Docker",
      "Jupyter Notebook",
      "Postman",
    ],
  },
];

export const ACHIEVEMENTS_DATA: AchievementDetails = {
  technicalLeadership: "Served as Technical Lead in 4 college clubs.",
  technicalMembership: "Contributed as a technical member in 17 college clubs.",
  hackathonAchievements: "Won 8 hackathons at college and inter-college levels.",
  namedAwards: [
    {
      hackathon: "Bajaj Finserv Flex it Out Hackathon 2025",
      result: "First Prize",
      project: "Fitverse AI",
    },
    {
      hackathon: "Quadfusion 2025 Hackathon",
      result: "Second Prize",
      project: "10xCoders",
    },
    {
      hackathon: "Nexora Hacks Hackathon 2026",
      result: "Third Prize",
      project: "HR Workflow Manager",
    },
  ],
  note: "(Total claimed wins: 8; only these 3 are named in the resume. Do not invent the other 5.)",
};

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 1,
    name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    url: "https://drive.google.com/file/d/1Hrf9KDpqM7Oop9JcXBpQ4ZH05lkIGySa/view?usp=sharing",
  },
  {
    id: 2,
    name: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
    url: "https://drive.google.com/file/d/1F4_ARxg2Bfho53nstb9RX6dVYtd9QFUi/view?usp=sharing",
  },
  {
    id: 3,
    name: "Cisco Networking Academy Networking Basics",
    url: "https://drive.google.com/file/d/1Z9XExKjPKZn17gm_3h0bLk47mXN439ME/view?usp=sharing",
  },
  {
    id: 4,
    name: "Introduction to Machine Learning",
    url: "https://drive.google.com/file/d/1rqP_cMRHU17YscJfe43onep_Gv4UlZbx/view?usp=sharing",
  },
];

