export const profile = {
  name: "Khanchai Khamnong",
  nameTh: "ขรรค์ชัย ขำนอง",
  nickname: "Em",
  role: "Quality Assurance Engineer",
  tagline: "Testing with purpose, building tools that matter.",
  summary:
    "Final-year IT student and fresh graduate-to-be, seeking a first full-time role as QA / Software Tester / Automation Tester. Completed a 4-month cooperative internship as Junior QA at ICONEXT — testing a vehicle data management platform for customers and a customer support system for staff, across Staging Re-Test, Change Request, and UAT phases. Creator of the Chathai testing framework and ISTQB CTFL certified.",
  summaryTh:
    "นิสิตปี 4 สาขาเทคโนโลยีสารสนเทศเพื่ออุตสาหกรรมดิจิทัล กำลังมองหางานแรกในตำแหน่ง QA / Software Tester / Automation Tester ผ่านการฝึกสหกิจ 4 เดือนในตำแหน่ง Junior QA ที่ ICONEXT โดยทดสอบระบบจัดการข้อมูลและดูรายละเอียดของรถยนต์สำหรับลูกค้า และระบบสนับสนุนลูกค้าสำหรับเจ้าหน้าที่ ครอบคลุมทั้ง Staging Re-Test, Change Request และ UAT นอกจากนี้ยังเป็นผู้สร้าง Chathai testing framework และมี ISTQB CTFL Certificate",
  email: "khanchai.k2@gmail.com",
  phone: "0936242491",
  location: "ระยอง, ประเทศไทย",
  github: "https://github.com/K2anC2ai",
  linkedin: "https://www.linkedin.com/in/khanchai-khamnong-b6bb06329/",
  resume: "/docs/CV_Khanchai_Tester.pdf",
  gpa: "3.73",
  toeic: "735",
  university: "Burapha University",
  universityTh: "มหาวิทยาลัยบูรพา",
  major: "Information Technology for Digital Industry",
  majorTh: "เทคโนโลยีสารสนเทศเพื่ออุตสาหกรรมดิจิทัล",
  period: "2022 — Present",
};

export const skills = {
  "Testing & QA": [
    "Manual Testing",
    "Automation Testing",
    "API Testing",
    "Performance Testing",
    "Regression Testing",
    "Exploratory Testing",
    "Test Case Design",
    "Bug Reporting",
    "SDLC / STLC",
  ],
  "Tools & Frameworks": [
    "Cypress",
    "Playwright",
    "Postman",
    "JMeter",
    "Robot Framework",
    "Jira",
    "Trello",
    "Git",
  ],
  "Programming": [
    "JavaScript",
    "TypeScript",
    "Python",
    "HTML",
    "CSS",
    "SQL",
    "Node.js",
  ],
  "Databases": ["MySQL", "SQLite"],
  "Other": ["Figma", "Agile / XP", "System Analysis", "Pair Programming"],
};

export type Project = {
  title: string;
  period: string;
  role: string;
  description: string;
  highlights: string[];
  tech: string[];
  links: { label: string; href: string }[];
  featured?: boolean;
  accent?: string;
  logo?: string;
};

