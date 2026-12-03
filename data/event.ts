export interface Milestone {
  step: string;
  dateTime: string;
  title: string;
  phase: "Registration" | "Online Preliminaries" | "Offline Finals";
  description: string;
  /** Exact moment of the milestone (IST). Drives the live roadmap. */
  at: string;
}

export interface PrizeTier {
  rank: string;
  reward: string;
  detail: string;
}

export interface ShortlistedTeam {
  teamName: string;
  collegeName: string;
}

export interface ContactPerson {
  name: string;
  role: string;
  phone: string;
}

export const EVENT_INFO = {
  title: "Quantum-Learn-A-Thon",
  subtitle: "School of Computer Science and Engineering, VIT Chennai",
  organizer: "School of Computer Science and Engineering (SCOPE), VIT Chennai",
  collaborator: "Tech Researchers Club (TRC), VIT Chennai",
  sponsor: "Intrino",
  sponsorLine:
    "An event by the School of Computer Science and Engineering (SCOPE), VIT Chennai, in collaboration with Tech Researchers Club (TRC), VIT Chennai · Sponsored by Intrino",
  intro:
    "A two-day, two-round hackathon, open to college students of any year, where teams turn hard quantum ideas, from qubits and teleportation to post-quantum cryptography, into interactive visual experiences anyone can learn from.",
  officialDescription:
    "Step into the fascinating world of quantum computing and explore its concepts through hands-on experimentation! Team up with others to build interactive quantum simulations, design circuits, and discover what you can create with quantum technology!",
  highlights: [
    { label: "Format", value: "2-Stage Event (Online Preliminaries + Offline Finals)" },
    { label: "Schedule & Venue", value: "14th Online · 15th Offline at VIT Chennai" },
    { label: "Team Size", value: "3–4 members per team" },
    { label: "Industry Partner", value: "Intrino (www.intrinotech.in)" },
  ],
  objectives: [
    "Make quantum computing approachable by turning abstract concepts into interactive, visual tutorials and simulations.",
    "Give student teams a structured path from idea to working prototype across an online preliminary and an offline final.",
    "Recognise top-performing teams with cash prizes and an internship opportunity with Intrino.",
  ],
};

export const EVENT_MILESTONES: Milestone[] = [
  {
    step: "00",
    dateTime: "11 Dec · 11:59 PM",
    title: "Registration Closes",
    phase: "Registration",
    description: "Last moment to register on Eventshub and submit your team form.",
    at: "2026-12-11T23:59:00+05:30",
  },
  {
    step: "01",
    dateTime: "14 Dec · 8:00 AM",
    title: "Online Event Starts",
    phase: "Online Preliminaries",
    description: "Online preliminary round begins for all registered teams.",
    at: "2026-12-14T08:00:00+05:30",
  },
  {
    step: "02",
    dateTime: "14 Dec · 4:00 PM",
    title: "Online Preliminary Round Ends",
    phase: "Online Preliminaries",
    description: "Submission window closes for Round 1 evaluations.",
    at: "2026-12-14T16:00:00+05:30",
  },
  {
    step: "03",
    dateTime: "14 Dec · Midnight",
    title: "Shortlisted Teams Announced",
    phase: "Online Preliminaries",
    description: "The top 10 teams shortlisted for the offline finals are announced.",
    at: "2026-12-15T00:00:00+05:30",
  },
  {
    step: "04",
    dateTime: "15 Dec · 10:00 AM",
    title: "Offline Final Round Starts",
    phase: "Offline Finals",
    description: "Shortlisted teams report to VIT Chennai for the in-person final round.",
    at: "2026-12-15T10:00:00+05:30",
  },
  {
    step: "05",
    dateTime: "15 Dec · 2:00 PM",
    title: "Final Results Announced",
    phase: "Offline Finals",
    description: "Final evaluation concludes and winners are announced.",
    at: "2026-12-15T14:00:00+05:30",
  },
];

export const PRIZE_TIERS: PrizeTier[] = [
  {
    rank: "1st Place – Winning Team",
    reward: "Internship opportunity",
    detail: "Internship opportunity with Intrino.",
  },
  {
    rank: "1st Runner-up",
    reward: "Cash prize",
    detail: "Cash prize awarded to the second-place team.",
  },
  {
    rank: "2nd Runner-up",
    reward: "Cash prize",
    detail: "Cash prize awarded to the third-place team.",
  },
];

export const SHORTLISTED_TEAMS: ShortlistedTeam[] = [];

export const POINT_OF_CONTACT: ContactPerson[] = [
  {
    name: "Hemeshwar",
    role: "Event Coordinator",
    phone: "7200059116",
  },
  {
    name: "Dhinesh",
    role: "Event Coordinator",
    phone: "8608928695",
  },
];

export interface FacultyCoordinator {
  name: string;
  school: string;
}

export const FACULTY_COORDINATORS: FacultyCoordinator[] = [
  { name: "Dr. D Jeya Mala", school: "SCOPE" },
  { name: "Dr. Christopher Columbus C", school: "SCOPE" },
  { name: "Dr. Palani Thanaraj K", school: "SCOPE" },
];
