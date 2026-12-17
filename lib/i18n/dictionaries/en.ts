// Canonical dictionary — its shape (via `typeof`) is the Dictionary type
// that lib/i18n/dictionaries/uk.ts must also satisfy.

type PillarId = "build" | "create" | "agents" | "grow" | "erp";

// Explicitly typed (rather than left to plain object-literal inference) so
// every pillar shares one shape — otherwise TS infers a distinct type per
// pillar (since e.g. only "create" has `highlight`) and `getPillars()`
// can't access `.flow` / `.highlight` on the resulting union.
type PillarText = {
  id: PillarId;
  code: string;
  name: string;
  short: string;
  statement: string;
  description: string;
  deliverables: string[];
  flow?: string[];
  highlight?: { title: string; description: string };
};

// Explicitly typed so `pillar` stays the literal union instead of widening
// to `string`, which lib/content/projects.ts's ProjectMeta type requires.
type ProjectText = {
  slug: string;
  tag: string;
  pillar: PillarId;
  title: string;
  summary: string;
  challenge: string;
  strategy: string;
  ai: string;
  build: string;
  automation: string;
  result: string;
};

const dict = {
  site: {
    tagline: "From idea to digital system.",
    description: "We combine AI, design and technology to turn ideas into working digital systems.",
    ogDescription:
      "AGAT Studio is an AI / digital agency. We build websites, AI creative, AI agents and automation — as one connected digital system.",
  },

  common: {
    skipToContent: "Skip to content",
  },

  languageSwitcher: {
    ariaLabel: "Change language",
  },

  nav: {
    work: "Work",
    services: "Services",
    process: "Process",
    lab: "Lab",
    about: "About",
    contact: "Contact",
    startProject: "Start a project",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    primaryAriaLabel: "Primary",
    mobileAriaLabel: "Mobile",
  },

  hero: {
    eyebrow: "AI / Digital Agency",
    titleLine1: "From idea to",
    titleLine2: "digital system.",
    description:
      "We combine AI, design and technology to turn ideas into working digital systems — websites, AI creative, agents and automation, built as one connected whole.",
    ctaPrimary: "Start a project",
    ctaSecondary: "See our work",
    flowAriaLabel: "How an idea becomes a system",
    flow: ["Idea", "Strategy", "AI", "Design", "Code", "Automation", "Result"],
  },

  brandStatement: {
    line1: "AI is the engine.",
    line2: "Human thinking is the direction.",
    acceleratesTitle: "AI accelerates",
    acceleratesText:
      "Research, ideation, generation, automation, analysis and optimization — the parts of the process that benefit from speed and scale.",
    definesTitle: "Human thinking defines",
    definesText:
      "Strategy, taste, storytelling, art direction, quality control and decision making — the parts that decide whether the work is actually good.",
  },

  pillarsSection: {
    eyebrow: "What we build",
    title: "Five disciplines. One system.",
    exploreCta: "Explore",
  },

  pillars: {
    build: {
      id: "build",
      code: "01",
      name: "AGAT BUILD",
      short: "Digital products & websites",
      statement: "We build digital products that turn ideas into real experiences.",
      description:
        "Corporate sites, product launches, portfolios and full web applications — designed and shipped as one connected system, not a stack of disconnected pages.",
      deliverables: [
        "Corporate websites",
        "Business websites",
        "Landing pages",
        "Portfolios",
        "E-commerce",
        "SaaS websites",
        "Web applications",
        "AI-powered websites",
        "Interactive experiences",
      ],
      flow: ["Strategy", "UX", "UI", "Development", "Launch", "Support"],
    } as PillarText,
    create: {
      id: "create",
      code: "02",
      name: "AGAT CREATE",
      short: "AI creative studio",
      statement: "A full creative studio, running on AI production.",
      description:
        "Visuals, campaigns and content built with AI-assisted generation and edited by a human eye — so quality never depends on a shoot date or a studio booking.",
      deliverables: [
        "AI photoshoots",
        "Virtual photography",
        "AI portraits",
        "Product visualization",
        "Advertising creatives",
        "AI-generated images",
        "Image editing",
        "AI video",
        "Reels",
        "Shorts",
        "Social media content",
        "Carousels",
        "Presentations",
        "Pitch decks",
        "Visual identity",
        "Advertising materials",
        "Campaign visuals",
      ],
      highlight: {
        title: "AI Virtual Photoshoots",
        description:
          "You don't always need a physical set. We can build conceptual advertising and image campaigns — fashion, product, personal brand — entirely through AI-driven virtual photography.",
      },
    } as PillarText,
    agents: {
      id: "agents",
      code: "03",
      name: "AGAT AGENTS",
      short: "AI agents & automation",
      statement: "Less manual work. Faster processes. More automation.",
      description:
        "We connect the tools your team already uses and put AI agents in the gaps — answering, qualifying, researching and routing, so people spend time on what actually needs a human.",
      deliverables: [
        "AI agents",
        "AI assistants",
        "Chatbots",
        "Customer support agents",
        "Sales assistants",
        "Lead qualification agents",
        "Research agents",
        "Content agents",
        "Internal business assistants",
        "Workflow automation",
        "API integrations",
        "n8n workflows",
        "Make automation",
      ],
    } as PillarText,
    grow: {
      id: "grow",
      code: "04",
      name: "AGAT GROW",
      short: "Digital growth & continuous development",
      statement: "We don't just launch your digital system. We help it evolve.",
      description:
        "Launch is a starting point. AGAT Grow keeps the system healthy — technically, visually and in how well it's found, on search engines and in AI answers alike.",
      deliverables: [
        "SEO",
        "GEO / AI-search optimization",
        "Analytics",
        "Content systems",
        "Social media content",
        "Website maintenance",
        "Performance optimization",
        "Website improvements",
        "New landing pages",
        "Conversion optimization",
        "AI chatbot integration",
        "Ongoing digital development",
      ],
    } as PillarText,
    erp: {
      id: "erp",
      code: "05",
      name: "AGAT ERP",
      short: "Odoo ERP & business systems",
      statement: "One control center for the business instead of a dozen spreadsheets and apps.",
      description:
        "We implement Odoo as a single system for sales, inventory, purchasing, accounting and the team — configured around how the business actually works, with data migration, team training and support after launch. On top of the ERP we add AI assistants and automation so the system works for you.",
      deliverables: [
        "Turnkey Odoo implementation",
        "Business process audit & mapping",
        "CRM & sales",
        "Inventory & purchasing",
        "Manufacturing",
        "Accounting & document flow",
        "Website & online store integration",
        "Delivery, marketplace & bank integrations",
        "Data migration from Excel and other systems",
        "Custom modules for your processes",
        "Team training",
        "Technical support",
        "AI assistants & automation in Odoo",
      ],
      flow: ["Audit", "Setup", "Migration", "Training", "Launch", "Support"],
    } as PillarText,
  },

  showcase: {
    eyebrow: "Show, don't tell",
    title: "What can AGAT create?",
    ariaLabel: "Showcase categories",
    items: [
      { key: "website", label: "Website", pillar: "build" },
      { key: "ai-photo", label: "AI Photo", pillar: "create" },
      { key: "ai-agent", label: "AI Agent", pillar: "agents" },
      { key: "reel", label: "Reel", pillar: "create" },
      { key: "carousel", label: "Carousel", pillar: "create" },
      { key: "presentation", label: "Presentation", pillar: "create" },
      { key: "brand", label: "Brand", pillar: "build" },
      { key: "automation", label: "Automation", pillar: "agents" },
      { key: "dashboard", label: "Dashboard", pillar: "grow" },
      { key: "e-commerce", label: "E-commerce", pillar: "build" },
    ],
  },

  system: {
    eyebrow: "The AGAT system",
    titleLine1: "One idea.",
    titleLine2: "Many digital layers.",
    description:
      "Most businesses end up briefing seven different vendors for seven disconnected pieces. AGAT builds them as one system — so the brand, the site, the content and the automation all speak to each other.",
    layers: [
      { label: "Idea", note: "Where every project starts" },
      { label: "Brand", note: "Positioning, voice, visual identity" },
      { label: "Website", note: "The system's front door" },
      { label: "Content", note: "Visuals, video, social" },
      { label: "AI Agent", note: "Answers, qualifies, routes" },
      { label: "Automation", note: "Connects the tools you already use" },
      { label: "ERP system", note: "Sales, inventory and accounting in Odoo" },
      { label: "Analytics", note: "What's actually working" },
      { label: "Growth", note: "Continuous iteration" },
    ],
  },

  processSection: {
    eyebrow: "How we build",
    title: "Six steps. No guesswork.",
    steps: [
      {
        code: "01",
        title: "Discover",
        description: "Understand the business, audience and problem.",
        detail:
          "We start with the business, not the deliverable — who it serves, what's actually blocking growth, and what a working system would need to do.",
      },
      {
        code: "02",
        title: "Strategize",
        description: "Define the digital architecture.",
        detail:
          "We map how the pieces connect — site, content, agents, automation — into one architecture instead of a list of separate tasks.",
      },
      {
        code: "03",
        title: "Create",
        description: "Generate and test creative directions using AI.",
        detail:
          "AI lets us explore far more directions than a traditional process — visuals, copy, layouts — before we commit design time to one.",
      },
      {
        code: "04",
        title: "Build",
        description: "Turn the strongest concept into a working product.",
        detail:
          "The chosen direction becomes real: designed, built and tested as a production-ready product, not a static mockup.",
      },
      {
        code: "05",
        title: "Connect",
        description: "Add AI agents, automation and integrations.",
        detail:
          "We wire the system together — agents, forms, CRM, analytics — so it runs with less manual work from day one.",
      },
      {
        code: "06",
        title: "Grow",
        description: "Measure, optimize and continuously improve.",
        detail:
          "Launch is the start of the data. We use it to keep improving performance, content and conversion over time.",
      },
    ],
  },

  portfolioSection: {
    eyebrow: "Selected work",
    title: "What we've built.",
    description:
      "AGAT is a new studio. This is our real work: concepts for companies, a demo store and our own Odoo jewelry store. Each one is labeled exactly as it is.",
    viewAllCta: "View all work",
  },

  projects: [
    {
      slug: "stalcraft",
      tag: "CONCEPT",
      pillar: "build",
      title: "StalCraft — B2B Website for a Steel Fibre Manufacturer",
      summary:
        "A concept website for a Ukrainian steel fibre manufacturer: catalogue, price list and a dosage calculator that lets an engineer size an order right on the site.",
      challenge:
        "A technical product for builders and engineers that is hard to sell with photos and tables alone: buyers need to know how much fibre their specific project requires.",
      strategy:
        "Turn the site into an engineer's tool: a dosage calculator, application pages by project type and a map of examples instead of generic claims about quality.",
      ai: "We built the structure, copy in four languages and code together with AI, and checked every calculation and phrase by hand.",
      build:
        "A static Next.js site in four languages (UA, EN, DE, PL): calculator with CSV and PDF export, price list, catalogue, 15 application pages and a map of 20 projects.",
      automation: "Dosage calculation and quote data happen in the browser, with no manual work from a sales manager.",
      result: "A concept shown with the company's permission. Reference projects and certificate numbers in it are illustrative.",
    } as ProjectText,
    {
      slug: "trofey",
      tag: "DEMO",
      pillar: "build",
      title: "TROFEY — Fishing Gear Online Store",
      summary:
        "A demo store for anglers with catalogue, cart, favourites, search and a quiz that builds a tackle set from four questions.",
      challenge:
        "A beginner angler gets lost among hundreds of rods, reels and lures and doesn't know what suits their water and target fish.",
      strategy:
        "Combine a regular store with an adviser: a tackle-picking quiz, short guides and clear specs next to every product.",
      ai: "Design, copy and code were created together with AI; we checked photos, specs and the quiz logic by hand.",
      build:
        "A Next.js 16 and React 19 store: category catalogue, product pages, cart, favourites, quick search, a four-step quiz and a guides section.",
      automation: "The quiz assembles a balanced set by fish, water, technique and budget.",
      result: "A demo store: products, brands and specs are fictional, and orders are not processed.",
    } as ProjectText,
    {
      slug: "agat-jewelry",
      tag: "OWN PROJECT",
      pillar: "erp",
      title: "AGAT Jewelry — Odoo Jewelry Store with Fiscal Receipts",
      summary:
        "Our own jewelry online store on Odoo 19 with a custom theme and fiscal modules for Checkbox and Ukrainian software cash registers (PRRO).",
      challenge:
        "An online store in Ukraine must issue fiscal receipts, and Odoo does not work with Ukrainian software cash registers out of the box.",
      strategy:
        "Run the store, stock and accounting in one Odoo system and write the modules that connect it to Ukrainian fiscal services.",
      ai: "AI helped write the modules, theme and copy; we tested the Checkbox integration with test receipts.",
      build:
        "Odoo 19 Community in Docker: a custom store theme plus Checkbox and PRRO modules that issue a receipt after payment.",
      automation: "Order, payment and fiscal receipt run as one chain, with no manual entry.",
      result: "In development: the store has not launched yet, so there are no metrics.",
    } as ProjectText,
    {
      slug: "eko-systema",
      tag: "CONCEPT",
      pillar: "build",
      title: "Eco-System — Website for an Access-Control Integrator",
      summary:
        "A concept corporate site for a company that installs video intercoms and access control for residential buildings and businesses.",
      challenge:
        "The integrator's clients, from residents' associations to offices, have different needs, and the site has to show the right solution fast and lead to a request.",
      strategy:
        "Organise services by type of building and present the equipment so a non-technical client understands what they need.",
      ai: "We built the structure, copy and code together with AI and checked the technical descriptions by hand.",
      build: "A Next.js 16 site with solutions, equipment and a request form.",
      automation: "Requests from the form land in one place instead of calls and emails across channels.",
      result: "A concept prepared to present to the company; not yet on a live domain.",
    } as ProjectText,
    {
      slug: "havryliuk-clinic",
      tag: "CONCEPT",
      pillar: "build",
      title: "Havryliuk Clinic — Dental Clinic Website",
      summary:
        "A concept for a premium bilingual dental clinic website: services, doctors, technology and appointment booking.",
      challenge:
        "Patients choose a clinic on trust, and a plain list of services and prices conveys neither the doctors' level nor the atmosphere.",
      strategy:
        "Calm premium design, dedicated service and doctor pages, honest FAQ answers and easy booking from a phone.",
      ai: "We developed the design system, copy and code together with AI, checking every screen by hand.",
      build:
        "A static Astro site in Ukrainian and English: custom design system, service and doctor pages, FAQ and a mobile booking bar.",
      automation: "The booking form and call buttons stay within reach on mobile, so a patient can book in a few taps.",
      result: "A concept: some content is still being filled in, so we show only the finished parts of the design. No real patient data is used.",
    } as ProjectText,
  ],


  workDetail: {
    backLink: "All work",
    stages: [
      { key: "challenge", label: "Challenge" },
      { key: "strategy", label: "Strategy" },
      { key: "ai", label: "AI" },
      { key: "build", label: "Build" },
      { key: "automation", label: "Automation" },
      { key: "result", label: "Result" },
    ],
    ctaStartSimilar: "Start a project like this",
    liveCta: "Open the site",
    stackLabel: "Stack",
    galleryLabel: "Screens",
  },

  labSection: {
    eyebrow: "AGAT Lab",
    title: "Where we test what's next.",
    description: "Experimental AI work — characters, video, interfaces, automation — built to explore capability ahead of client briefs.",
    enterCta: "Enter the lab",
  },

  labExperiments: [
    {
      slug: "generative-interface-studies",
      title: "Generative Interface Studies",
      category: "Experimental interfaces",
      description:
        "A series of interface layouts generated and refined through AI-assisted iteration, exploring what a fully AI-native product UI could look like.",
    },
    {
      slug: "ai-character-exploration",
      title: "AI Character Exploration",
      category: "AI characters",
      description:
        "Consistent AI-generated characters across multiple scenes and expressions — a study in identity persistence for future brand mascots.",
    },
    {
      slug: "motion-from-stills",
      title: "Motion From Stills",
      category: "AI video",
      description:
        "Turning a handful of AI-generated stills into a short motion sequence, testing how far AI video tools can stretch a limited source set.",
    },
    {
      slug: "n8n-content-pipeline",
      title: "Automated Content Pipeline",
      category: "Automation experiment",
      description:
        "An n8n workflow that drafts, formats and queues social captions from a single input brief — reviewed, never auto-published.",
    },
  ],

  tools: {
    title: "Tools we use",
    note: "Not partners or sponsors — just what we build with.",
  },

  websiteCare: {
    title: "Launch is not the end.",
    bodySuffix:
      "We keep systems technically healthy, visible in search and AI answers, and improving — not frozen the day they ship.",
    cta: "Talk about ongoing support",
  },

  brief: {
    eyebrow: "Project brief",
    title: "What are you building?",
    step1Legend: "01 — Select all that apply",
    buildingOptions: [
      "Website",
      "AI Agent",
      "AI Photoshoot",
      "AI Video",
      "Reels",
      "Carousels",
      "Brand",
      "Automation",
      "E-commerce",
      "Web App",
      "Other",
    ],
    step2Label: "02 — Tell us about your idea",
    ideaPlaceholder: "What are you trying to build, and for whom?",
    step3Legend: "03 — Budget",
    budgetOptions: ["I don't know yet", "€500–1,000", "€1,000–3,000", "€3,000–5,000", "€5,000+"],
    step4Legend: "04 — Timeline",
    timelineOptions: ["ASAP", "2–4 weeks", "1–2 months", "Flexible"],
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@company.com",
    submitCta: "Build my project brief",
    summary: {
      readyBadge: "Brief ready",
      title: "Here's your summary.",
      rowBuilding: "Building",
      rowIdea: "Idea",
      rowBudget: "Budget",
      rowTimeline: "Timeline",
      rowContact: "Contact",
      sendCta: "Send this brief by email",
      startOverCta: "Start over",
      disclaimer:
        "Sending opens your email client with this brief pre-filled — nothing is sent automatically or stored on our end.",
      subjectPrefix: "Project brief —",
      newInquiry: "New inquiry",
      mailBuilding: "Building",
      mailIdea: "Idea",
      mailBudget: "Budget",
      mailTimeline: "Timeline",
      mailName: "Name",
      mailEmail: "Email",
    },
  },

  finalCta: {
    title1: "Have an idea?",
    title2: "Let's build the system.",
    cta: "Start a project",
  },

  faqSection: {
    eyebrow: "FAQ",
    title: "Good questions.",
    items: [
      {
        question: "What does AGAT actually do?",
        answer:
          "AGAT Studio is an AI / digital agency. We build websites and digital products (AGAT Build), AI-generated creative and content (AGAT Create), AI agents and automation (AGAT Agents), ongoing SEO/GEO and growth support (AGAT Grow), and Odoo ERP & business systems (AGAT ERP) — as one connected digital system rather than five separate services.",
      },
      {
        question: "Do I need to understand AI to work with AGAT?",
        answer:
          "No. You bring the idea and the business context; we handle the strategy, design, AI production and automation. You'll see clear options and outcomes, not technical implementation detail.",
      },
      {
        question: "Do you always use AI-generated imagery instead of real photography?",
        answer:
          "No — AI virtual photography is one option, useful when a physical shoot isn't practical or a concept needs to be tested quickly. We'll recommend whichever approach fits the brief.",
      },
      {
        question: "What is GEO, and why does it matter?",
        answer:
          "GEO (generative engine optimization) is structuring a site so AI systems like ChatGPT, Claude, Gemini and Perplexity can understand and cite it accurately — alongside, not instead of, traditional SEO.",
      },
      {
        question: "Do you offer fixed pricing?",
        answer:
          "Project cost depends on scope, so we don't publish fixed rate cards. The project brief on our contact page collects your budget range and timeline so we can scope accurately before we talk.",
      },
      {
        question: "What happens after a website or system launches?",
        answer:
          "Launch is the start, not the end. AGAT Grow covers maintenance, SEO/GEO, analytics, content and ongoing improvements — available as continuous support after any project.",
      },
    ],
  },

  footer: {
    taglinePrefix: "AI / Digital Agency.",
    servicesTitle: "Services",
    companyTitle: "Company",
    socialTitle: "Social",
    services: [
      { label: "AGAT Build — websites & digital products", anchor: "#build" },
      { label: "AGAT Create — AI creative studio", anchor: "#create" },
      { label: "AGAT Agents — AI agents & automation", anchor: "#agents" },
      { label: "AGAT Grow — SEO, GEO & continuous growth", anchor: "#grow" },
      { label: "AGAT ERP — Odoo implementation & business systems", anchor: "#erp" },
    ],
    company: ["About", "Work", "Process", "Lab", "Contact"],
    legal: { privacy: "Privacy Policy", terms: "Terms" },
    rights: "All rights reserved.",
  },

  social: {
    email: "Email",
    telegram: "Telegram",
    instagram: "Instagram",
    linkedin: "LinkedIn",
  },

  aboutPage: {
    pageHero: {
      eyebrow: "About AGAT",
      title: "Why the name AGAT?",
      description:
        "Agate is a banded stone — layers, formed one on top of another, rising to a single point. That's the whole idea behind the studio: every project is a stack of layers, built in order, ending in one working system.",
    },
    block1: {
      title: "Not a website shop. Not an AI gimmick.",
      p1: "Most businesses end up briefing a different vendor for the website, the content, the automation, the ERP and the ongoing growth work — five relationships, five handoffs, five places for context to get lost.",
      p2: "AGAT builds all five as one system from the start: AGAT Build, AGAT Create, AGAT Agents, AGAT Grow and AGAT ERP. AI is what lets a small studio move at that scope without the traditional headcount — but it's still a person making every call on strategy, taste and what actually ships.",
    },
    block2: {
      title: "You bring the idea. We build the system.",
      p1: "You don't need to understand AI, prompt engineering or automation platforms to work with us. You bring the business context and the goal. We handle the strategy, the AI production, the design, the build and what keeps it running afterward.",
      p2: "AGAT is a new studio, building in the open — the work section is honest about what's a concept exploration versus a live client project, and it will grow as real projects ship.",
    },
  },

  servicesPage: {
    pageHero: {
      eyebrow: "Services",
      title: "Five disciplines. One system.",
      description:
        "AGAT doesn't sell a list of deliverables. Every engagement draws from the same five connected disciplines — as much or as little as the project needs.",
    },
  },

  workPage: {
    pageHero: {
      eyebrow: "Selected work",
      title: "What we've built.",
      description:
        "Concepts for companies, a demo store and our own Odoo jewelry store. No invented metrics: every project is labeled exactly as it is — concept, demo or own project.",
    },
  },

  processPage: {
    pageHero: {
      eyebrow: "How we build",
      title: "You bring the idea. We build the system.",
      description:
        "No black box. Six steps get every project from a first conversation to a running digital system — and stay the same whether we're shipping a landing page or a full automation stack.",
    },
  },

  labPage: {
    pageHero: {
      eyebrow: "AGAT Lab",
      title: "Where we test what's next.",
      description:
        "Experimental AI work — characters, video, interfaces, automation — built ahead of client briefs, so we already know what's possible when a real one arrives.",
    },
  },

  contactPage: {
    pageHero: {
      eyebrow: "Contact",
      title: "Have an idea? Let's build the system.",
      description: "Fill out the project brief below, or reach us directly — whichever's easier.",
    },
  },

  legal: {
    eyebrow: "Legal",
    privacy: {
      title: "Privacy Policy",
      draftNotice:
        "Draft — this page is a placeholder pending review by legal counsel before launch. It describes current practice, not a finalized legal policy.",
      p1: "This policy covers information submitted through the project brief and contact forms on this site: your name, email address and the details you choose to share about your project.",
      p2: "Submitting the project brief form does not send any data to AGAT automatically — it opens your own email client with the brief pre-filled, and nothing is transmitted or stored unless you choose to send that email.",
      p3: "If you contact us directly (email, Telegram, Instagram, LinkedIn), we use the information you provide only to respond to your inquiry and, if a project moves forward, to deliver the work. We do not sell or share your information with third parties.",
      p4Prefix: "Questions about this policy can be sent to",
    },
    terms: {
      title: "Terms",
      draftNotice:
        "Draft — this page is a placeholder pending review by legal counsel before launch. Project-specific terms (scope, payment, IP) are agreed in writing before any paid work begins.",
      p1: "This website and the concept/lab work shown on it are provided for informational purposes. Concept and AGAT Lab projects are exploratory work, not delivered client projects, and are labeled as such throughout the site.",
      p2: "Pricing shown in the project brief form (budget ranges) is indicative, used to scope a conversation — it is not a quote or a binding offer.",
      p3: "Any paid engagement with AGAT is governed by a separate written agreement covering scope, timeline, payment and intellectual property, agreed before work begins.",
      p4Prefix: "Questions about these terms can be sent to",
    },
  },

  breadcrumb: {
    home: "Home",
    services: "Services",
    work: "Work",
    process: "Process",
    lab: "Lab",
    about: "About",
    contact: "Contact",
  },

  metadata: {
    home: {
      title: "AGAT Studio — From idea to digital system.",
      description: "We combine AI, design and technology to turn ideas into working digital systems.",
    },
    services: {
      title: "Services",
      description:
        "Five connected disciplines: AGAT Build (websites & digital products), AGAT Create (AI creative studio), AGAT Agents (AI agents & automation), AGAT Grow (SEO, GEO & continuous growth) and AGAT ERP (Odoo implementation & business systems).",
    },
    work: {
      title: "Work",
      description:
        "AGAT concept explorations and AGAT Lab experiments across websites, AI creative, agents and automation — clearly labeled, no invented clients or metrics.",
    },
    process: {
      title: "Process",
      description:
        "How AGAT works: Discover, Strategize, Create, Build, Connect, Grow — six steps from idea to a running digital system.",
    },
    lab: {
      title: "Lab",
      description:
        "AGAT Lab — experimental AI work in characters, video, interfaces and automation, built to explore capability ahead of client briefs.",
    },
    about: {
      title: "About",
      description:
        "AGAT Studio is an AI / digital agency built around one idea: idea, strategy, AI, design, product, automation and growth as one connected digital system.",
    },
    contact: {
      title: "Contact",
      description:
        "Start a project with AGAT. Fill out a short project brief, or reach us directly by email, Telegram, Instagram or LinkedIn.",
    },
    privacy: {
      title: "Privacy Policy",
      description: "How AGAT handles the information you share with us.",
    },
    terms: {
      title: "Terms",
      description: "The terms that apply to using this website and working with AGAT.",
    },
  },
};

export default dict;
export type Dictionary = typeof dict;