export const projects: Project[] = [
  {
    title: "ICONEXT · Junior QA Cooperative Internship",
    period: "Nov 2025 — Feb 2026 · 4-month Cooperative Education",
    role: "Junior Quality Assurance Officer · Rapid Development Section",
    description:
      "4-month cooperative internship at ICONEXT Co., Ltd., testing a vehicle data management and detail-viewing platform for customers, together with a customer support system for staff. Responsible for test planning, re-testing on staging, Change Request testing, and UAT support across a real production-bound release.",
    highlights: [
      "Staging Re-Test — Customer side: 61 test cases covering vehicle registration, re-contract, service management, account flows, etc.",
      "Staging Re-Test — Staff support side: 106 test cases covering user management, customer search, and password flows",
      "Change Request (CR) testing — 50 cases (customer) + 66 cases (staff) with document updates",
      "UAT Support — 78 cases total (46 customer + 32 staff); prepared training slides & test scripts",
      "Verified results against database logs via SQL; assisted with VM environment setup for testing",
      "Maintained version-controlled test documents and User Manuals after every change request",
      "Reported issues and tracked progress via Trello with the Rapid Development team",
    ],
    tech: [
      "Manual Testing",
      "UAT",
      "SQL Server",
      "SSMS",
      "Postman",
      "Insomnia",
      "Mockoon",
      "Trello",
      "Git",
      "Excel",
    ],
    links: [],
    featured: true,
    accent: "from-emerald-500 to-teal-600",
  },
  {
    title: "Chathai Testing Framework",
    period: "May 2024 — Present",
    role: "Creator · Senior Project",
    logo: "/image.png",
    description:
      "A testing framework that bridges manual testers and automation by transforming Excel-based test cases into runnable Cypress scripts. Published on NPM with CLI, Excel validation, and Electron visual editor.",
    highlights: [
      "Converts Excel test cases → runnable Cypress scripts",
      "Visual test editor built with Electron for non-technical testers",
      "Published as NPM package with CLI interface",
      "Developed with Pair Programming under Extreme Programming (XP) methodology",
      "Has dedicated documentation site",
    ],
    tech: [
      "JavaScript",
      "Node.js",
      "Cypress",
      "Electron",
      "NPM Package",
      "CLI",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/K2anC2ai/Chathai_OnDev" },
      { label: "NPM", href: "https://www.npmjs.com/package/chathai" },
      { label: "Docs", href: "https://docs.chathai.site" },
      { label: "UI Repo", href: "https://github.com/K2anC2ai/chathai-ui" },
    ],
    featured: true,
    accent: "from-orange-500 to-amber-600",
  },
  {
    title: "HelpDesk Node.js Application",
    period: "Jul 2024 — Oct 2024",
    role: "QA Lead · System Analyst · Full-stack Developer",
    description:
      "Full-stack IT support and ticket management web app. Led structured QA process including test planning, execution on Jira, and defect reporting. Also contributed to system design with UML and database modeling.",
    highlights: [
      "Led test planning, execution, and defect reporting on Jira",
      "Designed Use Case, Sequence, and ER diagrams",
      "Role-based access control & ticket lifecycle management",
      "Built internal messaging and knowledge base features",
      "Team of 4 using Agile with Trello & Jira",
    ],
    tech: ["Node.js", "Express", "MySQL", "EJS", "Jira", "SQL"],
    links: [
      { label: "GitHub", href: "https://github.com/K2anC2ai/HelpDeskNodeJS" },
    ],
    featured: true,
    accent: "from-purple-500 to-pink-600",
  },
  {
    title: "Freelance Software Tester",
    period: "Jan 2025 — Present",
    role: "Freelance QA Tester",
    description:
      "QA testing for international e-commerce and retail clients. Executed functional, regression, and exploratory testing across web and mobile. Achieved 1st place in test ranking badge.",
    highlights: [
      "Silpada — Sterling Silver Jewelry (US)",
      "HSE24 — Home Shopping Europe (Germany)",
      "BAUHAUS — Home Improvement Retailer (Europe)",
      "NEUFFER Fenster + Türen — Custom windows & doors (Germany)",
      "Validated account creation, cart, checkout, and payment flows",
      "1st place in tester ranking 🏆",
    ],
    tech: ["Jira", "Agile", "Cross-browser Testing", "Mobile Testing"],
    links: [],
    featured: true,
    accent: "from-amber-500 to-orange-600",
  },
  {
    title: "Cypress E2E — TodoList",
    period: "2024",
    role: "Developer & Tester",
    description:
      "Automated end-to-end tests for a self-built to-do list application. Used to sharpen Cypress fundamentals and test-first practices.",
    highlights: [
      "Full E2E coverage of CRUD operations",
      "Custom commands and fixtures",
    ],
    tech: ["Cypress", "JavaScript"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/K2anC2ai/Cypress_Testing_withMyOwn_TodoList",
      },
    ],
  },
  {
    title: "E-commerce Website (Node.js)",
    period: "2024",
    role: "Full-stack Developer",
    description:
      "Academic e-commerce platform built with Node.js to practice backend patterns and authentication flows.",
    highlights: [
      "Auth, product catalog, shopping cart flows",
      "Used as a testing playground for QA practice",
    ],
    tech: ["Node.js", "Express", "JavaScript"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/K2anC2ai/K2anC2ai-Node-JS--Build-E-commerce-Website",
      },
    ],
  },
  {
    title: "QA Learning Journey",
    period: "2025",
    role: "Self-study",
    description:
      "A personal repo documenting continuous QA learning — notes, exercises, and practice projects toward ISTQB and beyond.",
    highlights: [
      "Structured QA study notes",
      "Practice exercises and reflections",
    ],
    tech: ["Markdown", "Testing Concepts"],
    links: [
      { label: "GitHub", href: "https://github.com/K2anC2ai/qa-learning-journey" },
    ],
  },
];

