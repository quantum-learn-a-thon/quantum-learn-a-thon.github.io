export type TrackVisual =
  | "qai"
  | "comm"
  | "crypto"
  | "pqc"
  | "hybrid"
  | "qrng"
  | "circuits"
  | "agentic";

export interface Track {
  id: string;
  number: string;
  short: string;
  title: string;
  tagline: string;
  problem: string;
  requirements: string[];
  concepts: string[];
  /** Accent colour used for the track's highlights. */
  accent: string;
  visual: TrackVisual;
}

export const TRACKS: Track[] = [
  {
    id: "quantum-ai",
    number: "01",
    short: "QAI",
    title: "Quantum AI",
    tagline: "Demystify quantum machine learning for binary classification.",
    problem:
      "Classical machine learning models struggle with high-dimensional feature spaces and complex optimization landscapes. Build an interactive visual tutorial that demystifies Variational Quantum Circuits (VQCs) or Quantum Support Vector Machines (QSVM) for binary classification.",
    requirements: [
      "Visually contrast classical decision boundaries with quantum kernel feature maps, e.g. mapping non-linearly separable data into a higher-dimensional Hilbert space.",
      "Interactive sliders for circuit depth and ansatz parameters so learners see cost-function convergence in real time.",
      "Make barren plateaus vs. global minima visible as the parameters change.",
    ],
    concepts: ["VQC", "QSVM", "Quantum kernels", "Hilbert space", "Barren plateaus"],
    accent: "#a78bfa",
    visual: "qai",
  },
  {
    id: "quantum-communication",
    number: "02",
    short: "Comm",
    title: "Quantum Communication",
    tagline: "Show how qubits travel when they can't be copied.",
    problem:
      "Quantum states cannot be copied (No-Cloning Theorem), making long-distance quantum networking fundamentally different from classical internet routing. Create a visual guide demonstrating Quantum Teleportation and Quantum Repeaters (Entanglement Swapping).",
    requirements: [
      "Animate the step-by-step transfer of an unknown qubit state from Alice to Bob using a shared Bell pair and two classical bits.",
      "Clearly illustrate why classical communication prevents faster-than-light signaling.",
      "Demonstrate how entanglement swapping extends range across noisy quantum channels.",
    ],
    concepts: ["No-cloning", "Teleportation", "Bell pairs", "Entanglement swapping", "Repeaters"],
    accent: "#22d3ee",
    visual: "comm",
  },
  {
    id: "quantum-cryptography",
    number: "03",
    short: "QKD",
    title: "Quantum Cryptography",
    tagline: "Simulate BB84 and catch the eavesdropper.",
    problem:
      "Eavesdropping in classical networks goes undetected without complex monitoring, whereas quantum mechanics enforces physical security. Design an interactive simulation of the BB84 Quantum Key Distribution (QKD) protocol.",
    requirements: [
      "Show photon polarization states (rectilinear + vs. diagonal × bases) traveling from Alice to Bob.",
      "Include an interactive “Eve (Eavesdropper) Mode” toggle.",
      "Visually reveal how intercept-and-resend attacks collapse quantum states and spike the Quantum Bit Error Rate (QBER).",
    ],
    concepts: ["BB84", "Polarization bases", "Intercept-resend", "QBER", "QKD"],
    accent: "#34d399",
    visual: "crypto",
  },
  {
    id: "post-quantum-cryptography",
    number: "04",
    short: "PQC",
    title: "Post-Quantum Cryptography",
    tagline: "Shor's period finding vs. lattices that resist it.",
    problem:
      "Shor’s algorithm threatens RSA and Elliptic Curve Cryptography (ECC), requiring a transition to quantum-resistant mathematical foundations. Develop a visual tutorial comparing Shor’s Algorithm (Period Finding) against Lattice-Based Cryptography (e.g. Learning With Errors / Kyber).",
    requirements: [
      "Use interactive geometric grids to visualize the Shortest Vector Problem (SVP) in 2D/3D lattices.",
      "Show how adding small “error” noise makes finding the secret vector computationally intractable, even for a quantum computer.",
      "Contrast it with how the Quantum Fourier Transform (QFT) easily finds periodicity in RSA.",
    ],
    concepts: ["Shor's algorithm", "QFT", "SVP", "LWE", "Kyber"],
    accent: "#f472b6",
    visual: "pqc",
  },
  {
    id: "hybrid-workflows",
    number: "05",
    short: "Hybrid",
    title: "Quantum + Classical Computing",
    tagline: "Walk through the hybrid loop that powers NISQ algorithms.",
    problem:
      "Current Noisy Intermediate-Scale Quantum (NISQ) devices cannot run deep algorithms alone and rely heavily on classical co-processors. Build a visual architecture walkthrough of a Hybrid Quantum-Classical Algorithm, such as QAOA (Quantum Approximate Optimization Algorithm) or VQE (Variational Quantum Eigensolver).",
    requirements: [
      "Create a live loop diagram showing data flowing between a Classical Optimizer (CPU/GPU) and a Quantum Processing Unit (QPU).",
      "Visualize how measurement shot statistics are aggregated classically to update rotation angles (γ, β).",
      "Solve a tangible problem along the way, like Max-Cut on a graph.",
    ],
    concepts: ["NISQ", "QAOA", "VQE", "Max-Cut", "Classical optimizer"],
    accent: "#fbbf24",
    visual: "hybrid",
  },
  {
    id: "qrng",
    number: "06",
    short: "QRNG",
    title: "Quantum Random Number Generation",
    tagline: "Pseudo-random vs. truly random, made visible.",
    problem:
      "Classical Pseudo-Random Number Generators (PRNGs) are deterministic and predictable if the seed is known. Create a visual explainer contrasting Classical PRNGs with True Quantum Randomness using superposition and measurement collapse.",
    requirements: [
      "Compare a deterministic algorithmic seed generator (showing repeating patterns or entropy limitations) against a quantum Hadamard gate + beam-splitter/measurement setup.",
      "Include a live visual randomness test, such as a 2D bit-distribution heatmap or histogram, to demonstrate uniform entropy.",
    ],
    concepts: ["PRNG seeds", "Superposition", "Hadamard", "Beam splitter", "Entropy"],
    accent: "#fb923c",
    visual: "qrng",
  },
  {
    id: "qubits-circuits",
    number: "07",
    short: "Circuits",
    title: "Qubits & Quantum Circuit Generation",
    tagline: "A zero-to-circuit sandbox linking maths to qubits.",
    problem:
      "Beginners often struggle to connect abstract linear algebra (matrices and statevectors) with physical qubit behavior. Build an interactive “Zero-to-Circuit” Visual Sandbox covering superposition, phase, entanglement, and automated circuit synthesis.",
    requirements: [
      "Synchronize a Bloch Sphere, a Quantum Circuit Composer, and a Probability Amplitude Bar Chart.",
      "Dragging a gate (H, X, Y, Z, CNOT, Rx/Ry/Rz) immediately updates all three views.",
      "Include a module showing how high-level unitary matrices decompose into native hardware basis gates.",
    ],
    concepts: ["Bloch sphere", "Statevectors", "Gates", "Entanglement", "Gate decomposition"],
    accent: "#60a5fa",
    visual: "circuits",
  },
  {
    id: "agentic-ai",
    number: "08",
    short: "Agentic",
    title: "Agentic AI in Quantum Computing",
    tagline: "An AI agent that plans, builds and fixes quantum circuits.",
    problem:
      "Designing optimal quantum circuits, selecting error-mitigation strategies, and transpiling for specific hardware topologies requires deep domain expertise. Design a visual tutorial illustrating an Autonomous AI Agent Workflow that generates, optimizes, and debugs quantum circuits.",
    requirements: [
      "Visually map the agentic loop: Plan → Generate Circuit → Simulate/Execute → Analyze Noise/Depth → Refine.",
      "Show an LLM/RL agent taking a natural-language prompt (e.g. “Create a 3-qubit GHZ state optimized for linear hardware connectivity”).",
      "Show it inserting SWAP gates to match a hardware coupling map and reducing CNOT count visually.",
    ],
    concepts: ["LLM / RL agents", "Transpilation", "Coupling maps", "SWAP insertion", "GHZ"],
    accent: "#e879f9",
    visual: "agentic",
  },
];
