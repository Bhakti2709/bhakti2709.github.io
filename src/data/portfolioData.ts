export type ProjectCategory =
  | "All"
  | "Geometry & Vision"
  | "ML & Data"
  | "Backend & Systems"
  | "Hardware & PCB";

export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  badge: string;
  metric: string;
  image: string;
  imageAlt: string;
  summary: string;
  architecture: string[];
  stack: string[];
  github: string;
  liveUrl?: string;
}

export interface ResearchItem {
  role: string;
  org: string;
  advisor?: string;
  period: string;
  tag: string;
  highlights: string[];
}

export interface AwardItem {
  title: string;
  org: string;
  detail: string;
  year: string;
  featured?: boolean;
}

export const PROFILE = {
  name: "Bhakti Ajay Kadam",
  monogram: "BK",
  role: "Software, Computational Geometry & ML Engineer",
  university: "Sanjivani University, Kopargaon",
  degree: "B.Tech in Computer Science & Engineering (2024–2028)",
  cgpa: "7.95 / 10",
  cgpaScope: "Official Sem I–IV Transcript",
  email: "kadambhakti2709@gmail.com",
  github: "https://github.com/Bhakti2709",
  linkedin: "https://www.linkedin.com/in/bhakti-kadam-6852ba326/",
  cvUrl: "./Bhakti_Kadam_CV_2026.pdf",
  location: "Kopargaon / Pune, Maharashtra, India",
};

