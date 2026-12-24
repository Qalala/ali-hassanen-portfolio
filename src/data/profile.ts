export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

export const profile = {
  fullName: "Ali Mohamed Hassanen",
  shortName: "Ali Hassanen",
  role: "Fresh Graduate, Software Engineering",
  location: "Giza, Egypt",
  email: "alimohamedhassan22@gmail.com",
  phoneDisplay: "+20 01289996040",
  phoneTel: "+201289996040",
  whatsapp: "https://wa.me/201289996040",
  github: "https://github.com/Qalala",
  githubHandle: "Qalala",
  linkedin: "https://www.linkedin.com/in/ali-m-hassanen22/",
  instagram: "https://www.instagram.com/Alibuildz/",
  instagramHandle: "@Alibuildz",
  cvPath: "/Ali_Hassanen_CV.pdf",
  summary:
    "A tech-savvy fresh graduate with a strong passion for technology and devices. Experienced across programming, web development, machine learning, cloud computing, and networking through academic projects and hands-on practice. Foundational understanding of cybersecurity, complemented by a one-month IBM SkillsBuild cybersecurity program and practical labs. Seeking opportunities to expand technical expertise and contribute in dynamic environments.",
} as const;

export const socialLinks = [
  { label: "GitHub", href: profile.github, detail: profile.githubHandle },
  { label: "LinkedIn", href: profile.linkedin, detail: "ali-m-hassanen22" },
  { label: "WhatsApp", href: profile.whatsapp, detail: profile.phoneDisplay },
  { label: "Email", href: `mailto:${profile.email}`, detail: profile.email },
  { label: "Instagram", href: profile.instagram, detail: profile.instagramHandle },
] as const;

export const experiences = [
  {
    title: "Information Technology Intern",
    org: "EFG Holding",
    mode: "On-site",
    period: "February 2025 to March 2025",
    points: [
      "Completed a one-month on-site IT internship, gaining exposure to professional workplace practices and industry workflows.",
      "Collaborated within a professional environment to apply academic knowledge, strengthen communication skills, and support day-to-day IT team activities.",
    ],
  },
  {
    title: "Cybersecurity Program",
    org: "IBM SkillsBuild",
    mode: "Full-month online program",
    period: "March 2025 to April 2025",
    points: [
      "Completed a full-month online cybersecurity program covering core security concepts and industry practices.",
      "Built foundational knowledge in threat awareness, security principles, and defensive thinking. Credential verified on Credly.",
    ],
  },
] as const;

export type ProjectCategory = "web" | "ml" | "security" | "systems";

export const projects = [
  {
    id: "rea-sports",
    title: "REA Sports+ Website",
    category: "web" as ProjectCategory,
    summary:
      "A live bilingual website for a Dubai sports company covering academies, venues, and family tournaments, with event registration and a first-visit penalty mini-game.",
    stack: ["Next.js", "React", "GSAP", "Motion", "Nodemailer"],
    links: [{ label: "Live site", href: "https://www.reasportsplus.com/en" }],
  },
  {
    id: "medidiagnose",
    title: "MediDiagnose",
    category: "ml" as ProjectCategory,
    summary:
      "Graduation project: an AI medical diagnosis platform where patients describe symptoms and receive disease predictions from a fine-tuned BERT model, with explainable results and separate patient and doctor dashboards. Research paper published in IEEE Xplore.",
    stack: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "PyTorch",
      "BERT",
      "SHAP/LIME",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Qalala/medidiagnose" },
      { label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11700368" },
    ],
  },
  {
    id: "zero-trust",
    title: "Zero-Trust Cloud Lab",
    category: "security" as ProjectCategory,
    summary:
      'A cloud security architecture built on the "never trust, always verify" principle, featuring multi-factor authentication, an API gateway, and containerized microservices.',
    stack: [
      "Node.js",
      "Express",
      "Nginx",
      "PostgreSQL",
      "Docker",
      "Kubernetes",
      "Azure",
    ],
    links: [{ label: "GitHub", href: "https://github.com/Qalala/zero-trust-cloud-lab" }],
  },
  {
    id: "mitm",
    title: "Secure LAN Chat and MITM Demo",
    category: "security" as ProjectCategory,
    summary:
      "An encrypted chat application for local networks paired with a man-in-the-middle attacker demo that showcases message tampering, replay, and downgrade attacks in real time.",
    stack: ["Node.js", "Express", "WebSocket", "TCP", "Cryptography"],
    links: [{ label: "GitHub", href: "https://github.com/Qalala/MITM" }],
  },
  {
    id: "htb",
    title: "Cybersecurity Challenges",
    category: "security" as ProjectCategory,
    summary:
      "Hands-on Hack The Box labs completed to strengthen practical knowledge of attack and defense concepts.",
    stack: ["Networking", "Linux", "Penetration Testing"],
    links: [],
  },
  {
    id: "car-booking",
    title: "Car Booking Component System",
    category: "web" as ProjectCategory,
    summary:
      "NestJS and React component-based car booking and test-drive system.",
    stack: ["NestJS", "React", "Component-based design"],
    links: [
      { label: "GitHub", href: "https://github.com/Qalala/car-booking-component-system" },
    ],
  },
  {
    id: "car-dealer",
    title: "Car Dealership Website",
    category: "web" as ProjectCategory,
    summary: "Multi-page car dealership website with PHP and MySQL authentication.",
    stack: ["PHP", "MySQL", "HTML"],
    links: [
      { label: "GitHub", href: "https://github.com/Qalala/car-dealership-website" },
    ],
  },
  {
    id: "deadlock",
    title: "Deadlock Mechanisms Simulator",
    category: "systems" as ProjectCategory,
    summary:
      "GUI simulator for deadlock detection, prevention, and Banker's avoidance.",
    stack: ["Python", "Operating Systems"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Qalala/deadlock-mechanisms-simulator",
      },
    ],
  },
  {
    id: "hci",
    title: "HCI Interactive Detection System",
    category: "ml" as ProjectCategory,
    summary:
      "HCI system with YOLO detection, gaze tracking, face login, and TUIO.",
    stack: ["YOLO", "OpenCV", "Python"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Qalala/hci-interactive-detection-system",
      },
    ],
  },
  {
    id: "rice",
    title: "Rice Leaf Disease Classifier",
    category: "ml" as ProjectCategory,
    summary: "Rice leaf disease classifier using ResNet50 features and SVM.",
    stack: ["ResNet50", "SVM", "Python"],
    links: [
      { label: "GitHub", href: "https://github.com/Qalala/rice-leaf-disease-classifier" },
    ],
  },
  {
    id: "spam",
    title: "SMS Spam Detection",
    category: "ml" as ProjectCategory,
    summary: "SMS spam detection with SVM and DistilBERT.",
    stack: ["SVM", "DistilBERT", "Python"],
    links: [{ label: "GitHub", href: "https://github.com/Qalala/sms-spam-detection" }],
  },
  {
    id: "mk",
    title: "2D Fighting Game",
    category: "systems" as ProjectCategory,
    summary: "Two-player C# WinForms fighting game built without a game engine.",
    stack: ["C#", "WinForms"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Qalala/mortal-kombat-inspired-2d-game",
      },
    ],
  },
] as const;

