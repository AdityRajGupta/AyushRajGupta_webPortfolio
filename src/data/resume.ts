export const personalInfo = {
  name: "Ayush Raj Gupta",
  shortName: "AYUSH",
  email: "arayush65@gmail.com",
  phone: "+918757921789",
  github: "https://github.com/raj2ayush",
  linkedin: "https://www.linkedin.com/in/ayush-gupta-raj/",
  resumeUrl:
    "https://drive.google.com/file/d/12gkRb50z488VH2pEcLJgslDu1ZbdmGuL/view?usp=sharing",
  tagline: "Oracle Application Developer",
  heroHeadline: ["The Only", " GenAI Backend Developer", "You Need."],
  heroSubtitle:
    'Crafting Intelligence into Every Layer of the Stack',
  heroSubtitleHighlight: "Layer of the Stack",
  heroDescription:
    "GenAI Backend Developer · Oracle · Building FinTech Systems · The guy who actually ships.",
  profileSummary:
    "🚀 Namaste!\n Oracle Software Developer with Expertise in Java, Data Science, and Machine Learning. Focused on developing scalable solutions in financial technology, improving security, and optimizing data-driven decision-making. Strong background in automation, analytics, and software engineering, contributing to efficient system performance and strategic advancements in technology-driven business solutions. 🚀✨",
};

export const skills = [
  "JavaScript",
  "Node.js",
  "Express.js",
  "React.js",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "REST APIs",
  "Python",
  "Java",
  "C++",
  "Git",
  "Linux",
  "Vercel",
  "SQL",
  "API Design"
];

export const stats = [
  { value: "12+", label: "Projects Shipped" },
  { value: "2+", label: "Years of Experience" },
  { value: "1↑", label: "Published Paper" },
  { value: "∞", label: "Curiosity" },
];

export interface Project {
  index: string;
  name: string;
  description: string;
  tags: string[];
  link?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    index: "01",
    name: "SyncLab — Intelligent Image Data Generation",
    description:
      "Automating 500,000+ image extractions with NLP-driven query expansion. Enhanced model accuracy by 25% through advanced augmentation.",
    tags: ["NLP", "Web Scraping", "Python"],
    link: "https://github.com/raj2ayush/SyncLab-Intelligent-Image-Data-Generation",
    image: "/projects/synclab-ml-pipeline.png",
  },
  {
    index: "02",
    name: "Health Premium Pro",
    description:
      "Insurance premium prediction using ensemble learning with CI/CD pipelines. Locally hosted website emulating real-world environments.",
    tags: ["ML", "Python", "CI/CD"],
    link: "https://github.com/raj2ayush/HealthPremiumPro",
    image: "/projects/health-premium-pro.png",
  },
  {
    index: "03",
    name: "FortifyChat",
    description:
      "Text-to-RGB encryption using TTI algorithm with RSA, AES, and scrambled hybrid encryption. Integrated Geolocation API with Flask.",
    tags: ["Encryption", "Flask", "Security"],
    link: "https://github.com/raj2ayush/SCIE-G-App",
    image: "/projects/fortifychat.jpg",
  },
  {
    index: "04",
    name: "Smart Irrigation Monitoring",
    description:
      "IoT + ML + Cloud. Real-world farming intelligence deployed at scale for precision agriculture.",
    tags: ["IoT", "ML", "Cloud"],
    image: "/projects/smart-irrigation.png",
    link: "https://github.com/raj2ayush/Smart-Irrigation-Monitoring-System",
  },
  {
    index: "05",
    name: "HackAlert ML",
    description:
      "Cyber attack detection via ensemble learning. Protecting networks because the internet is a dangerous place.",
    tags: ["ML", "Security", "Ensemble"],
    image: "/projects/hackalert-ml.png",
    link: "https://github.com/raj2ayush/Cyber-Attack-Detection-Model",
  },
  {
    index: "06",
    name: "AeroTrends",
    description:
      "Airline ticket price analysis — turning flight data into booking intelligence with predictive analytics.",
    tags: ["Data Science", "Python", "Analytics"],
    image: "/projects/aerotrends.jpg",
    link: "https://github.com/raj2ayush?tab=repositories",
  },
  {
    index: "07",
    name: "Crypto Vault",
    description:
      "Secure Android message encryption app. Your secrets stay secret with military-grade protection.",
    tags: ["Android", "Encryption"],
    image: "/projects/crypto-vault.png",
    link: "https://github.com/raj2ayush/Crypto-Vault-App"
  },
  {
    index: "08",
    name: "Iris Analysis",
    description:
      "Classic ML executed with obsessive precision. A masterclass in exploratory data analysis and storytelling.",
    tags: ["Data Science", "Python", "EDA"],
    image: "/projects/iris-analysis.png",
    link: "https://github.com/raj2ayush/Iris_Analysis",
  },
];

export interface Experience {
  company: string;
  role: string;
  period: string;
  duration?: string;
  bullets: string[];
  color?: string;
}

