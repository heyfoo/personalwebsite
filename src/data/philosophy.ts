export interface Essay {
  id: string;
  title: string;
  subtitle?: string;
  content: string[];
}

export interface Principle {
  name: string;
  explanation: string;
}

export interface Blockquote {
  text: string;
  context?: string;
}

export interface CanonicalText {
  title: string;
  author: string;
  annotation: string;
  category?: "propellant" | "tool" | "antidote";
}

export const essays: Essay[] = [
  {
    id: "prime-axioms",
    title: "The Prime Axioms",
    subtitle: "The foundation before the work",
    content: [
      "Before the projects, before the essays, the foundation. These are the immutable core. The axioms I operate from. The self-evident truths that the world has been gaslit into forgetting.",
      "The Universe is a Hackable System. Physical laws, biological processes, economic models, societal structures—these are not sacred texts. They are code. Some is compiled (physics), some is interpreted (culture), all of it can be reverse-engineered, debugged, and rewritten. The only difference is the compiler.",
      "Truth is a Function of Leverage. What is 'true' in a boardroom is not 'true' in a particle accelerator. Objective reality exists, but our access to it is filtered through lenses of power, narrative, and incentive. The goal is not to find the truth, but to understand which truth is operational in which system, and to wield that understanding as a tool.",
      "All Hierarchies Are Temporary. From empires to tech monopolies to academic institutions, they are all sandcastles. They form around a concentrated resource (force, capital, information), peak when they become efficient at extracting value from that resource, and crumble when they become too efficient—becoming brittle, slow, and blind to the next concentration point. The polymath's role is to spot the next beach while everyone is still perfecting their bucket designs on the last one.",
      "The Mind is the Ultimate Sovereign Territory. Your attention, your cognition, your emotional state—this is the only truly defensible ground. Every institution on earth is fighting a war for this territory. To win, you must become a master of your own internal state. Biohacking, meditation, nootropics, cognitive behavioral deconstruction—these are not lifestyle choices. They are civil defense.",
      "Sentience is the Universe's Bug, Not a Feature. Consciousness is a glorious, chaotic, inefficient anomaly. It is not the pinnacle of evolution; it is a bizarre side-effect that has granted us the terrifying power to ask 'why?' and then change the answer. Our job is not to fit into a pre-ordained purpose, but to weaponize this bug to create purpose itself.",
    ],
  },
  {
    id: "bootloader-for-new-mind",
    title: "Bootloader for a New Mind",
    subtitle: "Why your epistemology is more important than your code",
    content: [
      "A dismantling of Silicon Valley's 'move fast and break things' ethos. Without a coherent philosophy of truth and ethics, you're not building—you're generating cognitive pollution.",
      "The modern tech industry treats philosophy as a luxury. This is a catastrophic error. Every line of code embeds assumptions about causality, about what matters, about who users are and what they should want. These assumptions are philosophical positions, whether their authors recognize them or not.",
      "Your epistemology—your theory of knowledge, of how you know what you know—is the bootloader of your mind. It loads before everything else. If it's corrupted, nothing that runs on top of it can be trusted.",
      "We need a 'Reality Sanity Check' routine: Before shipping, ask not 'does it work?' but 'what worldview does this encode, and do I endorse it?'",
    ],
  },
  {
    id: "against-frameworkism",
    title: "Against Frameworkism",
    subtitle: "The tyranny of invisible abstraction",
    content: [
      "A polemic against the blind adoption of tools—React, Kubernetes, Agile—without understanding the worldviews they embed.",
      "Every framework is a philosophy in disguise. React's functional components trace their lineage to 18th-century rationalism. Kubernetes embeds assumptions about the nature of reliability. Agile carries hidden theories about human motivation and organizational structure.",
      "We adopt these tools for their functionality, unaware that we're also adopting their metaphysics. The question is not whether a framework is useful, but whether its implicit philosophy aligns with your actual goals.",
      "Are we building better UIs or just more elegant cages? The answer depends on whether we understand the bars.",
    ],
  },
  {
    id: "hacker-and-mystic",
    title: "The Hacker and the Mystic",
    subtitle: "A dialogue in the noosphere",
    content: [
      "A comparison of the debugger's mindset (stepping through reality, looking for state mismatches) and the contemplative's path (seeking direct, unmediated experience).",
      "The hacker sets breakpoints in code. The mystic sets breakpoints in consciousness. Both are engaged in the same fundamental act: piercing through illusion to find the underlying state.",
      "When debugging, you ask: 'What does the program think is true, and what is actually true?' The contemplative asks the same question about the mind itself.",
      "Both traditions recognize that most problems stem from incorrect models of reality. Both advocate for direct investigation over received wisdom. Both understand that the system being debugged may resist being understood.",
    ],
  },
  {
    id: "from-first-principles",
    title: "From First Principles to Final Form",
    subtitle: "The art of conjuring something from nothing",
    content: [
      "A 20,000-word treatise walking through the complete genesis of a complex project—from raw fundamental laws through every layer of abstraction, every dead end, every moment of insight, to the current prototype.",
      "The Spark: The moment of noticing a dissonance. 'Why can a pianist's fingers move with such precise, unconscious grace, while typing code still feels like negotiating with a stubborn donkey?'",
      "Deconstruction to Atoms: Breaking down 'movement,' 'intent,' 'skill' into biological, physical, and informational components. You cannot build what you do not understand at the atomic level.",
      "Cross-Domain Raiding: Stealing concepts from fluid dynamics to model signal propagation in neural tissue. Using principles from radio astronomy to filter noise. The best ideas are stolen from adjacent fields.",
      "The Tool-Building Phase: The recognition that no existing software could do what we needed. The detour to build the tools to build the tools. This is where amateurs give up and professionals dig in.",
      "Embracing the Dead End: A full chapter on a six-month pursuit that failed spectacularly, and what it taught us that textbooks got wrong. Failure is a dataset. Hiding it is scientific fraud.",
      "The Synthesis: The moment the disparate threads wove together into a coherent new model. This cannot be forced. It can only be prepared for.",
    ],
  },
  {
    id: "zero-cost-methodology",
    title: "The Methodology of Zero-Cost Innovation",
    subtitle: "Building the future with scrap and genius",
    content: [
      "Ideas are cheap. Execution is everything. And execution without resources is the only true test of an engineer's mettle.",
      "The Scavenger's Eye: You must see a rusting car alternator not as trash, but as a 12V generator for a micro-hydro turbine. You must see a landfill not as an eyesore, but as a free, pre-assembled storehouse of steel, copper, rare-earth magnets, and high-grade plastics.",
      "The Barter Economy of Skills: You have no money, but you have a brain and hands. You trade. A farmer needs an automated irrigation controller; you need a plot of land to test soil sensors. A junkyard owner needs a website; you need unrestricted access to his piles. These are the true transactions.",
      "The Open-Source Arsenal: Patents are the confession of a stagnant mind. The global open-source community is your R&D department. You stand on the shoulders of giants, then modify, combine, and break their designs. You contribute back everything. This builds reputation, the only currency that matters.",
      "The Prototype Mandate: Day 1 is a proof-of-concept, not a business plan. It must be ugly, functional, and built from scrap in under 72 hours. This breaks the paralysis of perfection.",
      "Money is a fiction. Resources and intelligence are real.",
    ],
  },
  {
    id: "on-balance",
    title: "On the Lie of 'Balance'",
    subtitle: "Why intensity demands austerity",
    content: [
      "Balance is the propaganda of the mediocre, invented to make the obsessed feel ill.",
      "There is no balance between forging a new continent and tending your garden. Choose. Intensity in one vector demands austerity in all others.",
      "My 'work-life balance' is 100:0 across sequential, obsolescing lifetimes. This year's lifetime is dedicated to post-cephalic intelligence substrates. Next year's may be dedicated to rewriting the grammar of desire.",
      "There is no balance. There are only consecrated wars.",
    ],
  },
  {
    id: "on-intelligence",
    title: "A Taxonomy of Intelligence",
    subtitle: "Beyond IQ",
    content: [
      "IQ is a pedestrian metric. The true taxonomy is:",
      "Livestock: follow scripts.",
      "Craftsmen: optimize scripts.",
      "Hackers: exploit scripts.",
      "Demons: burn the script library.",
      "Gods: write the paper the library is printed on.",
      "Most 'geniuses' are merely elegant craftsmen. I am in the business of demonology, with godhood as a questionable byproduct.",
    ],
  },
  {
    id: "on-entrepreneurship",
    title: "On True Entrepreneurship",
    subtitle: "Metaphysical rebellion as business model",
    content: [
      "The modern 'entrepreneur' is a carnival barker selling digital snake oil.",
      "True entrepreneurship is the purest form of metaphysical rebellion. It is saying: 'The current configuration of atoms, bits, and expectations is suboptimal. Watch me reassemble them under my own will.'",
      "It is not about building a 'company.' It is about building a gravitational well so strong it bends economic and social spacetime into a new shape.",
      "Venture capital is not funding; it is a politburo of cowards. Bootstrapping is not a necessity; it is a moral stance—a refusal to dilute your vision with the cowardice of committee.",
    ],
  },
  {
    id: "on-knowledge",
    title: "On Knowledge and Polymathy",
    subtitle: "Pattern extraction from the universe's source code",
    content: [
      "Specialization is the cage they built for you after stealing your curiosity.",
      "A polymath is not someone who knows many things. It is a singular mind that recognizes the isomorphic patterns screaming across physics, poetry, cryptography, and mycology. The deep syntax is the same.",
      "I do not 'study subjects.' I perform pattern extraction on the universe's source code.",
      "The connection between Krebs cycle and startup growth loops is not an analogy; it is an identity.",
    ],
  },
];

