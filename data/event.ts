export interface Milestone {
  step: string;
  dateTime: string;
  title: string;
  phase: "Online Preliminaries" | "Offline Finals";
  description: string;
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

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactPerson {
  name: string;
  role: string;
  phone: string;
  email: string;
}

export const EVENT_INFO = {
  title: "Quantum-Learn-A-Thon",
  subtitle: "Organized by Tech Research Club (TRC)",
  sponsorLine: "Organized by Tech Research Club (TRC) · Sponsored by Intrino",
  intro:
    "A two-day college hackathon bringing student builders together to solve practical problems across digital technology, software engineering, and interactive systems.",
  officialDescription:
    "Step into the fascinating world of quantum computing and explore its concepts through hands-on experimentation! Team up with others to build interactive quantum simulations, design circuits, and discover what you can create with quantum technology!",
  highlights: [
    { label: "Format", value: "2-Stage Event (Online Preliminaries + Offline Finals)" },
    { label: "Schedule & Venue", value: "14th Online · 15th Offline at VIT Chennai" },
    { label: "Team Size", value: "3–4 members per team" },
    { label: "Industry Partner", value: "Intrino (www.intrinotech.in)" },
  ],
  objectives: [
    "Provide students with a structured platform to build working solutions from ideation through evaluation.",
    "Bridge classroom concepts with practical industry problem-solving across software, 3D, IoT, and intelligent systems.",
    "Recognise top-performing student teams with cash prizes and an internship opportunity with Intrino.",
  ],
};

export const EVENT_MILESTONES: Milestone[] = [
  {
    step: "01",
    dateTime: "14th – 8:00 AM",
    title: "Online Event Starts",
    phase: "Online Preliminaries",
    description: "Online preliminary round begins for all registered teams.",
  },
  {
    step: "02",
    dateTime: "14th – 4:00 PM",
    title: "Online Preliminary Round Ends",
    phase: "Online Preliminaries",
    description: "Submission window closes for Round 1 evaluations.",
  },
  {
    step: "03",
    dateTime: "14th – Midnight",
    title: "Shortlisted Teams Announced",
    phase: "Online Preliminaries",
    description: "Results announced for teams shortlisted for the offline hackathon.",
  },
  {
    step: "04",
    dateTime: "15th – 10:00 AM",
    title: "Offline Final Round Starts",
    phase: "Offline Finals",
    description: "Shortlisted teams report to VIT Chennai for the in-person final round.",
  },
  {
    step: "05",
    dateTime: "15th – 2:00 PM",
    title: "Final Results Announced",
    phase: "Offline Finals",
    description: "Final evaluation concludes and winners are announced.",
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

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "How is the hackathon structured?",
    answer:
      "The event runs across two stages: an online preliminary round on the 14th (8:00 AM to 4:00 PM, with Round 2 shortlists announced at midnight) followed by an offline final round at VIT Chennai on the 15th (10:00 AM to 2:00 PM).",
  },
  {
    id: "faq-2",
    question: "How many members can be in a team?",
    answer:
      "Each team can have up to 3–4 members. Details on team registration and submission links are handled in the Registration section.",
  },
  {
    id: "faq-3",
    question: "When will shortlisted teams for Round 2 be displayed?",
    answer:
      "Teams shortlisted for the offline final round will be announced on the 14th at Midnight and listed in the Leaderboard section on this page.",
  },
  {
    id: "faq-4",
    question: "Where is the offline round held, and where will official rules be shared?",
    answer:
      "The offline final round on the 15th will be held at VIT Chennai. [Official event rules and campus reporting instructions will be updated here once confirmed by the organisers.]",
  },
];

export const POINT_OF_CONTACT: ContactPerson[] = [
  {
    name: "Hemeshwar",
    role: "Event Coordinator",
    phone: "[Phone number to be updated]",
    email: "[Email address to be updated]",
  },
  {
    name: "Dinesh",
    role: "Event Coordinator",
    phone: "[Phone number to be updated]",
    email: "[Email address to be updated]",
  },
];
