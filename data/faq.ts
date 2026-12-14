/**
 * FAQ written from a participant's point of view.
 *
 * `answer: null` = question students will ask but the organisers haven't
 * confirmed yet. Those items are kept here (so nothing is forgotten) but are
 * NOT shown on the site until an answer is filled in.
 */

export type FaqCategory = "registration" | "building" | "rounds" | "finals" | "prizes";

export interface FaqEntry {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string | null;
}

export const FAQ_CATEGORIES: { id: FaqCategory; label: string; blurb: string }[] = [
  { id: "registration", label: "Registration & teams", blurb: "Eligibility, fees, team rules" },
  { id: "building", label: "Tracks & building", blurb: "What to build and with what" },
  { id: "rounds", label: "Rounds & judging", blurb: "Submissions, scoring, shortlist" },
  { id: "finals", label: "Finals day", blurb: "Venue, timings, what to bring" },
  { id: "prizes", label: "Prizes & perks", blurb: "Rewards, certificates, help" },
];

export const FAQ: FaqEntry[] = [
  /* ── Registration & teams ─────────────────────────────── */
  {
    id: "who-can-join",
    category: "registration",
    question: "Who can participate? Is it only for VIT students?",
    answer:
      "Any college student, from any college and any year of study.",
  },
  {
    id: "how-to-register",
    category: "registration",
    question: "How do I register my team?",
    answer:
      "Two steps. First, every member registers and pays on the official VIT Eventshub portal and saves a screenshot of the payment receipt with the transaction ID visible. Then one member fills the team registration form on this site and uploads each member's receipt.",
  },
  {
    id: "team-size",
    category: "registration",
    question: "Can I take part solo or as a pair?",
    answer: "No. Every team must have 3 or 4 members, so solo participants and two-member teams can't register.",
  },
  {
    id: "everyone-pays",
    category: "registration",
    question: "Does every team member need to register on Eventshub?",
    answer: "Yes. Each member registers on Eventshub individually, and the team form asks for every member's own payment receipt.",
  },
  {
    id: "fee",
    category: "registration",
    question: "How much is the registration fee?",
    answer:
      "₹100 per person, paid on VIT Eventshub. That's ₹300 for a 3-member team or ₹400 for a 4-member team.",
  },
  {
    id: "deadline",
    category: "registration",
    question: "What is the last date to register?",
    answer:
      "11 December 2026 at 11:59 PM IST, three days before the online round on 14 December. The Roadmap section counts down to it live.",
  },
  {
    id: "mixed-teams",
    category: "registration",
    question: "Can my teammates be from a different college, department or year?",
    answer:
      "All members must be from the same college, but they can be from different years and departments.",
  },
  {
    id: "form-checklist",
    category: "registration",
    question: "What do I need ready before filling the team form?",
    answer:
      "Your team name, university name, each member's full name, phone number and email, each member's Eventshub receipt screenshot (PNG, JPG or PDF) and the link to a public GitHub repository your team will use for the hackathon.",
  },
  {
    id: "after-submit",
    category: "registration",
    question: "What happens after we submit the form?",
    answer:
      "Once every member's receipt is uploaded, the form shows the official WhatsApp group for event updates. Join it, as announcements go there.",
  },
  {
    id: "change-team",
    category: "registration",
    question: "Can we change a team member after registering?",
    answer:
      "No. Team members can't be changed once your team is registered, so finalise your team before you submit the form.",
  },

  /* ── Tracks & building ────────────────────────────────── */
  {
    id: "tracks",
    category: "building",
    question: "What are the tracks?",
    answer:
      "Eight: Quantum AI, Quantum Communication, Quantum Cryptography, Post-Quantum Cryptography, Quantum + Classical (Hybrid) Computing, Quantum Random Number Generation, Qubits & Quantum Circuit Generation, and Agentic AI in Quantum Computing. Each has a full problem statement in the Tracks section above.",
  },
  {
    id: "what-to-build",
    category: "building",
    question: "What exactly are we supposed to build?",
    answer:
      "An interactive, visual tutorial or simulation that teaches your track's quantum concept. Each problem statement lists key visual requirements (for example sliders, live animations or synchronised views), so use them as your checklist.",
  },
  {
    id: "prior-knowledge",
    category: "building",
    question: "Do we need prior knowledge of quantum computing?",
    answer:
      "No. The hackathon is open to everyone, including complete beginners to quantum computing.",
  },
  {
    id: "multiple-tracks",
    category: "building",
    question: "Can our team choose more than one track, or switch tracks later?",
    answer:
      "Each team picks exactly one track, and it can't be changed later.",
  },
  {
    id: "tech-stack",
    category: "building",
    question: "Which languages, frameworks or quantum SDKs can we use?",
    answer: null,
  },
  {
    id: "ai-tools",
    category: "building",
    question: "Are AI coding assistants (ChatGPT, Copilot, etc.) allowed?",
    answer: null,
  },
  {
    id: "existing-code",
    category: "building",
    question: "Can we start building before the event or reuse existing code?",
    answer:
      "No. All work must happen during the event: don't start early and don't reuse an existing project. Judges review your GitHub commit history and timeline.",
  },
  {
    id: "github",
    category: "building",
    question: "Why do we need a public GitHub repository?",
    answer:
      "The registration form asks for the GitHub repository your team will use for the hackathon, and it must be publicly accessible.",
  },

  /* ── Rounds & judging ─────────────────────────────────── */
  {
    id: "structure",
    category: "rounds",
    question: "How is the hackathon structured?",
    answer:
      "Two rounds. Round 1 is online on 14 December from 8:00 AM to 4:00 PM. Shortlisted teams are announced at midnight, and Round 2 is offline at VIT Chennai on 15 December from 10:00 AM, with results at 2:00 PM.",
  },
  {
    id: "round1-submission",
    category: "rounds",
    question: "What do we submit in Round 1, and how?",
    answer:
      "A working, interactive visual tutorial for your track, built in the public GitHub repository you registered with. It can take one of three forms: (1) an interactive web app, deployed online (for example on Vercel or Hugging Face Spaces); (2) an executable notebook with interactive widgets or visualisations; or (3) a 3–5 minute animated video explainer paired with an interactive playground.",
  },
  {
    id: "judging",
    category: "rounds",
    question: "How will projects be judged?",
    answer:
      "Out of 100 points: quantum technical accuracy (25), visual clarity and storytelling (25), interactivity and hands-on learning (25), teaching impact and accessibility for beginners (15), and technical execution and polish (10). In short: be correct, make it visual, let people play with it, explain it simply, and make sure it runs smoothly.",
  },
  {
    id: "shortlist",
    category: "rounds",
    question: "When and where will the shortlist be announced?",
    answer: "At midnight after Round 1 closes on 14 December. Shortlisted teams will be listed in the Leaderboard section of this page.",
  },
  {
    id: "shortlist-count",
    category: "rounds",
    question: "How many teams will make it to the finals?",
    answer:
      "The 12 shortlisted teams from Round 1 go to the offline finals.",
  },

  /* ── Finals day ───────────────────────────────────────── */
  {
    id: "finals-when-where",
    category: "finals",
    question: "Where and when is the offline final?",
    answer:
      "At VIT Chennai on 15 December. The final round starts at 10:00 AM and results are announced at 2:00 PM. Campus reporting instructions will be shared with shortlisted teams.",
  },
  {
    id: "bring",
    category: "finals",
    question: "What should we bring on finals day?",
    answer:
      "Laptops, chargers and your college ID cards. If your team is shortlisted, you'll be told about anything else you need before the finals.",
  },
  {
    id: "all-attend",
    category: "finals",
    question: "Do all team members need to attend the final in person?",
    answer:
      "Yes. If your team is shortlisted, every member must be present at VIT Chennai for the final.",
  },
  {
    id: "food-stay",
    category: "finals",
    question: "Is food, accommodation or travel support provided for outstation teams?",
    answer:
      "No. Food, accommodation and travel aren't provided, so outstation teams should plan their own.",
  },
  {
    id: "od",
    category: "finals",
    question: "Will VIT students get OD (on-duty) for the event?",
    answer: null,
  },

  /* ── Prizes & perks ───────────────────────────────────── */
  {
    id: "prizes",
    category: "prizes",
    question: "What do the winners get?",
    answer:
      "The winning team gets an internship opportunity with Intrino. The 1st and 2nd runners-up receive cash prizes.",
  },
  {
    id: "prize-amounts",
    category: "prizes",
    question: "How much are the cash prizes, and what does the internship involve?",
    answer: null,
  },
  {
    id: "certificates",
    category: "prizes",
    question: "Will participants get certificates?",
    answer: null,
  },
  {
    id: "help",
    category: "prizes",
    question: "I have a question that isn't answered here. Who do I ask?",
    answer: "Reach your event coordinator. Their numbers are in the Contact section right below.",
  },
];

/** Only questions with a confirmed answer are shown on the site. */
export const PUBLISHED_FAQ = FAQ.filter((f): f is FaqEntry & { answer: string } => f.answer !== null);