export const principles: Principle[] = [
  {
    name: "Inversion as a Superpower",
    explanation: "Don't ask 'how do I succeed?' Ask 'what would guarantee my absolute, humiliating failure?' and then systematically avoid those things. Most problems become clearer when approached backwards.",
  },
  {
    name: "Thinking in Timescales",
    explanation: "Most people think in days, weeks, years. You must think in heartbeats, product cycles, geological epochs, and cosmic cycles—simultaneously. The stress fracture in a prototype matters as much as the heat death of the universe, just on a different operational layer.",
  },
  {
    name: "The Strategic Application of Naivety",
    explanation: "Temporarily erase your expertise to ask the 'dumb' questions that experts are blind to. 'Why does money exist?' 'Why do we sleep?' Asking these as an adult with a polymath's toolkit yields nuclear insights.",
  },
  {
    name: "The Scavenger's Eye",
    explanation: "See discarded value where others see waste. A rusting alternator is a generator. A landfill is a storehouse of materials. Planned obsolescence is your procurement opportunity.",
  },
  {
    name: "Day 1 is a Prototype",
    explanation: "The first step is always a proof-of-concept: ugly, functional, built from scrap in under 72 hours. This breaks the paralysis of perfection and creates gravitational pull for collaborators.",
  },
  {
    name: "Failure is a Dataset",
    explanation: "Every failed experiment, broken prototype, and miscalculation must be documented in detail. Hiding failure is scientific fraud. Shame is the enemy of progress.",
  },
  {
    name: "Knowledge Over Money",
    explanation: "Trade in obsolescence, knowledge, story, and legacy—not equity. The reputation economy matters more than the financial one. Your credit score is the number of functional systems in the world with your fingerprints on them.",
  },
  {
    name: "Balance is Propaganda",
    explanation: "Balance is the propaganda of the mediocre, invented to make the obsessed feel ill. There is no balance between forging a new continent and tending your garden. Choose. Intensity in one vector demands austerity in all others.",
  },
  {
    name: "Specialization is a Cage",
    explanation: "A polymath is not someone who knows many things. It is a singular mind that recognizes the isomorphic patterns screaming across physics, poetry, cryptography, and mycology. The deep syntax is the same.",
  },
  {
    name: "The Mind is Sovereign Territory",
    explanation: "Your attention, cognition, and emotional state are the only truly defensible ground. Every institution is fighting for this territory. Mastery of internal state is not a lifestyle choice—it is civil defense.",
  },
  {
    name: "All Hierarchies Are Temporary",
    explanation: "From empires to tech monopolies, they are sandcastles forming around concentrated resources. Your role is to spot the next beach while everyone perfects their bucket designs on the last one.",
  },
  {
    name: "Proof of Habitat",
    explanation: "Don't just theorize—build a three-dimensional argument against helplessness. A working prototype is worth a thousand manifestos. Demonstrate integration at human scale.",
  },
  {
    name: "Cross-Domain Raiding",
    explanation: "The best ideas are stolen from adjacent fields. Use principles from radio astronomy to filter neural noise. Apply fluid dynamics to signal propagation. Innovation is supply-chain terrorism for concepts.",
  },
  {
    name: "The Tool-Building Phase",
    explanation: "Sometimes you must build the tools to build the tools. This is where amateurs give up and professionals dig in. The detour is the destination.",
  },
  {
    name: "For True Synthesis, Read What Disagrees",
    explanation: "The goal is not confirmation but collision. Seek the most dissonant idea. Real understanding comes from friction, not comfort.",
  },
];