export const experiences: Experience[] = [
  {
    company: "Oracle",
    role: "Associate Application Developer",
    period: "Jun 2024 — Present",
    duration: "Bengaluru, Karnataka",
    bullets: [
      "Worked on key Development items for Accounts and, improving performance by 30%. Worked on Batch Services for Fixed Deposit Application reducing the processing time.",
      "Resolved critical issues in the legacy code, enhancing system stability by 40%. Conducted root cause analysis to prevent recurring defects.",
      "Streamlined inter-team dependencies through focused discussions and follow-ups. Adapted efficiently to a fast-paced work culture by leveraging mentorship and prioritization strategies.",
    ],
  },
  {
    company: "Samsung R&D Institute",
    role: "Research Intern",
    period: "Jan 2024 — May 2024",
    duration: "Remote, India",
    bullets: [
      "Developed an AI-powered emotion detection system using Python and CNN, achieving 92% accuracy in identifying student doubts through facial expressions during live sessions.",
      "Enhanced student engagement monitoring by integrating real-time analytics, leading to a 35% increase in student retention compared to traditional learning methods.",
      "Built an immersive Metaverse Education Platform (META - Nexus) with Unity, creating an interactive virtual learning environment.",
      "Optimized virtual infrastructure, reducing costs by 40% while improving online student interaction by 20%.",
      "Pioneered an AI-driven doubt resolution system, enabling proactive intervention and improving learning outcomes in virtual education."

    ],
  },
  {
    company: "Prwatech",
    role: "Summer Intern — Data Science",
    period: "May 2023 — Jul 2023",
    duration: "Pune, Maharashtra",
    bullets: [
      "Implemented a powerful Ensemble Learning approach to analyze 300,000 airline passenger records, uncovering critical insights and achieving an impressive 84% model accuracy.",
      "Optimized predictive analytics for the Ziffy project, utilizing advanced Tableau visualizations, resulting in an exceptional 88% model accuracy and enabling data-driven decision-making.",
      "Revamped & Upgraded PrwaTech’s Data Science Course Curriculum.",
    ],
  },

  {
    company: "DorkLab",
    role: "Software Developer",
    period: "Oct 2021 — Apr 2022",
    duration: "Vellore, Tamil Nadu",
    bullets: [
      "Optimized database performance using MySQL indexing and query optimization, reducing page load time by 40%, enhancing user experience and system efficiency.",
      "Engineered a seamless backend architecture that improved API response times, resulting in a 30% increase in user engagement and a 20% reduction in bounce rates.",
      "Collaborated with cross-functional teams to enhance website functionality, implementing efficient caching mechanisms and data retrieval strategies, significantly boosting performance.",
      "Revamped backend workflows to ensure high scalability and reliability, supporting thousands of concurrent users without performance degradation."
      
    ],
  },
  {
    company: "TechLearn.Live",
    role: "Campus Ambassador",
    period: "Sep 2021 — Dec 2021",
    duration: "Vellore, Tamil Nadu",
    bullets: [
      "Specialized in social media & on-the-ground marketing, developing skills to connect with people on personal & virtual levels.",
      "Increased social media engagement by 25% and grew the online audience by 30% through strategic marketing campaigns.",
      "Organised numerous small-scale events and seminars resulting in a 40% increase in attendance and a 50% rise in positive feedback from attendees."
      
    ],
  }
];

export const education = [
  {
    degree: "B. Tech in Computer Science Engineering",
    specialization: "Internet of Things",
    institution: "Vellore Institute of Technology, Tamil Nadu",
    year: "Aug 2024",
    grade: "CGPA: 9.02/10.0",
  },
  {
    degree: "Intermediate",
    specialization: "Physics, Chemistry & Mathematics",
    institution: "Vidya Mandir Sr. Sec. School, Rajasthan",
    year: "May 2020",
    grade: "Percentage – 93.6%",
  },
];

export const skillCategories = [
  {
    label: "Programming",
    skills: ["Python", "C", "CPP", "Java Framework", "DSA", "OOPS"],
  },
  {
    label: "Database Tools",
    skills: ["MySQL", "MongoDB", "Oracle"],
  },
  {
    label: "Data Science",
    skills: [
      "Jupyter",
      "Tableau",
      "Statistics",
      "Scikit",
      "Machine Learning",
      "Mathametical Modeling",
    ],
  },
  {
    label: "Tools",
    skills: [
      "VS Code",
      "PyCharm",
      "JIRA",
      "Agile(Scrum and Kanban)",
      "Linux (basic)",
    ],
  },
  {
    label: "Miscellaneous",
    skills: ["AWS cloud", "GitHub", "Generative AI prompt Expert"],
  },
  {
    label: "Soft Skills",
    skills: [
      "Analytical Thinking",
      "Adaptability",
      "Problem-Solving",
      "Public Speaking",
    ],
  },
];

export const allSkills = skillCategories.flatMap((category) => category.skills);

export const accomplishments = [
  {
    title: "Star Intern Award",
    org: "Prwatech Pvt. Ltd, Pune",
  },
  {
    title: "Certificate of Publication",
    org: "DOI: 10.35629/9795-09043039, Quest Journals Inc",
  },
  {
    title: "Merit Certificate",
    org: "VIT Vellore",
  },
];

export const volunteering = [
  {
    role: "Volunteer",
    org: "Oracle Volunteering Club",
    period: "Aug 2024 — Present",
    bullets: [
      "Assembled tables and designed custom cards for Ananya Foundation (NGO).",
      "Built a bicycle for an NGO through Oracle Global Tech Program.",
      "Applied technical expertise to impactful community service initiatives.",
    ],
  },
  {
    role: "Event Manager",
    org: "Riviera (Cultural Fest VIT)",
    period: "Jan 2024 — Feb 2024",
    bullets: [
      "Organized Infusion at Riviera, featuring global performers from multiple countries.",
      "Drove event marketing strategies, boosting engagement and participation.",
      "Led Desh-meh-Videsh, fostering cross-cultural collaboration.",
    ],
  },
];

export const aboutCode = `
class AyushRaj {

    String current = "Oracle";
    String institution = "VIT Vellore";
    String published = "IOT Security Review Paper";
    String speciality = "Backend Development";
    String domain = "Banking and FinTech";
    double ego = Double.POSITIVE_INFINITY;
    boolean available = true;

    AyushRaj() {}
}`;