export const KPI_STRIP = [
  { value: "7.95 / 10", label: "B.Tech CSE CGPA", sub: "SSC 90.20% · All >= 60%" },
  { value: "Top 6 / 556", label: "HACK CORE 2026", sub: "IIT Ropar x Syngenta x Google" },
  { value: "Top 10 / 2,443", label: "AAKRUTI 2026", sub: "Dassault Systemes Pune Finale" },
  { value: "1 of 40", label: "CREST CHIP FORGE", sub: "BITS Pilani Cleanroom Cohort" },
  { value: "NCRA + KAUST", label: "Active R&D Tracks", sub: "GMRT Radio & LIG Sensors" },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "lasernest-ai",
    title: "LaserNest AI",
    tagline: "Camera-calibrated 2D remnant mapping & polygon CAD nesting engine",
    category: "Geometry & Vision",
    badge: "Live Pages Demo",
    metric: "OpenCV + Shapely GA/SA + Layered DXF",
    image: "./images/lasernest_nesting_run.jpg",
    imageAlt: "LaserNest AI 2D polygon packing output with L-brackets, plates, and exclusion zones",
    summary:
      "Built an automated industrial laser-cutting workflow that detects irregular scrap sheets and interior voids via classical OpenCV computer vision, scales pixel contours to exact millimeters, and packs multi-part polygons cleanly into remnants.",
    architecture: [
      "Pixel-to-millimetre perspective calibration and contour/hole extraction without deep-learning black boxes.",
      "Hybrid Shapely packing optimizer combining Bottom-Left Fill, Genetic Algorithm search, and Simulated Annealing.",
      "FastAPI + React + PostgreSQL backend exporting layered manufacturing DXF files and automated PDF yield/scrap reports.",
    ],
    stack: ["Python", "OpenCV", "Shapely", "Genetic Algorithm", "FastAPI", "React", "PostgreSQL", "DXF"],
    github: "https://github.com/Bhakti2709/Nesting.AI",
    liveUrl: "https://bhakti2709.github.io/Nesting.AI/",
  },
  {
    slug: "agriattribute-ai",
    title: "AgriAttribute AI",
    tagline: "Counterfactual crop yield attribution & ROI engine with CI verification",
    category: "ML & Data",
    badge: "HACK CORE '26 Top 6",
    metric: "Top 6 of 556 · 18 Automated CI Tests",
    image: "./images/agriattribute_live_app.jpg",
    imageAlt: "AgriAttribute AI Streamlit interface predicting counterfactual ROI and field readiness",
    summary:
      "Developed during the 36-hour HACK CORE 2026 sprint at IIT Ropar (ANNAM.AI x Syngenta x Google) to quantify biological input ROI per farm before field application using soil, weather, and market datasets.",
    architecture: [
      "Designed Supabase Postgres pipelines integrating Soil Health Card chemistry, weather APIs, and Agmarknet/CACP pricing.",
      "Trained XGBoost attribution models paired with SHAP interpretability and uncertainty bounds per crop belt.",
      "Shipped containerized Docker builds and an 18-test GitHub Actions pytest suite for automated regression checks.",
    ],
    stack: ["Python", "XGBoost", "SHAP", "Supabase", "Docker", "GitHub Actions", "Streamlit", "Pytest"],
    github: "https://github.com/Bhakti2709/hack-core-ps07-agriattribute",
    liveUrl: "https://agriattribute-ha097.streamlit.app",
  },
  {
    slug: "aquasentinel",
    title: "AquaSentinel",
    tagline: "Autonomous bridge-pier river pollution sentinel — Electronics & PCB Lead",
    category: "Hardware & PCB",
    badge: "AAKRUTI '26 National Award",
    metric: "India Top 10 of 2,443 · Encouragement Award",
    image: "./images/aquasentinel_finale_stage.jpg",
    imageAlt: "Bhakti Kadam presenting AquaSentinel on the Dassault Systemes AAKRUTI India Geo Finale stage in Pune",
    summary:
      "Served as Electronics Lead and India Finale main-stage presenter for Team Sanjivani Hero's Journey (AG26-1500$41) at Dassault Systemes' AAKRUTI 2026 in Pune.",
    architecture: [
      "Designed the custom CNC-milled KiCad sensor-hub PCB integrating 7 water/air/telemetry channels inside bay LD-S08.",
      "Co-designed power budgets, cable harness constraints, and enclosure geometry collaboratively inside 3DEXPERIENCE & SOLIDWORKS.",
      "Delivered the live 1:5 physical prototype hardware walkthrough before the national jury in Pune.",
    ],
    stack: ["KiCad PCB", "3DEXPERIENCE", "SOLIDWORKS", "ESP32", "7-Sensor Telemetry", "Hardware Bring-Up"],
    github: "https://github.com/Bhakti2709/AquaSentinel",
    liveUrl: "https://soham0777.github.io/AquaSentinel/",
  },
  {
    slug: "order-to-audit",
    title: "Order-to-Audit ERP",
    tagline: "Audit-safe manufacturing, raw-material stock ledger & GST billing backend",
    category: "Backend & Systems",
    badge: "Zero-ORM SQLite Engine",
    metric: "RBAC Verified · Append-Only Ledger",
    image: "./images/order_to_audit_dashboard.jpg",
    imageAlt: "Order-to-Audit manufacturing dashboard showing variance alerts and live stock levels",
    summary:
      "Engineered a fault-tolerant order, production batch costing, stock variance, and GST invoice verification application built with pure Python standard library and transactional SQLite.",
    architecture: [
      "Enforced append-only inventory movements preventing post-dispatch stock drift or silent ledger edits.",
      "Added automated unit-cost computation across raw ingredients, packaging BOMs, and outstanding customer dues.",
      "Covered role-based access control (RBAC) and workflow state transitions with automated verification suites.",
    ],
    stack: ["Python", "SQLite", "RBAC", "Transactional SQL", "GST Billing", "Pytest"],
    github: "https://github.com/Bhakti2709/order-to-audit",
  },
  {
    slug: "cims-portal",
    title: "University Internship Portal (CIMS)",
    tagline: "Multi-role Training & Placement lifecycle system in Java & relational SQL",
    category: "Backend & Systems",
    badge: "DBMS Architecture",
    metric: "Admin + Faculty + Student RBAC",
    image: "./images/cims_admin_dashboard.jpg",
    imageAlt: "CIMS administrator analytics dashboard tracking student applications and approvals",
    summary:
      "Built an end-to-end university placement and internship tracking platform separating administrator approvals, faculty mentor evaluations, company postings, and immutable audit logs.",
    architecture: [
      "Modeled normalized relational schemas covering student eligibility, company drives, interviews, and faculty sign-offs.",
      "Implemented structured status workflows, audit log trails, and role-scoped portal views.",
    ],
    stack: ["Spring Boot", "Java 17", "React", "MySQL", "GitHub Actions CI", "RBAC"],
    github: "https://github.com/Bhakti2709/cims-internship-portal",
  },
  {
    slug: "margadarshak-ai",
    title: "Margadarshak AI",
    tagline: "Offline-first trilingual (EN / HI / MR) voice-guided form-filling PWA",
    category: "ML & Data",
    badge: "Offline PWA",
    metric: "English · हिंदी · मराठी Voice",
    image: "./images/margadarshak_home.jpg",
    imageAlt: "Margadarshak AI multilingual voice form assistant progressive web app",
    summary:
      "Created an accessible progressive web application enabling citizen form completion through offline-cached local storage and Web Speech API prompts in English, Hindi, and Marathi.",
    architecture: [
      "Zero-backend offline state persistence using browser storage so rural users never lose form progress on weak connectivity.",
      "Step-by-step multilingual voice prompting paired with visual document scan guidance.",
    ],
    stack: ["PWA", "Web Speech API", "JavaScript", "HTML5/CSS3", "Multilingual UX"],
    github: "https://github.com/Bhakti2709/margadarshak-ai",
    liveUrl: "https://bhakti2709.github.io/margadarshak-ai/",
  },
];