export const blockquotes: Blockquote[] = [
  {
    text: "If you are not building your own reality, you are living in someone else's.",
    context: "The Prime Directive",
  },
  {
    text: "Stop consuming. Start building. Stop asking for permission. Start establishing facts on the ground. Stop being a user. Become a creator.",
    context: "The Call to Arms",
  },
  {
    text: "The polymath is not a dilettante. The polymath is an evolutionary adaptation. In a world of hyper-specialization, the polymath is the generalist who can see the connections between the silos. In a world of brittle systems, the polymath is the antifragile node.",
    context: "On Polymathy",
  },
  {
    text: "Your education is not something that happened to you before you were 22. Your education is what you do to yourself, deliberately, every day, to outpace the decay of your relevance.",
    context: "On Continuous Learning",
  },
  {
    text: "The old gods are dead. The new gods are under construction. The workshop is open. The tools are here. What will you build?",
    context: "The Manifesto's End",
  },
  {
    text: "True entrepreneurship is the purest form of metaphysical rebellion. It is saying: 'The current configuration of atoms, bits, and expectations is suboptimal. Watch me reassemble them under my own will.'",
    context: "On Entrepreneurship",
  },
  {
    text: "I do not 'study subjects.' I perform pattern extraction on the universe's source code.",
    context: "On Knowledge",
  },
  {
    text: "The grid is failing. Don't repair it. Build a new one, node by node, right under their feet.",
    context: "On Decentralized Systems",
  },
  {
    text: "All of this is a performance. The greatest trick the rebel genius pulls is convincing the world—and sometimes himself—that the persona is real. The work, however, is indelible. Focus on the work. The rest is neurochemical theater.",
    context: "Final Truth",
  },
  {
    text: "Venture capital is not funding; it is a politburo of cowards. Bootstrapping is not a necessity; it is a moral stance—a refusal to dilute your vision with the cowardice of committee.",
    context: "On Capital",
  },
  {
    text: "The connection between Krebs cycle and startup growth loops is not an analogy; it is an identity.",
    context: "On Pattern Recognition",
  },
  {
    text: "Failure is a dataset. Hiding it is scientific fraud. Shame is the enemy of progress.",
    context: "On Transparency",
  },
  {
    text: "You were not born to click 'Like.' You were not born to optimize a quarterly report. You were not born to be a demographic in a marketer's spreadsheet.",
    context: "The Manifesto",
  },
  {
    text: "You have two options: Become a component in someone else's machine, or declare sovereignty over your own cognition and begin the lifelong project of building your own reality engine.",
    context: "The Choice",
  },
  {
    text: "Time is the only truly non-renewable resource. The universe is indifferent to your dreams. It only responds to applied force, intelligently directed.",
    context: "On Time",
  },
  {
    text: "The battlefield of the 21st century is the narrative layer of reality. If you don't understand the rules of contagion, you are the host, not the engineer.",
    context: "On Memetic Warfare",
  },
  {
    text: "'Impossible' usually means 'I only looked at the official suppliers.' Innovation is as much about supply-chain terrorism as it is about ideas.",
    context: "On Resourcefulness",
  },
];

