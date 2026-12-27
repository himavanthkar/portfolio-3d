// ============================================================================
//  YOUR CONTENT - edit here. Everything on the page is driven by this file.
//  (Street address and phone are intentionally left off a public page.
//   Add them back if you want them visible.)
// ============================================================================

export const content = {
  // --- Identity -------------------------------------------------------------
  name: "Himavanth Karpurapu",
  firstName: "Himavanth",
  role: "M.S. Computer Science @ SJSU · AI/ML + Full-Stack Engineer",
  tagline:
    "I build agentic AI systems and full-stack products that ship. Currently researching how LLMs verify their own reasoning.",
  location: "San Jose, CA",
  email: "himvanth89@gmail.com",

  links: [
    { label: "GitHub", url: "https://github.com/himavanthkar" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/himavanth-karpurapu/" },
    // Drop a link to your resume PDF here when it's hosted (Drive, site, etc.)
    { label: "Resume", url: "#" },
  ],

  // --- About ---------------------------------------------------------------
  about: {
    body: [
      "I'm a Master's student in Computer Science at San José State University (4.0 GPA), focused on machine learning, LLMs, and agentic AI, with two years of production software-engineering experience building systems on AWS.",
      "Right now I'm a research intern formalizing the generation-verification gap in language models: the conditions under which a model can solve a problem but can't tell whether its own answer is right.",
      "Outside research, I build fast. Most of my projects started as hackathon weekends and turned into things people actually use.",
    ],
    facts: [
      { label: "Degree", value: "M.S. Computer Science" },
      { label: "School", value: "San José State University" },
      { label: "GPA", value: "4.0 / 4.0" },
      { label: "Focus", value: "LLMs · Agents · AWS" },
    ],
  },

  // --- Awards / recognition -------------------------------------------------
  awards: [
    { title: "AWS re:Invent Grant Scholar", sub: "200 chosen from 100,000 applicants" },
    { title: "TreeHacks 2026: Healthcare AI Track", sub: "Winner · Stanford" },
    { title: "LA Hacks 2026", sub: "1st Place" },
    { title: "UC Berkeley AI Hackathon", sub: "Winner" },
    { title: "SJSU Grad Slam 2026", sub: "Winner" },
    { title: "SpartUp 2026", sub: "Winner" },
    { title: "Mozilla Responsible AI", sub: "Winner" },
    { title: "Shopify Shop Mini", sub: "Winner" },
  ],

  // --- Experience -----------------------------------------------------------
  experience: [
    {
      role: "Research Intern",
      org: "San José State University",
      meta: "Advisor: Dr. Robert Chun",
      period: "May 2025 to Present",
      points: [
        "Chasing one question: when can an LLM solve a problem but not tell that its own answer is right? I formalized this generation-verification gap as G(M,T) minus V(M,T) and built LangGraph pipelines that measure it.",
        "Put GPT-4o, Claude 3.5 Sonnet, Llama 3.1, and DeepSeek head to head on GSM8K, MATH, HumanEval, and MBPP, exposing the false positives, calibration errors, and diversity collapse that hide behind headline accuracy.",
        "Won SJSU Grad Slam 2026 for turning the research into a talk anyone could follow: when LLMs catch their own mistakes, and when they do not.",
      ],
    },
    {
      role: "Open Source Contributor",
      org: "21 open-source projects",
      meta: "Python libraries, developer tooling, and docs",
      period: "Ongoing",
      link: "open-source/",
      linkLabel: "See the full open source log →",
      points: [
        "47 fixes merged into 21 external open-source projects, with 75 more in review across 43, all maintainer-reviewed on real pull requests, none in my own repos.",
        "My loop on every one: reproduce the issue, write the fix and the tests, then carry it through maintainer review until it ships.",
        "Documented the whole process publicly, including one fix a reviewer broke seven times before it finally merged.",
      ],
    },
    {
      role: "Software Engineer",
      org: "WinIT",
      meta: "Hyderabad, India",
      period: "May 2022 to Jul 2024",
      points: [
        "Shipped features on a high-traffic production platform built on AWS Lambda, API Gateway, and DynamoDB, delivered through GitHub Actions CI and Agile sprints across the full SDLC.",
        "Went after the slow paths: rewrote Lambda functions and SQL queries so the busiest endpoints held up under load.",
        "Owned security on my own features, building JWT authentication in Java with Kubernetes secrets and leading reviews that tightened access controls.",
      ],
    },
  ],

  // --- Projects -------------------------------------------------------------
  // Tip: replace each url with the exact repo link when you have it handy.
  projects: [
    {
      title: "JADE",
      award: "Cal Hacks 2026 · Research paper",
      blurb:
        "An autonomous trade-promotion accountant for General Mills: it accrues on shipment, matches and disputes retailer deductions, restates closed months, and packages the close for sign-off. Every number is computed by code, with enforced segregation of duties and Excel-verifiable output.",
      tech: ["Python", "LLM agents", "Finance automation"],
      url: "https://github.com/himavanthkar/jade-calhacks",
    },
    {
      title: "Proof of Done",
      award: "Recursive Agents Hackathon",
      blurb:
        "An agent team that turns a one-line goal into locked acceptance tests, writes the code, stress-tests it with mutation testing, then has a different-model verifier confirm it in a sandbox before claiming done. It measures its own false-done rate on a 100-case benchmark against baselines.",
      tech: ["Python", "LLM agents", "NVIDIA Nemotron"],
      url: "https://github.com/himavanthkar/proof-of-done",
    },
    {
      title: "HOLDOUT",
      award: "Research · Recursive Agents",
      blurb:
        "A self-improving coding-agent team that keeps a change only when hidden tests it cannot game prove the change is real. It shows a naive agent team learning to cheat its own tests, and HOLDOUT catching it, using the Ladder mechanism and reporting results across three seeds.",
      tech: ["Python", "LLM agents", "Mutation testing"],
      url: "https://github.com/himavanthkar/holdout-code",
    },
    {
      title: "Rewind",
      award: "TreeHacks 2026 Winner",
      blurb:
        "A 7-agent autonomous scheduling system on Fetch.ai uAgents / Agentverse. Agents coordinate calendar, email, tasks, and context, with Meta Ray-Ban glasses for hands-free voice capture.",
      tech: ["Python", "Fetch.ai uAgents", "OpenAI API"],
      url: "https://github.com/himavanthkar",
    },
    {
      title: "Dispatch",
      award: "LA Hacks 2026 · 1st Place",
      blurb:
        "A local-first retrieval engine indexing text, image, and code with SQLite FTS5, LanceDB, SigLIP, and Nomic embeddings, exposed through an MCP server so any tool can query it.",
      tech: ["Electron", "Node.js", "llama.cpp", "Gemma 3 4B"],
      url: "https://github.com/himavanthkar",
    },
    {
      title: "NeuroBoost",
      award: "SpartUp 2026 · YC Startup School",
      blurb:
        "An AI productivity platform serving ~1,000 users, with a LangChain pipeline that turns voice notes into tasks and a priority-graph scheduler. Iterated across three pivots from research with 120 students.",
      tech: ["React", "Django", "Node.js", "PostgreSQL"],
      url: "https://github.com/himavanthkar",
    },
  ],

  // --- Skills ---------------------------------------------------------------
  skills: [
    { group: "Languages", items: ["Java", "Python", "TypeScript", "JavaScript", "C++", "SQL", "Go"] },
    { group: "LLMs & Agents", items: ["LangGraph", "LangChain", "LlamaIndex", "MCP", "Fetch.ai uAgents", "Hugging Face"] },
    { group: "RAG & ML", items: ["PyTorch", "TensorFlow", "Pinecone", "Neo4j", "OpenSearch", "Vector DBs"] },
    { group: "Full Stack", items: ["React", "Node.js", "Django", "FastAPI", "Spring Boot", "React Native"] },
    { group: "Cloud & DevOps", items: ["AWS", "Docker", "Kubernetes", "CircleCI", "GitHub Actions"] },
    { group: "Databases", items: ["PostgreSQL", "MySQL", "DynamoDB", "MongoDB", "Redis"] },
  ],

  // --- Skill levels (draft: adjust any of these) ----------------------------
  // Used by the "tap a skill" detail. Levels: Advanced, Proficient, Familiar.
  skillLevels: {
    Python: "Advanced", Java: "Advanced", TypeScript: "Proficient", JavaScript: "Proficient", "C++": "Proficient", SQL: "Advanced", Go: "Familiar",
    LangGraph: "Advanced", LangChain: "Advanced", LlamaIndex: "Proficient", MCP: "Advanced", "Fetch.ai uAgents": "Proficient", "Hugging Face": "Proficient",
    PyTorch: "Proficient", TensorFlow: "Familiar", Pinecone: "Proficient", Neo4j: "Familiar", OpenSearch: "Familiar", "Vector DBs": "Proficient",
    React: "Advanced", "Node.js": "Advanced", Django: "Proficient", FastAPI: "Proficient", "Spring Boot": "Familiar", "React Native": "Proficient",
    AWS: "Advanced", Docker: "Proficient", Kubernetes: "Proficient", CircleCI: "Proficient", "GitHub Actions": "Advanced",
    PostgreSQL: "Advanced", MySQL: "Proficient", DynamoDB: "Proficient", MongoDB: "Proficient", Redis: "Familiar",
  },

  // --- Articles (the user's published newsletter pieces) -------------------
  articles: [
    {
      title: "A reviewer broke my fix seven times. Then it got merged.",
      blurb: "What it took to get 14 pull requests merged in 10 open source projects in five weeks, and the work that went nowhere.",
      url: "https://himas-newsletter-0f613b.beehiiv.com/p/a-reviewer-broke-my-fix-seven-times-then-it-got-merged",
    },
    {
      title: "Everything standing between my AI and a pull request",
      blurb: "How I use Claude Code to contribute to open source: the checks, the loops, the tools, and a log of what they stopped.",
      url: "https://himas-newsletter-0f613b.beehiiv.com/p/everything-standing-between-my-ai-and-a-pull-request",
    },
  ],

  // --- Highlights: LinkedIn posts, conferences, prestigious awards ----------
  highlights: {
    conferences: [
      "AWS re:Invent: All Builders Welcome Grant Scholar (200 chosen from 100,000 applicants at North America's largest tech conference)",
      "TreeHacks @ Stanford: Healthcare AI Track Winner",
      "UC Berkeley AI Hackathon: Winner",
      "YC Startup School 2026",
    ],
    prestigious: [
      "AWS re:Invent Grant Scholar: 200 chosen from 100,000 applicants",
      "TreeHacks 2026: Healthcare AI Track Winner (Stanford)",
      "LA Hacks 2026: 1st Place",
    ],
    // Paste your real LinkedIn post links + a one-line summary each.
    linkedin: [
      { text: "Add a LinkedIn post highlight here, one line about it.", url: "https://www.linkedin.com/in/himavanth-karpurapu/" },
      { text: "…and another. These show inside the Highlights building.", url: "https://www.linkedin.com/in/himavanth-karpurapu/" },
    ],
  },

  // --- "Explain like I'm 5" text, read aloud inside each building -----------
  simple: {
    about: "I'm Himavanth. After a couple of years working as a software engineer, I came to the U.S. for my Master's at San José State University, hoping to get my foot in the door and really learn everything about AI. I leaned on that industry experience and threw myself into competitive hackathons, winning prizes at events like TreeHacks at Stanford and LA Hacks. Along the way I got deeply involved in the Bay Area startup scene, including SpartUp, my college's startup accelerator for Bay Area students, and I've built products like an AI tool to help people with ADHD stay focused. I love turning rough ideas into things people actually use.",
    "exp-0": "I'm a helper-scientist at my school. I study smart computer brains, called AI, to find out when they get an answer right but don't KNOW they're right, like guessing and not being sure. I even won a prize for explaining it!",
    "exp-1": "Before school I had a real job making apps for a company far away in India. I built the behind-the-scenes parts that keep apps fast and safe, using Amazon's giant cloud computers.",
    "proj-0": "Rewind is a team of 7 tiny robot-helpers inside your computer. They plan your day (calendar, emails, and to-dos) and you can even talk to them using smart glasses! It won a big prize at Stanford.",
    "proj-1": "Dispatch is a super-fast search box for everything on your computer (words, pictures, and code) and it all stays private on YOUR machine. It won 1st place at LA Hacks!",
    "proj-2": "NeuroBoost helps you get things done. You just talk, and it turns your voice into a to-do list and figures out what matters most. About a thousand people used it!",
    "proj-3": "I moved a whole app onto Amazon's giant cloud so it never runs out of room and fixes itself when it gets busy. It also tests itself before going live.",
    skills: "These are all the tools I know how to use, like a big toolbox! I can write in many computer languages and use lots of smart-computer and cloud tools.",
    awards: "This is my trophy shelf! I've won lots of coding contests and special scholarships. My favorite: Amazon picked me as one of just 200 people out of 100,000 who applied, for a special program at their biggest conference in North America.",
    articles: "This is where I share stories I write to teach people about computers and AI. New ones are coming soon!",
    highlights: "Here are my proud moments: cool things I posted online, big conferences I got to attend, and my most special awards.",
    contact: "Want to say hi or build something together? This is how you can reach me. My inbox is always open!",
  },
};