export const skillGroups = [
  {
    name: "Programming Languages",
    skills: ["C++", "C#", "Java", "JavaScript (ES6+)", "TypeScript", "Python"],
  },
  {
    name: "Databases",
    skills: ["SQL", "PL/SQL", "MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    name: "Software Design",
    skills: [
      "Object-Oriented Programming",
      "Component-based development",
      "Service-oriented computing",
    ],
  },
  {
    name: "Web and Backend",
    skills: [
      "HTML5",
      "CSS3",
      "PHP",
      "React",
      "Next.js",
      "React Native",
      "Vite",
      "Tailwind CSS",
      "Responsive Design",
      "Node.js",
      "Express",
      "NestJS",
      "C#/.NET",
      "REST APIs",
    ],
  },
  {
    name: "E-commerce",
    skills: ["Shopify", "Liquid", "Theme development"],
  },
  {
    name: "Machine Learning and AI",
    skills: [
      "TensorFlow",
      "PyTorch",
      "Transformers (BERT/DistilBERT)",
      "SVM",
      "TF-IDF",
      "ResNet50",
      "SHAP/LIME",
      "YOLO",
      "OpenCV",
    ],
  },
  {
    name: "Cloud and DevOps",
    skills: [
      "Docker",
      "Kubernetes",
      "Nginx",
      "Azure basics",
      "AWS S3",
      "Vercel",
      "CI/CD Pipelines",
      "GitHub Actions",
    ],
  },
  {
    name: "Networking and Security",
    skills: ["Networking fundamentals (Packet Tracer)", "Cryptography basics"],
  },
  {
    name: "Tools",
    skills: [
      "Git",
      "GitHub",
      "npm",
      "pnpm",
      "Selenium",
      "Katalon",
      "Microsoft Office",
    ],
  },
  {
    name: "Operating Systems",
    skills: ["Windows", "Basic Linux / Arch terminal"],
  },
] as const;

export const education = {
  degree: "BSc Computer Science, Software Engineering",
  status: "Fresh Graduate",
  school: "MSA University and University of Greenwich (Double Degree)",
  notes: [
    "Double-degree programme awarding certificates from both MSA University and University of Greenwich.",
  ],
  links: [
    {
      label: "Greenwich degree record",
      href: "https://graduatedocsverifyqr.gre.ac.uk/?reference=93387761-01-7WZS",
    },
  ],
} as const;

export const ieeePaper = {
  title:
    "MediDiagnose: An Explainable AI-Powered Clinical Decision Support System Using Biomedical NLP and Human-in-the-Loop Validation",
  venue: "2026 Intelligent Methods, Systems, and Applications (IMSA)",
  publisher: "IEEE",
  location: "Giza, Egypt",
  grade: "Graduation Project Grade A",
  href: "https://ieeexplore.ieee.org/document/11700368",
  description:
    "MediDiagnose is a full-stack clinical decision support platform that uses a fine-tuned BERT-family model to turn free-text symptom narratives into ranked differential diagnoses. SHAP explanations show why each prediction was made, and a physician review step keeps a human in the loop before any diagnosis is finalized.",
} as const;

export const certifications = [
  {
    name: "Microsoft Azure Fundamentals: Databases, AI and Machine Learning",
    href: "https://learn.microsoft.com/en-gb/users/91759588/credentials/9cf37c0a3a8bb881",
  },
  {
    name: "Cisco Networking Academy: Ethical Hacker (Issued Sep 20, 2026)",
    href: "https://www.credly.com/badges/23539bb5-c7fd-4fd2-ba25-82ca14c80808/public_url",
  },
  {
    name: "Cisco Networking Academy: Networking Courses (Packet Tracer)",
    href: null,
  },
  {
    name: "IBM SkillsBuild: Cybersecurity Fundamentals (Issued Mar 12, 2025)",
    href: "https://www.credly.com/badges/2be288d4-0e2e-4471-a8b8-b301b8ebfcb7",
  },
] as const;

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "C1" },
  { name: "French", level: "A2" },
] as const;

export const featuredProjectIds = [
  "rea-sports",
  "medidiagnose",
  "zero-trust",
  "mitm",
] as const;