export const RESEARCH_TIMELINE: ResearchItem[] = [
  {
    role: "Student Researcher — Laser-Induced Graphene (LIG) Flexible Sensors",
    org: "Sanjivani University · Collaborative Sample Characterization for KAUST",
    advisor: "Mentor: Dr. Geetanjali Deokar",
    period: "Jun 2026 – Present",
    tag: "Materials & Spectra",
    highlights: [
      "Analyzed Raman spectroscopy curves (D, G, 2D bands) for laser-written Kapton graphene films exhibiting ~30 ohm/sq sheet resistance.",
      "Prepared and dispatched characterized LIG sensor samples to KAUST for collaborative characterization studies.",
    ],
  },
  {
    role: "Student Participant — Radio Antenna Instrumentation Project",
    org: "NCRA-TIFR (Giant Metrewave Radio Telescope, Pune)",
    advisor: "Advisor: Dr. Sougata Chatterjee",
    period: "May 2026 – Present",
    tag: "Radio Astrophysics",
    highlights: [
      "Contributing to radio-antenna instrumentation studies connected to the GMRT engineering workflow.",
      "Coordinated an academic technical research visit for 10 engineering students to NCRA-TIFR facilities.",
    ],
  },
  {
    role: "Selected Cleanroom Participant — CREST CHIP FORGE 2026",
    org: "BITS Pilani, Hyderabad Campus",
    period: "29 Jun – 10 Jul 2026",
    tag: "1 of 40 Nationwide",
    highlights: [
      "Completed intensive hands-on cleanroom semiconductor fabrication, photolithography, thin-film processing, and chip packaging modules.",
    ],
  },
  {
    role: "Campus Automatic Weather Station Deployment",
    org: "WeatherCast Solutions (IIT Bombay SINE Partner)",
    period: "Jul 2025",
    tag: "Field Telemetry",
    highlights: [
      "Assisted sensor calibration, campus deployment, and environmental time-series verification alongside domain mentors.",
    ],
  },
];

export const AWARDS: AwardItem[] = [
  {
    title: "National Top 10 (of 2,443 Teams) & Encouragement Award",
    org: "Dassault Systemes AAKRUTI 2026 — India Geo Finale, Pune",
    detail: "AquaSentinel · Electronics & 3DEXPERIENCE Lead (Team AG26-1500$41)",
    year: "Nov 2026",
    featured: true,
  },
  {
    title: "National Finalist — Top 6 (of 556 Applications)",
    org: "HACK CORE 2026 · ANNAM.AI (IIT Ropar) x Syngenta x Google",
    detail: "AgriAttribute AI · 36-hour build sprint on campus at IIT Ropar",
    year: "Sep 2026",
    featured: true,
  },
  {
    title: "1 of 40 Selected Nationwide — Semiconductor Cleanroom Track",
    org: "CREST CHIP FORGE 2026 · BITS Pilani, Hyderabad",
    detail: "Photolithography, device fabrication & IC packaging",
    year: "Jul 2026",
  },
  {
    title: "2nd Prize (WireWizards) & 3rd Prize (Designathon)",
    org: "Prometeo '26 · IIT Jodhpur Technical Fest",
    detail: "Hardware interfacing & rapid engineering design challenges",
    year: "Jan 2026",
  },
];

export const CERTIFICATIONS = [
  { name: "The Joy of Computing using Python (Elite)", issuer: "NPTEL · IIT Madras" },
  { name: "Artificial Intelligence for Management (Elite)", issuer: "NPTEL · IIT Madras" },
  { name: "Learning Analytics Tools", issuer: "IIT Bombay" },
  { name: "Exploratory Data Analysis Level 2", issuer: "Accenture" },
  { name: "Digital 101", issuer: "NASSCOM FutureSkills Prime" },
  { name: "MongoDB Developer, Atlas Search & Transactions (8 Badges)", issuer: "MongoDB University" },
];

export const SKILL_GROUPS = [
  {
    title: "Algorithms & Computational Geometry",
    items: ["Python", "C++", "Java", "OpenCV", "Shapely", "Polygon Nesting (GA + SA)", "DXF Export", "Pytest"],
  },
  {
    title: "Backend, Databases & DevOps",
    items: ["FastAPI", "PostgreSQL", "SQLite", "Supabase", "Docker", "GitHub Actions CI", "React", "TypeScript"],
  },
  {
    title: "Machine Learning & Analytics",
    items: ["XGBoost", "SHAP Explainability", "scikit-learn", "Raman Spectrum Analysis", "Pandas", "Streamlit"],
  },
  {
    title: "Electronics, Cleanroom & CAD",
    items: ["KiCad PCB", "3DEXPERIENCE Platform", "SOLIDWORKS Workflow", "Cleanroom Lithography", "ESP32 & Sensors"],
  },
];