export type Experience = {
  title: string;
  org: string;
  period: string;
  bullets: string[];
};

export const experiences: Experience[] = [
  {
    title: "Junior QA Officer — Cooperative Internship",
    org: "ICONEXT Co., Ltd. · Rapid Development Section · RS Tower, Bangkok",
    period: "Nov 2025 — Feb 2026 (4 months)",
    bullets: [
      "Tested a vehicle data management & detail-viewing platform for customers, and a customer support system for staff",
      "Performed Re-Testing on Staging: 61 (customer side) + 106 (staff side) test cases",
      "Handled Change Request testing: 50 + 66 cases with document & User Manual updates",
      "Supported UAT with 78 test cases total; prepared training slides and test scripts",
      "Verified data through SQL and API calls (Postman, Insomnia, Mockoon)",
      "Tracked tasks, issues, and version control of test artifacts via Trello and Git",
    ],
  },
  {
    title: "Freelance Software Tester",
    org: "International clients (US / Germany / Europe)",
    period: "Jan 2025 — Present",
    bullets: [
      "Functional, regression, and exploratory testing on web and mobile",
      "Worked with teams at Silpada, HSE24, BAUHAUS, NEUFFER",
      "Reported bugs and tracked defects with clear reproduction steps",
      "Designed reusable test cases across e-commerce flows",
    ],
  },
  {
    title: "Chathai Framework — Creator",
    org: "Senior Project · Burapha University",
    period: "May 2024 — Present",
    bullets: [
      "Built a framework to convert Excel test cases into Cypress scripts",
      "Designed Electron-based visual test editor for non-technical testers",
      "Published the tool as an NPM package",
      "Applied Extreme Programming with pair programming",
    ],
  },
  {
    title: "HelpDesk Application — QA / System Analyst / Developer",
    org: "Team Project · Burapha University",
    period: "Jul 2024 — Oct 2024",
    bullets: [
      "Authored detailed test cases and led manual testing",
      "Validated database integrity using SQL queries",
      "Contributed to system design, use case, and implementation",
      "Tracked tasks and issues via Jira and Trello",
    ],
  },
];

export const certifications = [
  {
    name: "ISTQB Certified Tester — Foundation Level (CTFL v4.0)",
    issuer: "iSQI / ISTQB",
    date: "July 2025",
    id: "25-CTFL 4-264119-12",
    note: "Foundation of my QA mindset — see the Mindset section above.",
    pdf: "/docs/istqb-certificate.pdf",
  },
  {
    name: "The Complete Software Testing Bootcamp",
    issuer: "Udemy",
    date: "—",
    id: "",
  },
];

export type Education = {
  degree: string;
  degreeTh?: string;
  field: string;
  school: string;
  schoolTh?: string;
  period: string;
  gpa?: string;
  honors?: string;
  note?: string;
};

export const education: Education[] = [
  {
    degree: "Bachelor of Science",
    degreeTh: "วิทยาศาสตรบัณฑิต",
    field: "Information Technology for Digital Industry",
    school: "Burapha University",
    schoolTh: "มหาวิทยาลัยบูรพา",
    period: "2022 — 2026",
    gpa: "3.73",
    honors: "First-Class Honors",
    note: "Graduation status pending official confirmation from university",
  },
  {
    degree: "High School Diploma",
    field: "Science & Mathematics Program",
    school: "Suntornphu Phittaya School",
    schoolTh: "โรงเรียนสุนทรภู่พิทยา",
    period: "2015 — 2021",
  },
];
