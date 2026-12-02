import { asset } from "@/lib/asset";

export interface CompanyService {
  number: string;
  title: string;
  description: string;
}

export interface TechEcosystemItem {
  name: string;
  summary: string;
}

export interface FocusArea {
  title: string;
  description: string;
  /** COMPANY_SERVICES numbers that belong to this area (each service appears once). */
  services: string[];
}

export interface CompanyVisual {
  src: string;
  caption: string;
  category: string;
}

export const COMPANY_OVERVIEW = {
  name: "Intrino",
  locations: "Chennai | Bengaluru",
  website: "https://www.intrinotech.in",
  websiteLabel: "www.intrinotech.in",
  tagline: "Turning physical worlds into intelligent, interactive experiences.",
  pillars: [
    "Industry 4.0",
    "Digital Twins",
    "Immersive Technologies",
    "Smart Engineering",
  ],
  highlights: [
    { value: "6000+", label: "tech graduates professionally trained" },
    { value: "70+", label: "founders & CEOs connected with" },
    { value: "GITEX 2024", label: "showcased in Dubai with StartupTN" },
    { value: "Unreal Engine", label: "authorised instructor" },
  ],
  headline: "Technology that connects the physical and digital worlds",
  paragraphs: [
    "Intrino helps organisations and institutions adopt Industry 4.0, Digital Twin, immersive and intelligent digital solutions to design, operate, monitor, train and interact with physical environments.",
    "We combine 3D technologies, AR/VR, IoT, cloud, visualisation and software engineering, starting from the real-world environment, the operational need and the user, and turning them into interactive digital experiences. From plants and laboratories to campuses, real estate and healthcare, we connect the physical and digital worlds.",
  ],
  vision:
    "To make advanced Industry 4.0 technologies practical, accessible and impactful for organisations across industries.",
  mission:
    "To deliver innovative solutions that let organisations visualise, simulate, monitor, train, analyse and interact with real-world environments digitally.",
  closingNote:
    "We don’t just build technology. We build experiences that connect the physical and digital worlds.",
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    title: "Digital Twin & Smart Environments",
    description:
      "Interactive digital replicas of assets, facilities and campuses, bringing together 3D models, connected sensor data, dashboards, remote monitoring and data-driven insight.",
    services: ["01", "05", "06", "07"],
  },
  {
    title: "Immersive AR / VR / XR",
    description:
      "Virtual training and simulation, SOP and safety learning, equipment familiarisation, walkthroughs, virtual demonstrations and educational simulations that go beyond the screen.",
    services: ["02", "03", "04", "08"],
  },
  {
    title: "Industrial & Engineering Solutions",
    description:
      "Visualise → Simulate → Train → Monitor → Analyse → Improve: understand an environment digitally before changing it in the physical world.",
    services: ["09", "10"],
  },
];

export const COMPANY_SERVICES: CompanyService[] = [
  {
    number: "01",
    title: "Digital Twin Development",
    description:
      "Interactive replicas of assets, facilities and environments for monitoring and decisions.",
  },
  {
    number: "02",
    title: "AR / VR & Immersive Solutions",
    description:
      "Custom applications for training, education, demonstrations and simulation.",
  },
  {
    number: "03",
    title: "Industrial Metaverse",
    description:
      "Interactive 3D spaces for remote collaboration, maintenance and engineering.",
  },
  {
    number: "04",
    title: "3D Visualisation & Experiences",
    description:
      "High-quality 3D environments, product visualisation and spatial walkthroughs.",
  },
  {
    number: "05",
    title: "IoT & Cloud-Connected Monitoring",
    description:
      "Sensors and devices integrated with digital platforms to monitor assets.",
  },
  {
    number: "06",
    title: "Smart Facility & Asset Monitoring",
    description:
      "Centralised visibility into assets, environmental parameters and operations.",
  },
  {
    number: "07",
    title: "AI-Enabled Solutions",
    description:
      "Intelligent software for monitoring, analysis, automation and decision support.",
  },
  {
    number: "08",
    title: "STEM & Immersive Tech Training",
    description:
      "Technology-driven learning for schools, colleges, universities and professionals.",
  },
  {
    number: "09",
    title: "Engineering & Simulation",
    description:
      "Digital environments for engineering visualisation, process understanding and training.",
  },
  {
    number: "10",
    title: "Customised Technology Solutions",
    description:
      "End-to-end solutions shaped around each client’s specific requirements.",
  },
];

export const TECHNOLOGY_ECOSYSTEM: TechEcosystemItem[] = [
  {
    name: "Digital Twins",
    summary: "Interactive digital replicas connecting physical assets and live operations.",
  },
  {
    name: "3D & Spatial",
    summary: "High-quality 3D environments, spatial walkthroughs and product visualisation.",
  },
  {
    name: "AR / VR / XR",
    summary: "Immersive virtual training, SOP simulations and interactive demonstrations.",
  },
  {
    name: "IoT & Sensors",
    summary: "Connected sensors and devices feeding live operational data.",
  },
  {
    name: "Cloud",
    summary: "Scalable cloud platforms unifying distributed assets and remote access.",
  },
  {
    name: "AI & Data",
    summary: "Intelligent analysis, automation and data-driven decision support.",
  },
  {
    name: "Dashboards",
    summary: "Centralised operational visibility across assets and environmental parameters.",
  },
];

export const TRAINING_STEPS = [
  { step: "1", title: "Explore", detail: "Understand the environment through interactive 3D." },
  { step: "2", title: "Experience", detail: "Interact with equipment, spaces and scenarios." },
  { step: "3", title: "Practice", detail: "Perform activities in a controlled, risk-free setting." },
  { step: "4", title: "Assess", detail: "Evaluate understanding with structured assessments." },
  { step: "5", title: "Improve", detail: "Spot gaps and repeat until competency is reached." },
];

