export interface PhilosophyOrb {
    path: string;
    title: string;
    tagCloud: string[];
    description: string;
    essays: PhilosophyEssay[];
}

export interface PhilosophyEssay {
    title: string;
    subtitle?: string;
    excerpt: string;
    wordCount?: string;
    content?: string[];
}

export const philosophyOrbs: PhilosophyOrb[] = [
    {
        path: "/PHILOSOPHY/AS/OPERATING_SYSTEM",
        title: "Philosophy as Operating System",
        tagCloud: ["Feyerabend", "Epistemic Anarchy", "Upton Sinclair's Law", "Chesterton's Fence as Code", "The Kronecker Delta of Truth"],
        description: "Long-form essays. Not blog posts. Essays on epistemology, ethics, and the philosophy of technology.",
        essays: [
            {
                title: "Bootloader for a New Mind",
                subtitle: "Why Your Epistemology is More Important Than Your Code",
                excerpt: "A 10,000-word dismantling of Silicon Valley's 'move fast and break things' ethos, arguing that without a coherent philosophy of truth and ethics, you're not building—you're generating cognitive pollution.",
                wordCount: "10,000",
                content: [
                    "It includes executable pseudocode for a 'Reality Sanity Check' routine.",
                    "Before you write a single line of code, you need a theory of truth. Before you design a product, you need a theory of value. Before you scale, you need a theory of consequences.",
                    "Most technologists import their epistemology unconsciously—from VC pitch decks, from startup mythology, from the implicit assumptions of their tools. This is cognitive debt with compound interest.",
                ],
            },
            {
                title: "Against Frameworkism",
                subtitle: "The Tyranny of Invisible Abstraction",
                excerpt: "A polemic against the blind adoption of tools (React, Kubernetes, Agile) without understanding the worldviews they embed.",
                content: [
                    "It traces the philosophical lineage of React's functional components back to 18th-century rationalism and asks if we're building better UIs or just more elegant cages.",
                    "Every framework is a frozen philosophy. When you npm install, you're not just adding dependencies—you're adopting a worldview. The question is whether you chose it or it chose you.",
                ],
            },
            {
                title: "The Hacker and the Mystic",
                subtitle: "A Dialogue in the Noosphere",
                excerpt: "A comparison of the debugger's mindset (stepping through reality, looking for state mismatches) and the contemplative's path (seeking direct, unmediated experience).",
                content: [
                    "Argues that both are engaged in the same fundamental act: piercing through illusion.",
                    "The hacker asks: 'What is the system actually doing vs. what it claims to do?' The mystic asks: 'What is reality actually like vs. what my mind tells me?' Same question, different debuggers.",
                ],
            },
        ],
    },
    {
        path: "/COMPUTATIONAL/ONTOLOGY",
        title: "Computational Ontology",
        tagCloud: ["Type Theory as Metaphysics", "The Gödelian Interface", "Undecidable UI States", "Lambda Calculus as Ritual", "APL", "Forth", "Lisp"],
        description: "A live coding environment and treatise. Exploring computation as a lens for understanding existence.",
        essays: [
            {
                title: "The Un-language Project",
                subtitle: "A Programming Language Designed for Thought",
                excerpt: "A spec for a programming language with no definitive syntax—it morphs based on the problem domain.",
                content: [
                    "Writing a physics simulation, its notation borrows from tensor calculus. Crafting a poem, it adopts metrical and rhyming structures.",
                    "The website includes an interpreter running in WASM, with example 'thoughts' that are half-code, half-essay.",
                    "Language shapes thought. Most programming languages shape thought toward the concerns of the machine. What if we optimized for the concerns of the thinker?",
                ],
            },
            {
                title: "What Does a Database Dream Of?",
                subtitle: "Latent Philosophical Assumptions in Data Models",
                excerpt: "Comparing relational, document, and graph databases as mirrors of different worldviews.",
                content: [
                    "Relational (Cartesian, ordered): The world is made of discrete entities with fixed properties. Relations are external to the things related.",
                    "Document (fluid, narrative): The world is made of stories. Context is everything. Structure emerges from content.",
                    "Graph (relational, interconnected): Everything is connected. Identity is constituted by relationships. There are no atoms, only networks.",
                    "Interactive diagrams show how shifting from SQL to Cypher literally changes how you can conceive of a problem.",
                ],
            },
            {
                title: "Library of Babel for Code Snippets",
                subtitle: "A Generator of All Possible Functions",
                excerpt: "A live, ticking generator that produces every possible valid function of n lines in a given language.",
                content: [
                    "It highlights the staggering rarity of useful code in the space of all possible code—a visceral demonstration of information theory and creativity.",
                    "If meaning is rare, then finding it is an act of cosmological significance. Every working program is a miracle of selection from an infinite void of noise.",
                ],
            },
        ],
    },
    {
        path: "/AESTHETICS/OF/RESISTANCE",
        title: "Aesthetics of Resistance",
        tagCloud: ["Glitch Art", "Brutalist Web Design", "Vaporwave", "Hauntology", "Anarcho-Typography", "Analog Revival"],
        description: "Visual and auditory experiments. Art as weapon, design as ideology.",
        essays: [
            {
                title: "The Brutality of Pixels",
                subtitle: "UI Elements Stripped to Bare Minimum",
                excerpt: "A gallery of UI at absolute minimums: buttons as bare elements, borders as 1px outlines, animations with two frames.",
                content: [
                    "Each example is paired with a performance metric: DOM Nodes: 1 | Render Time: 0.2ms | Conceptual Weight: MAX.",
                    "In an age of bloat, minimalism is radical. In an age of manipulation, transparency is resistance. In an age of distraction, clarity is power.",
                ],
            },
            {
                title: "Datamosh of the Soul",
                subtitle: "Glitch Art as Truth-Telling",
                excerpt: "Video art pieces created by corrupting I-frames of corporate advertising, political speeches, and TED Talks.",
                content: [
                    "The resulting glitches are treated as 'visual truth-telling,' revealing the underlying data structures of persuasion.",
                    "Accompanied by an essay on the glitch as a hermeneutic tool. When you break the compression, you see what was being hidden by smoothness.",
                ],
            },
            {
                title: "Fonts That Fight Back",
                subtitle: "Typography as Ideological Resistance",
                excerpt: "A downloadable typeface called 'Protesta' that subtly mutates its glyphs over time or based on context.",
                content: [
                    "At random intervals (or based on system time, or when it detects certain keywords), specific glyphs subtly mutate. An 'a' might gain a serif, an 'e' might close up.",
                    "It's a statement on the instability of language and the tyranny of consistent branding. Your letters refuse to be identical. Your words resist commodification.",
                ],
            },
        ],
    },
    {
        path: "/PRAGMATICA/ARCANA",
        title: "Pragmatica Arcana",
        tagCloud: ["Operational Security for Poets", "Dead Drops", "Zerocopy Networking", "RF Retroreflectors", "SCIF Design on a Budget", "Lockpicking"],
        description: "Hyper-practical guides to obscure, powerful skills. The tradecraft of the sovereign individual.",
        essays: [
            {
                title: "Building a Personal Intelligence Agency",
                subtitle: "For Your Own Life",
                excerpt: "A step-by-step guide to escaping the panopticon. Not just 'use Signal.'",
                content: [
                    "This is about threat modeling, creating airtight personas, understanding metadata, setting up your own mail server with aggressive filtering, using a Pi-hole with custom blocklists, and the philosophy of 'data minimalism.'",
                    "It includes a flowchart: 'Should you post that? A Decision Tree for the Digitally Exposed.'",
                    "Privacy is not about hiding. Privacy is about controlling the context in which you are understood.",
                ],
            },
            {
                title: "From Zero to Heroin(e)",
                subtitle: "A Pharmacopoeia of Cognitive Enhancers (Legal, Ethical, Historical)",
                excerpt: "A brutally objective survey of nootropics, from caffeine and L-theanine to the racetams and modafinil.",
                content: [
                    "It includes personal pharmacokinetic data, sourced from a decade of self-experimentation, presented as beautiful, interactive graphs.",
                    "The conclusion is sobering: 'The best cognitive enhancer is 7.5 hours of sleep, followed by deep work. This document is for when that fails.'",
                ],
            },
            {
                title: "The Art of the Dead Drop",
                subtitle: "Analog Solutions for Digital Paranoia",
                excerpt: "Instructions for physical hidden locations to pass information, building numbers stations with RPi and SDR.",
                content: [
                    "Instructions for creating and using dead drops (physical hidden locations to pass information), building a numbers station with an RPi and an SDR, and basic fieldcraft for the everyday person.",
                    "Framed not as paranoia, but as a recovery of personal agency and the joy of analog communication.",
                ],
            },
        ],
    },
    {
        path: "/LIBER/EX/INFERIS",
        title: "Liber Ex Inferis",
        tagCloud: ["Failed Projects", "Core Dumps of the Mind", "Unanswerable Questions", "Beautiful Catastrophes"],
        description: "The Book From Hell. The raw, unedited backstage. Where ideas go to die and be resurrected.",
        essays: [
            {
                title: "The Graveyard",
                subtitle: "Every Project I've Abandoned",
                excerpt: "A list of every project I've abandoned, with a post-mortem for each.",
                content: [
                    "The programming language that was too slow. The novel whose plot dissolved into quantum superposition. The startup idea that was brilliant, unethical, and impossible.",
                    "Each failure is tagged with lessons: FAILURE: ARCHITECTURAL | LESSON: NEVER WRITE YOUR OWN DATABASE.",
                    "Displaying failures publicly is not vulnerability theater. It's scientific honesty. Hiding failures is fraud.",
                ],
            },
            {
                title: "The Question Engine",
                subtitle: "Procedurally Generated Profundity",
                excerpt: "An infinite scroll of profound, unanswerable questions. Visitors can contribute.",
                content: [
                    "'If a neural network trained on all human art generates a masterpiece, who is the artist?'",
                    "'Is a universe simulated down to the quantum level indistinguishable from a real one, or is the act of simulation itself a lower-fidelity filter?'",
                    "The engine uses GPT-esque models (trained on my own corpus) to generate new, semantically related questions.",
                ],
            },
            {
                title: "Core Dumps",
                subtitle: "Digital Archaeology",
                excerpt: "Literal, uncommented, often-broken code snippets from the depths of old hard drives.",
                content: [
                    "A 300-line Perl script from 2003 that converts images to ASCII. A failed attempt to implement a neural network in Excel formulas.",
                    "Presented as found art, digital archaeology. These are the fossils of thought, preserved in amber of obsolete file formats.",
                ],
            },
        ],
    },
];