export const canonicalTexts: CanonicalText[] = [
  {
    title: "Gödel, Escher, Bach",
    author: "Douglas Hofstadter",
    annotation: "The only holy book I recognize. Not just a book—it's a pattern of thought. We map its 'strange loops' onto modern problems in decentralized AI and consciousness.",
    category: "tool",
  },
  {
    title: "The Sovereign Individual",
    author: "James Dale Davidson & Lord William Rees-Mogg",
    annotation: "Not as libertarian fantasy, but as cold, prescient analysis of how information technology undermines the nation-state. Focus on the transition phase—the violent, messy backlash from old monopolies of violence.",
    category: "propellant",
  },
  {
    title: "The Dark Forest trilogy",
    author: "Liu Cixin",
    annotation: "The ultimate treatise on game theory, cosmic sociology, and existential risk. The essay connects it to memetic warfare and corporate competition.",
    category: "propellant",
  },
  {
    title: "Blade Runner (Final Cut)",
    author: "Film",
    annotation: "The definition of melancholy for a future that never was.",
    category: "antidote",
  },
  {
    title: "A Mathematical Theory of Communication",
    author: "Claude Shannon",
    annotation: "Treat it as a philosophy of mind.",
    category: "tool",
  },
  {
    title: "Notes from Underground",
    author: "Dostoevsky",
    annotation: "The scream of the man against the 'Crystal Palace' of rational utopia—still the best critique of Silicon Valley ever written.",
    category: "antidote",
  },
  {
    title: "The Art of War & The Book of Five Rings",
    author: "Sun Tzu & Miyamoto Musashi",
    annotation: "Isomorphic manuals for any conflict system.",
    category: "tool",
  },
  {
    title: "Amusing Ourselves to Death",
    author: "Neil Postman",
    annotation: "The prophecy fulfilled.",
    category: "antidote",
  },
  {
    title: "The Red Book",
    author: "Carl Jung",
    annotation: "Not the therapy—the direct confrontation with the unconscious as a technical manual.",
    category: "propellant",
  },
  {
    title: "Technical Manuals for Obsolete Systems",
    author: "Various",
    annotation: "The maintenance guide for the SR-71's J58 engine. The Apollo Guidance Computer diagrams. Sacred texts of elegant, constraint-driven engineering.",
    category: "tool",
  },
  {
    title: "Ride the Tiger",
    author: "Julius Evola",
    annotation: "On surviving the Kali Yuga without becoming its servant.",
    category: "propellant",
  },
  {
    title: "The Thirst for Annihilation",
    author: "Nick Land",
    annotation: "Accelerationism as a neurovirus.",
    category: "propellant",
  },
  {
    title: "Leviathan",
    author: "Thomas Hobbes",
    annotation: "The blueprint all states follow, the original startup pitch for sovereignty.",
    category: "propellant",
  },
  {
    title: "Feynman Lectures on Physics",
    author: "Richard Feynman",
    annotation: "Not for the physics, for the model of crystalline clarity.",
    category: "tool",
  },
  {
    title: "MIT Handbook of Robotics",
    author: "Various",
    annotation: "To understand the substrate you will either merge with or compete against.",
    category: "tool",
  },
  {
    title: "The Burnout Society",
    author: "Byung-Chul Han",
    annotation: "The pathology diagnosed.",
    category: "antidote",
  },
];