export const SMART_LABS_INTRO =
  "We help institutions plan, equip and run technology-enabled laboratories, from first consultation to long-term support.";

export const SMART_LAB_STEPS = [
  { step: "1", title: "Consultation", detail: "Goals, needs and objectives" },
  { step: "2", title: "Location & Space", detail: "Safety norms, future expansion" },
  { step: "3", title: "Custom Plan", detail: "Design, equipment, compliance" },
  { step: "4", title: "Lab Design", detail: "Layout, work area, safety zones" },
  { step: "5", title: "Equipment", detail: "Right tools, future-ready" },
  { step: "6", title: "Training & Support", detail: "Faculty, students, upkeep" },
];

export const SMART_LAB_DOMAINS = [
  "AI & ML",
  "Robotics",
  "IoT",
  "AR / VR",
  "Digital Twin",
  "3D Design",
  "Embedded Systems",
  "Industry 4.0",
  "Simulation",
];

export const INDUSTRIES_SERVED = [
  { name: "Manufacturing", detail: "Digital Twins, plant visualisation, safety training" },
  { name: "Engineering", detail: "Simulation and interactive technical apps" },
  { name: "Education", detail: "STEM labs, VR training, smart classrooms" },
  { name: "Real Estate", detail: "3D property views and walkthroughs" },
  { name: "Healthcare", detail: "Immersive learning and visualisation" },
  { name: "Architecture", detail: "Interactive spaces and design review" },
  { name: "Corporate Training", detail: "Simulations, assessments, custom LMS" },
  { name: "Tourism & Culture", detail: "Virtual tours of places and heritage" },
];

export const CLIENTS_AND_COMMUNITIES = [
  "Sony Music",
  "Murugappa",
  "BMW",
  "Doosan",
  "Titan Company",
  "Rane",
  "CAT",
  "Uno Minda",
];

export const TEAM_ALUMNI = [
  "IIT Delhi",
  "Anna University",
  "Madras Institute Of Technology",
  "Monolith",
  "NIELIT Calicut",
  "SRM University",
];

export const SOFTWARE_STACK = [
  "Unreal Engine",
  "Blender",
  "Unity",
  "Maya",
  "Oculus",
  "SteamVR",
  "Vuforia",
  "ZBrush",
  "Autodesk 3ds Max",
];

export const COMPANY_APPROACH = [
  "Understand",
  "Design",
  "Develop",
  "Deploy",
  "Train",
  "Support & Evolve",
];

export const COMPANY_VISUALS: CompanyVisual[] = [
  {
    src: asset("/images/intrino/warehouse-vr.jpg"),
    caption: "Warehouse safety & SOP training in VR",
    category: "Experiences We Have Built",
  },
  {
    src: asset("/images/intrino/construction-sim.jpg"),
    caption: "Construction-site simulation",
    category: "Experiences We Have Built",
  },
  {
    src: asset("/images/intrino/virtual-classroom.jpg"),
    caption: "Virtual smart classroom",
    category: "Experiences We Have Built",
  },
  {
    src: asset("/images/intrino/experiential-training.jpg"),
    caption: "Experiential training environment",
    category: "Training & MetaLearning",
  },
  {
    src: asset("/images/intrino/safety-simulation.jpg"),
    caption: "Hands-on safety simulation",
    category: "Training & MetaLearning",
  },
  {
    src: asset("/images/intrino/gitex-2024.jpg"),
    caption: "GITEX Global 2024, Dubai – StartupTN",
    category: "On The Ground",
  },
  {
    src: asset("/images/intrino/industry-expo.jpg"),
    caption: "Industry expo demonstrations",
    category: "On The Ground",
  },
  {
    src: asset("/images/intrino/faculty-workshop.jpg"),
    caption: "AR/VR workshop for faculty",
    category: "On The Ground",
  },
  {
    src: asset("/images/intrino/workshop-inauguration.jpg"),
    caption: "Workshop inauguration",
    category: "On The Ground",
  },
  {
    src: asset("/images/intrino/hands-on-session.jpg"),
    caption: "Hands-on VR session",
    category: "On The Ground",
  },
  {
    src: asset("/images/intrino/yaskawa-visit.jpg"),
    caption: "Yaskawa India visit",
    category: "Industry Connect",
  },
  {
    src: asset("/images/intrino/dpiit-connect.jpg"),
    caption: "DPIIT Connect with StartupTN",
    category: "Recognition",
  },
  {
    src: asset("/images/intrino/press-coverage.jpg"),
    caption: "Press coverage",
    category: "Recognition",
  },
];

export const CLIENT_LOGOS = [
  { name: "Sony Music", src: asset("/images/intrino/clients/sony-music.jpg") },
  { name: "Murugappa", src: asset("/images/intrino/clients/murugappa.jpg") },
  { name: "BMW", src: asset("/images/intrino/clients/bmw.jpg") },
  { name: "Doosan", src: asset("/images/intrino/clients/doosan.jpg") },
  { name: "Titan Company", src: asset("/images/intrino/clients/titan.jpg") },
  { name: "Rane", src: asset("/images/intrino/clients/rane.jpg") },
  { name: "CAT", src: asset("/images/intrino/clients/cat.jpg") },
  { name: "Uno Minda", src: asset("/images/intrino/clients/uno-minda.jpg") },
];

export const COMPANY_CTA = {
  title: "Let’s build the digital future together.",
  traits: ["Customised", "Cross-domain", "Experiential", "Scalable", "End-to-end support, from consultation to training"],
};