export const primeAxioms = [
    {
        number: 1,
        title: "The Universe is a Hackable System",
        content: "Physical laws, biological processes, economic models, societal structures—these are not sacred texts. They are code. Some is compiled (physics), some is interpreted (culture), all of it can be reverse-engineered, debugged, and rewritten.",
    },
    {
        number: 2,
        title: "Truth is a Function of Leverage",
        content: "What is 'true' in a boardroom is not 'true' in a particle accelerator. Objective reality exists, but our access to it is filtered through lenses of power, narrative, and incentive.",
    },
    {
        number: 3,
        title: "All Hierarchies Are Temporary",
        content: "From empires to tech monopolies to academic institutions, they are all sandcastles. The polymath's role is to spot the next beach while everyone is still perfecting their bucket designs on the last one.",
    },
    {
        number: 4,
        title: "The Mind is the Ultimate Sovereign Territory",
        content: "Your attention, your cognition, your emotional state—this is the only truly defensible ground. Every institution on earth is fighting a war for this territory. To win, you must become a master of your own internal state.",
    },
    {
        number: 5,
        title: "Sentience is the Universe's Bug, Not a Feature",
        content: "Consciousness is a glorious, chaotic, inefficient anomaly. It is not the pinnacle of evolution; it is a bizarre side-effect that has granted us the terrifying power to ask 'why?' and then change the answer.",
    },
];
