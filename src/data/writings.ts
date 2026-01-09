export interface WritingEntry {
  date: string;
  title: string;
  excerpt: string;
  content?: string[];
  category: "essay" | "lab-note" | "fragment" | "protocol" | "manifesto" | "tool" | "orb";
  slug: string;
}

export const writings: WritingEntry[] = [
  // Long-form Essays from /PHILOSOPHY/AS/OPERATING_SYSTEM
  {
    date: "2025.01",
    title: "Bootloader for a New Mind",
    excerpt: "Why your epistemology is more important than your code. A 10,000-word dismantling of Silicon Valley's 'move fast and break things' ethos.",
    category: "essay",
    content: [
      "Without a coherent philosophy of truth and ethics, you're not building—you're generating cognitive pollution.",
      "Includes executable pseudocode for a 'Reality Sanity Check' routine.",
      "Most technologists import their epistemology unconsciously—from VC pitch decks, from startup mythology, from the implicit assumptions of their tools. This is cognitive debt with compound interest.",
    ],
    slug: "bootloader-new-mind",
  },
  {
    date: "2025.01",
    title: "Against Frameworkism",
    excerpt: "The tyranny of invisible abstraction. A polemic against blind adoption of tools without understanding the worldviews they embed.",
    category: "essay",
    content: [
      "It traces the philosophical lineage of React's functional components back to 18th-century rationalism.",
      "Are we building better UIs or just more elegant cages?",
      "Every framework is a frozen philosophy. When you npm install, you're not just adding dependencies—you're adopting a worldview.",
    ],
    slug: "against-frameworkism",
  },
  {
    date: "2025.01",
    title: "The Hacker and the Mystic",
    excerpt: "A dialogue in the noosphere. Comparing the debugger's mindset with the contemplative's path.",
    category: "essay",
    content: [
      "The hacker steps through reality, looking for state mismatches. The mystic seeks direct, unmediated experience.",
      "Both are engaged in the same fundamental act: piercing through illusion.",
      "Same question, different debuggers.",
    ],
    slug: "hacker-mystic",
  },
  {
    date: "2024.12",
    title: "From First Principles to Final Form",
    excerpt: "The art of conjuring something from nothing. A 20,000-word treatise walking through the complete genesis of Project Chimera.",
    category: "essay",
    content: [
      "From the raw, fundamental laws of neurobiology and information theory, through every layer of abstraction, every dead end, every moment of insight, to the current prototype.",
      "Includes: The Spark, Deconstruction to Atoms, Cross-Domain Raiding, The Tool-Building Phase, Embracing the Dead End, The Synthesis.",
    ],
    slug: "first-principles-final-form",
  },

  // Manifestos
  {
    date: "2025.01",
    title: "The Call to Arms",
    excerpt: "You were not born to click 'Like.' You were not born to optimize a quarterly report. You were not born to be a demographic.",
    category: "manifesto",
    content: [
      "You were not born to click 'Like.' You were not born to optimize a quarterly report. You were not born to be a demographic in a marketer's spreadsheet.",
      "You are the heir to a lineage of curiosity that spans from a hominid first questioning the nature of fire, to Galileo pointing his telescope at the heavens, to Turing dreaming of a universal machine. That lineage is under attack by a global apparatus optimized for distraction, compliance, and consumption.",
      "The polymath is not a dilettante. The polymath is an evolutionary adaptation. In a world of hyper-specialization, the polymath is the generalist who can see the connections between the silos. In a world of brittle systems, the polymath is the antifragile node.",
      "Your education is not something that happened to you before you were 22. Your education is what you do to yourself, deliberately, every day, to outpace the decay of your relevance.",
      "You have two options: 1. Become a component in someone else's machine. Your life will be a quiet, comfortable, and profound tragedy of unused potential. 2. Declare sovereignty over your own cognition and begin the lifelong project of building your own reality engine.",
      "This website is a schematic for Option 2. It is incomplete, contradictory, and constantly under revision. It is not a map to follow. It is an example of map-making.",
      "Stop consuming. Start building. Stop asking for permission. Start establishing facts on the ground. Stop being a user. Become a creator.",
      "The old gods are dead. The new gods are under construction. The workshop is open. The tools are here. What will you build?",
    ],
    slug: "call-to-arms",
  },
  {
    date: "2025.01",
    title: "Prompt Engineering Is Not a Job",
    excerpt: "It's the new literacy. Crafting precise instructions for AI is a foundational skill, like writing or arithmetic.",
    category: "manifesto",
    content: [
      "In response to the cottage industry of 'become a prompt engineer' guides and prompt databases, this manifesto posits that crafting precise instructions for AI is not a specialized career but a foundational skill, like writing or arithmetic.",
      "The site offers not a '10X Prompt Perfector' for sale, but a free, open-source 'Prompt Deconstructor' tool. You paste a successful prompt, and it visually maps its rhetorical structure, its constraint layers, and its implicit assumptions, teaching literacy through analysis.",
    ],
    slug: "prompt-literacy",
  },

  // Essays
  {
    date: "2024.12",
    title: "The Figma Fallacy",
    excerpt: "How 'Design Tools' infantilize creativity by optimizing for surface over substance.",
    category: "essay",
    content: [
      "Tools like Figma, by optimizing for visual prototyping and collaboration, have accidentally made designers focus on the surface of UI—the pixel-perfect static frame—while abdicating responsibility for the logic, behavior, and systemic impact of the interfaces they create.",
      "The essay argues for tools that blend visual editing with direct code manipulation and logic wiring as a first-class citizen, not an export afterthought.",
    ],
    slug: "figma-fallacy",
  },
  {
    date: "2024.11",
    title: "What Does a Database Dream Of?",
    excerpt: "An exploration of the latent philosophical assumptions in data models.",
    category: "essay",
    content: [
      "Comparing relational (Cartesian, ordered), document (fluid, narrative), and graph (relational, interconnected) databases as mirrors of different worldviews.",
      "Shifting from SQL to Cypher literally changes how you can conceive of a problem. The database you choose is a philosophical commitment.",
    ],
    slug: "database-dreams",
  },
  {
    date: "2024.10",
    title: "On Vincent Tantardini's Loading Form",
    excerpt: "The theology of micro-interactions. A phenomenological dive into intentional design.",
    category: "fragment",
    content: [
      "A deep, almost phenomenological dive into a specific design example—the personal site where the contact form send button appears only after clicking the message area.",
      "This is not a 'nice touch.' It's a theological statement about intention and commitment in digital communication.",
    ],
    slug: "loading-form-theology",
  },
  {
    date: "2024.09",
    title: "Lessons from Slime Mold",
    excerpt: "Resilient network topology applied to surviving a social media cancel campaign. With mathematical proof.",
    category: "essay",
    content: [
      "Slime molds create efficient networks without central coordination. Their pattern recognition and resource optimization has lessons for anyone building resilient systems—including personal reputation networks.",
      "Mathematical models of decentralized resilience, applied to information warfare.",
    ],
    slug: "slime-mold-lessons",
  },
  {
    date: "2024.08",
    title: "The Thermodynamics of Charisma",
    excerpt: "Energy, entropy, and the cultivation of personal gravitational fields.",
    category: "essay",
    slug: "thermodynamics-charisma",
  },
  {
    date: "2024.07",
    title: "Cryptographic Principles in Elizabethan Sonnet Structure",
    excerpt: "Finding information security patterns in 16th-century poetry.",
    category: "fragment",
    slug: "crypto-sonnets",
  },
  {
    date: "2024.06",
    title: "Byzantine Fault Tolerance and Marriage",
    excerpt: "What distributed systems theory teaches us about long-term relationships.",
    category: "fragment",
    slug: "bft-marriage",
  },
  {
    date: "2024.05",
    title: "Applying CRISPR-Cas9 Error-Checking to Corporate Decision Trees",
    excerpt: "Biological error-correction mechanisms as organizational governance.",
    category: "essay",
    slug: "crispr-decisions",
  },
  {
    date: "2024.04",
    title: "Why Your Brain is a Legacy System and How to Jailbreak It",
    excerpt: "Companion piece to peer-reviewed neural lace prototyping research.",
    category: "essay",
    content: [
      "Your brain evolved for a world that no longer exists. Its threat detection, reward systems, and attention mechanisms are optimized for savanna survival, not information abundance.",
      "Jailbreaking is not enhancement—it's reclamation. We're not adding features; we're removing the limitations imposed by evolutionary circumstance.",
    ],
    slug: "brain-jailbreak",
  },

  // Lab Notes (Raw Failures)
  {
    date: "2024.05",
    title: "The Day We Set the Lab Bench on Fire",
    excerpt: "Miscalibrated transcranial stimulator, faulty impedance assumptions, and lessons learned.",
    category: "lab-note",
    content: [
      "Date, time, photos of the scorch mark. The exact line of faulty code. The mistaken assumption about impedance.",
      "Every failure is documented in excruciating, embarrassing detail. This is how science actually works.",
    ],
    slug: "lab-fire",
  },
  {
    date: "2024.04",
    title: "The Fusion Bet Post-Mortem",
    excerpt: "How we lost $250,000 by believing charismatic physics. A brutal autopsy.",
    category: "lab-note",
    content: [
      "The due diligence we skipped because the founder was charismatic. The physics we wanted to be true vs. the physics that were true.",
      "The loss, graphed against our net worth. Published because hiding failures is fraud.",
    ],
    slug: "fusion-postmortem",
  },
  {
    date: "2024.03",
    title: "Twitter Good Faith Experiment: Final Report",
    excerpt: "30 days of genuine debate. Data logs of engagement degradation and cognitive decline.",
    category: "lab-note",
    content: [
      "Data logs of engagement, emotional valence self-reported every hour, the gradual degradation of my own cognitive performance.",
      "A tragicomedy proving the platform's architecture is anti-truth. The algorithm optimizes for engagement, and engagement is maximized by outrage.",
    ],
    slug: "twitter-experiment",
  },
  {
    date: "2024.02",
    title: "120-Hour Wakeful Coding Marathon",
    excerpt: "Psychedelic-augmented problem-solving session with EEG data. The precise hallucinations documented.",
    category: "lab-note",
    content: [
      "Raw experiment log from The Black Room. 120 hours of wakefulness, the cognitive decline tracked in real-time.",
      "The hallucinations that ensued, documented with clinical precision. What the mind does when you refuse to let it sleep.",
    ],
    slug: "wakeful-marathon",
  },

  // Protocols
  {
    date: "2024.02",
    title: "The Daily Download: A 60-Minute Ritual",
    excerpt: "Sensory deprivation, directed learning, and synthesis journaling.",
    category: "protocol",
    content: [
      "00:00-20:00 – Sensory Deprivation & Defragmentation: Floating tank or pitch-black silence. No input. Letting the mind's cache clear.",
      "20:00-40:00 – Directed Learning: One hour, one subject. Deep, focused immersion in a primary text. Currently: 'Advanced Plasma Physics' and 'The Codex of Justinian.'",
      "40:00-60:00 – Synthesis Journaling: Writing by hand. Forcing connections. This is where plasma physics meets Roman law and yields governance models for space habitats.",
    ],
    slug: "daily-download",
  },
  {
    date: "2024.01",
    title: "The Information Diet Prescription",
    excerpt: "What to stop consuming. What to start consuming. How to filter reality.",
    category: "protocol",
    content: [
      "STOP CONSUMING: All 'news' older than 24 hours. Any social media feed not strictly curated. Any content designed to elicit emotion before intellect.",
      "START CONSUMING: Primary source documents. Patent filings. Scientific pre-prints (arXiv). SEC 10-K filings. Raw data streams.",
      "TOOL: A custom browser extension that blocks opinion pages and highlights primary sources.",
    ],
    slug: "info-diet",
  },
  {
    date: "2023.12",
    title: "The Physical Stack",
    excerpt: "Nutrition, training, and sleep as information systems for the body.",
    category: "protocol",
    content: [
      "Nutrition: Using continuous glucose monitoring and gut microbiome sequencing to treat food as information for cells. You are debugging your metabolism.",
      "Training: High-intensity resistance training for anabolic signaling. Movement practice (parkour, martial arts) for kinesthetic intelligence.",
      "Sleep: Quantified to the minute with EEG headbands. Sleep is not downtime—it's the night shift of the mind.",
    ],
    slug: "physical-stack",
  },
  {
    date: "2023.11",
    title: "The Network Topology",
    excerpt: "The Inner Circle, the Sensor Network, and rules for alliance-building.",
    category: "protocol",
    content: [
      "The Inner Circle (The 'Council'): 3-5 people with orthogonal expertise. Quarterly meetings under Chatham House Rules. Agenda: find flaws in each other's cherished projects.",
      "The Periphery (The 'Sensor Network'): 100-200 people on Signal/Keybase. Academics, journalists, hackers, bureaucrats. Early-warning system for black swan events.",
      "Rule: No 'networking.' Only alliance-building. The transaction is unique, high-value information.",
    ],
    slug: "network-topology",
  },
  {
    date: "2023.10",
    title: "Building a Personal Intelligence Agency",
    excerpt: "Threat modeling, airtight personas, and the philosophy of data minimalism.",
    category: "protocol",
    content: [
      "Not just 'use Signal.' This is about threat modeling, creating airtight personas, understanding metadata.",
      "Setting up your own mail server with aggressive filtering. Using a Pi-hole with custom blocklists.",
      "Flowchart included: 'Should you post that? A Decision Tree for the Digitally Exposed.'",
    ],
    slug: "personal-intel-agency",
  },
  {
    date: "2023.09",
    title: "From Zero to Heroin(e): A Pharmacopoeia of Cognitive Enhancers",
    excerpt: "Legal, ethical, historical survey of nootropics with personal pharmacokinetic data.",
    category: "protocol",
    content: [
      "A brutally objective survey of nootropics, from caffeine and L-theanine to the racetams and modafinil.",
      "Includes personal pharmacokinetic data, sourced from a decade of self-experimentation, presented as beautiful, interactive graphs.",
      "The conclusion is sobering: 'The best cognitive enhancer is 7.5 hours of sleep, followed by deep work. This document is for when that fails.'",
    ],
    slug: "pharmacopoeia",
  },
  {
    date: "2023.08",
    title: "The Art of the Dead Drop",
    excerpt: "Analog solutions for digital paranoia. Physical hidden locations for secure information exchange.",
    category: "protocol",
    content: [
      "Instructions for creating and using dead drops—physical hidden locations to pass information securely.",
      "Operational security for poets. When digital channels are compromised, the physical world remains.",
    ],
    slug: "dead-drops",
  },

  // Fragments and Notes
  {
    date: "2023.09",
    title: "The Question Engine",
    excerpt: "A procedurally generated, infinite scroll of profound, unanswerable questions.",
    category: "fragment",
    content: [
      "'If a neural network trained on all human art generates a masterpiece, who is the artist?'",
      "'Is a universe simulated down to the quantum level indistinguishable from a real one, or is the act of simulation itself a lower-fidelity filter?'",
      "Visitors can contribute. The engine generates new, semantically related questions from its own corpus.",
    ],
    slug: "question-engine",
  },
  {
    date: "2023.08",
    title: "Core Dumps",
    excerpt: "Literal, uncommented, often-broken code snippets from the depths of old hard drives.",
    category: "lab-note",
    content: [
      "A 300-line Perl script from 2003 that converts images to ASCII.",
      "A failed attempt to implement a neural network in Excel formulas.",
      "Presented as found art, digital archaeology.",
    ],
    slug: "core-dumps",
  },
  {
    date: "2023.07",
    title: "The Anti-CV",
    excerpt: "A list of roles I've rejected, with annotations.",
    category: "fragment",
    content: [
      "Senior Architect @ FAANG (DECLINED, 2018) — Life is too short for bureaucracy.",
      "TEDx Invitation (DECLINED, 2020) — The format demands oversimplification.",
      "Forbes 30 Under 30 Nomination (LAUGHED AT, 2019) — A list for people who need lists.",
    ],
    slug: "anti-cv",
  },
  {
    date: "2023.06",
    title: "The Graveyard.md",
    excerpt: "A brief epitaph for each dead project. Goal, cause of death, lesson learned.",
    category: "lab-note",
    content: [
      "Every project I've abandoned, with a post-mortem.",
      "Each failure is tagged with lessons: FAILURE: ARCHITECTURAL | LESSON: NEVER WRITE YOUR OWN DATABASE.",
      "The programming language that was too slow. The novel whose plot dissolved into quantum superposition. The startup idea that was brilliant, unethical, and impossible.",
    ],
    slug: "graveyard",
  },
  {
    date: "2023.05",
    title: "The Rebel's Financial Model",
    excerpt: "How nothing becomes everything. Trading in obsolescence, knowledge, story, and legacy.",
    category: "essay",
    content: [
      "I trade in Obsolescence: Expert in the planned-obsolescence waste stream. Know when devices are phased out, flooding the secondary market.",
      "I trade in Knowledge: Knowing how to fix, modify, or repurpose is the most valuable export.",
      "I trade in Story: A compelling narrative attracts collaborators. A university professor gave me lab space because my project was a better story for his grant report.",
      "I trade in Legacy, Not Equity: I don't want to own a company. I want my designs used. This is a reputation economy.",
    ],
    slug: "rebel-financial-model",
  },

  // Tools and Interactive Elements
  {
    date: "2023.04",
    title: "The Resonance Engine",
    excerpt: "Algorithm analyzing semantic fingerprint of essays, suggesting the most dissonant next read.",
    category: "tool",
    content: [
      "At the bottom of every essay, a widget: CONCEPTUAL RESONANCE: 72%.",
      "It analyzes the text you just read (locally, in your browser) and compares its semantic fingerprint to every other piece on the site.",
      "It then suggests the most dissonant orb or essay. The instruction: 'For true synthesis, read what disagrees.'",
    ],
    slug: "resonance-engine",
  },
  {
    date: "2023.03",
    title: "The Temporal Filter",
    excerpt: "A slider from NOW to MINUS INFINITY that ages the site, showing evolution of ideas.",
    category: "tool",
    content: [
      "Dragging it back 'ages' the site. The CSS degrades (monospace fonts, underlines, BLINK tags appear).",
      "The content itself filters to show only what was relevant to my thinking at that time.",
      "See my cringe-worthy, libertarian-phase posts from 2009. Watch the evolution of an idea in reverse.",
    ],
    slug: "temporal-filter",
  },
  {
    date: "2023.02",
    title: "The STASIS Protocol",
    excerpt: "Anti-bot measure: when scraping detected, site slows and asks 'PROVE YOU ARE CONSCIOUS.'",
    category: "tool",
    content: [
      "If the site detects robotic behavior (scraping, rapid-fire requests), it doesn't block. It activates STASIS.",
      "The interface slows to a crawl. The only thing that remains responsive is a single, blinking text input: PROVE YOU ARE CONSCIOUS. IN ONE SENTENCE.",
      "The answers are logged, reviewed, and sometimes featured in 'The Oracle Pool.'",
    ],
    slug: "stasis-protocol",
  },
  {
    date: "2023.01",
    title: "The Live Prompt Forge",
    excerpt: "In-browser application to experiment with core prompt libraries at escalating complexity.",
    category: "tool",
    content: [
      "Layer 1: Generators for Common Tasks. Configurable panels with sliders for Tone, Density, Innovation.",
      "Layer 2: The Prompt Iteration Simulator. Shows the strategy behind each AI question in real-time.",
      "Layer 3: The Meta-Prompt Workshop. Master prompts that power the site, heavily annotated.",
    ],
    slug: "prompt-forge",
  },
  {
    date: "2022.12",
    title: "The Museum of Failure",
    excerpt: "Chronological gallery of deprecated axioms, abandoned forks, and usability-murdered experiments.",
    category: "lab-note",
    content: [
      "A bold link, 'See My Worst Ideas,' leads to the Archive.",
      "Each entry has a post-mortem tagged with 'Failure Modes': 'Misapplied Anthropomorphism,' 'Over-Engineered Serendipity,' 'Aesthetic Autism.'",
      "This section performs the vulnerability that typical personal brands hide.",
    ],
    slug: "museum-of-failure",
  },

  // The Hidden and Dangerous
  {
    date: "2022.11",
    title: "The Hidden /dev Page",
    excerpt: "Accessible only by solving a cryptographic puzzle. The truly unvarnished, dangerous thoughts.",
    category: "fragment",
    content: [
      "The half-baked ideas that could get you canceled, arrested, or worse.",
      "The speculations on the nature of consciousness that border on the heretical.",
      "The models of societal collapse that are too precise for public consumption.",
      "The raw, unprocessed contempt for the charlatans and gatekeepers of every field I operate in.",
      "This is the immune system of the mind. The place where thoughts too dangerous for the light of day are allowed to circulate, mutate, and either die or become strong enough to see the sun.",
    ],
    slug: "hidden-dev",
  },
  {
    date: "2022.10",
    title: "Protocols for the Secession of the Competent",
    excerpt: "Unpublished whitepaper from The Black Room.",
    category: "fragment",
    slug: "secession-protocols",
  },
  {
    date: "2022.09",
    title: "Blueprints for a Parallel Polis",
    excerpt: "Infrastructure for Exit. Building the next system while still living in this one.",
    category: "fragment",
    slug: "parallel-polis",
  },
  {
    date: "2022.08",
    title: "Adversarial Dossiers",
    excerpt: "Detailed psychographic analyses of public figures. Case studies in power, persuasion, and failure.",
    category: "lab-note",
    content: [
      "CEOs, politicians, thought leaders—not for gossip, but as case studies.",
      "Strategic analyses of how they acquired power, how they wield persuasion, and how they fail.",
    ],
    slug: "adversarial-dossiers",
  },

  // Contact Protocol
  {
    date: "2022.07",
    title: "Contact Protocol: Not a Form, a Filter",
    excerpt: "There is no 'Contact Me.' There is a protocol for mutual escalation.",
    category: "protocol",
    content: [
      "1. Read the Canon. All of it.",
      "2. Implement one non-trivial idea from The Forge. Document the results.",
      "3. Formulate a proposition that is not a request, but an offer of mutual escalation.",
      "4. Encode it in a specific way (detailed in a PGP-signed message).",
      "5. Transmit.",
      "'I do not have conversations. I engage in protocol handshakes. I do not network. I identify compatible nodes for a mesh. If your proposition does not increase the entropy of my enemy or decrease the entropy of my goal, it is thermodynamic waste.'",
    ],
    slug: "contact-protocol",
  },
];