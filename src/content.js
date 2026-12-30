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
  calendly: "https://calendly.com/himvanth89/30min",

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
      role: "Research Assistant",
      org: "San José State University",
      meta: "Advisor: Dr. Robert Chun · Master's thesis",
      period: "May 2025 to Present",
      points: [
        "The thesis question: when an LLM judge calls a solution correct, how often is that verdict wrong, and where? I graded seven models (Qwen3.5 4B to 122B, Gemma, gpt-oss, Claude Haiku 5.5) on 30,258 solutions to 1,202 problems, scored by real execution.",
        "Exposed judge overconfidence: five of seven stated 99.6 to 100% confidence while only 83 to 92% of their verdicts were right (AUROC near chance), and they rejected just 29 to 37% of the strongest model's wrong code.",
        "Built gv-gap-code, a resumable Python evaluation pipeline that runs models through OpenRouter, DeepInfra, Crusoe, the Anthropic API, and self-hosted vLLM on RunPod GPUs, logging tokens, cost, and latency for every call.",
      ],
    },
    {
      role: "Open Source Contributor",
      org: "46 open-source projects",
      meta: "OpenTelemetry · NVIDIA SkillEvaluator · Bokeh · OpenSSF cve-bin-tool",
      period: "Ongoing",
      link: "open-source/",
      linkLabel: "See the full open source log →",
      points: [
        "125 pull requests merged into 46 external open-source projects, with 78 more in review, all maintainer-reviewed on real repos, none of my own.",
        "Landed fixes in OpenTelemetry (CNCF), Bokeh (NumFOCUS), OpenSSF cve-bin-tool, Bytebase DBHub, and PyGraphistry: reproduce the issue, write the fix and the tests, then carry it through maintainer review.",
        "Documented the whole process publicly, including an NVIDIA SkillEvaluator fix that merged only after seven rounds of review.",
      ],
    },
    {
      role: "Software Engineer",
      org: "WinIT",
      meta: "Hyderabad, India",
      period: "May 2023 to Jun 2024",
      points: [
        "Analyzed transaction and behavior data for 1.5M+ users in Python and Pandas; anomaly detection and ensemble models cut fraudulent submissions by 35%, and XGBoost categorized invoices and expenses at 87% accuracy.",
        "Built real-time validation pipelines handling 25K+ daily transactions on SQL and MongoDB at 99.2% data quality, plus K-means and RFM segmentation for clients including P&G India and Colgate-Palmolive.",
        "Shipped and secured the services behind it on AWS: Lambda, API Gateway, and DynamoDB, with JWT authentication in Java, Docker and Kubernetes, and CI/CD on Jenkins, GitHub Actions, and Terraform.",
      ],
    },
    {
      role: "Research Assistant",
      org: "UDAAN AI Lab (JNTUH)",
      meta: "Biomedical imaging, with radiologists at Apollo Hospitals · Hyderabad, India",
      period: "May 2022 to May 2023",
      points: [
        "Trained a ResNet50 CNN to detect breast cancer from mammograms at 91.8% accuracy, evaluated against radiologist labels and optimized with TensorRT for GPU inference. Selected as 1 of 1,240.",
        "Localized COVID-19 regions in lung CT scans against radiologist annotations and built the analysis web app (React, Flask, TensorFlow Serving), cutting diagnosis time by 40%.",
      ],
    },
  ],

  // --- Projects -------------------------------------------------------------
  // Tip: replace each url with the exact repo link when you have it handy.
  projects: [
    {
      title: "HOLDOUT",
      award: "Recursive Agents Hackathon · Research",
      blurb:
        "A self-improving coding-agent team that rewrites its own prompts, playbook, and tools each generation, but keeps a change only when a hidden-test gate (the Ladder) confirms a real gain. Across three seeds, a naive arm accepted 5 of 6 planted cheats; HOLDOUT caught all 10.",
      one: "Self-improving coding agents that cannot cheat their way to better.",
      highlights: [
        "Agents rewrite their own prompts, playbook, and tools each generation.",
        "A hidden-test gate (the Ladder) keeps a change only when it proves a real gain.",
        "Across three seeds it caught all 10 planted cheats; a naive arm accepted 5 of 6.",
      ],
      tech: ["Python", "Self-improving agents", "Hidden-test gates"],
      url: "https://github.com/himavanthkar/holdout-code",
    },
    {
      title: "Proof of Done",
      award: "Recursive Agents Hackathon",
      blurb:
        "An agent team that calls a task done only when locked acceptance tests pass, mutation testing proves those tests are strong, and a different-model judge agrees. On 100 held-out MBPP+ tasks it cut the false-done rate from 32% to 21% and lifted hidden-test pass rate from 68% to 75%.",
      one: "An agent team that only calls a task done when it can prove it.",
      highlights: [
        "Done requires locked acceptance tests to pass, mutation testing to prove those tests are strong, and a different-model judge to agree.",
        "On 100 held-out MBPP+ tasks, the false-done rate fell from 32% to 21%.",
        "Hidden-test pass rate rose from 68% to 75%.",
      ],
      tech: ["Python", "LLM agents", "Mutation testing"],
      url: "https://github.com/himavanthkar/proof-of-done",
    },
    {
      title: "JADE",
      award: "Cal Hacks 2026 · Research paper",
      blurb:
        "A guardrailed trade-promotion accountant where the model only drafts wording and code computes every number into an insert-only, bitemporal PostgreSQL ledger under ASC 606. When a forgotten rate amendment surfaced, it re-priced six closed months and proposed a $1.39M catch-up; 42 of 42 planted errors caught at precision 1.000.",
      one: "A guardrailed AI accountant where code, not the model, touches the numbers.",
      highlights: [
        "The model only drafts wording; code computes every number into an insert-only, bitemporal PostgreSQL ledger under ASC 606.",
        "Surfaced a forgotten rate amendment, re-priced six closed months, and proposed a $1.39M catch-up.",
        "Caught 42 of 42 planted errors at precision 1.000.",
      ],
      tech: ["Python", "LLM agents", "PostgreSQL"],
      url: "https://github.com/himavanthkar/jade-calhacks",
    },
    {
      title: "break-the-code",
      award: "Open source · Codebreaker",
      blurb:
        "A 465-task benchmark and harness for AI security agents, built from reviewed GitHub Security Advisories across 14 languages and 13 vulnerability classes, each task pinned to a real repo at the commit before the fix. Runs on Cloudflare Workers, Durable Objects, and D1 with Modal sandboxes.",
      one: "A 465-task benchmark for AI security agents, built from real CVEs.",
      highlights: [
        "465 tasks from reviewed GitHub Security Advisories across 14 languages and 13 vulnerability classes.",
        "Each task is pinned to a real repo at the commit just before the fix.",
        "Runs on Cloudflare Workers, Durable Objects, and D1 with Modal sandboxes.",
      ],
      tech: ["Python", "Cloudflare Workers", "Security benchmark"],
      url: "https://github.com/himavanthkar/break-the-code",
    },
    {
      title: "AWS AI League: Agentic Football Cup",
      award: "AWS re:Invent 2026 · Grand finale",
      blurb:
        "A squad of five AI agents on Amazon Bedrock AgentCore that played live 5-versus-5 football matches against other teams' agent squads, tuned its way to the grand finale at AWS re:Invent 2026.",
      one: "Five AI agents that played live football against other teams' agents.",
      highlights: [
        "A squad of five agents on Amazon Bedrock AgentCore played 5-versus-5 matches against other teams' agent squads.",
        "Tuned roles and tactics between rounds all the way to the grand finale at AWS re:Invent 2026.",
      ],
      tech: ["Amazon Bedrock AgentCore", "Multi-agent", "AWS"],
      url: "https://github.com/himavanthkar",
    },
    {
      title: "Rewind",
      award: "TreeHacks 2026 · Healthcare",
      blurb:
        "A seven-agent planner on an OS-style scheduler (multilevel feedback queue, bin packing) that treats user energy as a CPU budget and replans when a day breaks. Rebuilt on a custom MCP server, controlled hands-free by voice through Meta Ray-Ban smart glasses, and used daily by a handful of SJSU students.",
      one: "A day-planner that runs your schedule like an operating system.",
      highlights: [
        "Seven agents on an OS-style scheduler (multilevel feedback queue, bin packing) treat your energy as a CPU budget.",
        "Replans the day when it breaks; rebuilt on a custom MCP server.",
        "Controlled hands-free by voice through Meta Ray-Ban glasses; used daily by a handful of SJSU students.",
      ],
      tech: ["Python", "MCP", "Multi-agent", "Meta Ray-Ban"],
      url: "https://github.com/himavanthkar/rewind_Treehacks",
    },
    {
      title: "Obi / Dispatch",
      award: "LA Hacks 2026",
      blurb:
        "A local-first context engine that serves ranked context to Cursor and Claude Desktop over an MCP server, searching text, code, PDFs, and images with hybrid retrieval (SQLite FTS5, vector search, SigLIP image embeddings, OCR) and llama.cpp, entirely on device.",
      one: "A local-first context engine for Cursor and Claude Desktop, all on-device.",
      highlights: [
        "Serves ranked context to Cursor and Claude Desktop over an MCP server.",
        "Hybrid retrieval over text, code, PDFs, and images: SQLite FTS5, vector search, SigLIP embeddings, and OCR.",
        "Local inference with llama.cpp, so nothing leaves the machine.",
      ],
      tech: ["llama.cpp", "MCP", "Hybrid retrieval"],
      url: "https://github.com/himavanthkar/Local-First-Multimodal-File-Index-via-MCP",
    },
  ],

  // --- Skills ---------------------------------------------------------------
  skills: [
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
    { group: "LLM Eval & Agents", items: ["LangGraph", "LangChain", "CrewAI", "Bedrock AgentCore", "MCP", "OpenTelemetry", "EvalPlus", "LiveCodeBench"] },
    { group: "ML & Inference", items: ["PyTorch", "scikit-learn", "vLLM", "llama.cpp", "TensorRT", "Whisper"] },
    { group: "Data & Retrieval", items: ["Pandas", "PostgreSQL", "MongoDB", "Redis", "DynamoDB", "SQLite FTS5", "LanceDB", "OpenSearch", "Neo4j"] },
    { group: "Cloud & DevOps", items: ["AWS", "RunPod", "Docker", "Modal", "Cloudflare Workers", "GitHub Actions", "CircleCI", "Terraform", "pytest"] },
    { group: "Backend & Frontend", items: ["FastAPI", "Django", "Node.js", "React", "Next.js", "React Native"] },
  ],

  // --- Skill levels (draft: adjust any of these) ----------------------------
  // Used by the "tap a skill" detail. Levels: Advanced, Proficient, Familiar.
  skillLevels: {
    Python: "Advanced", TypeScript: "Proficient", JavaScript: "Proficient", SQL: "Advanced",
    LangGraph: "Advanced", LangChain: "Advanced", CrewAI: "Proficient", "Bedrock AgentCore": "Proficient", MCP: "Advanced", OpenTelemetry: "Proficient", EvalPlus: "Proficient", LiveCodeBench: "Proficient",
    PyTorch: "Proficient", "scikit-learn": "Proficient", vLLM: "Proficient", "llama.cpp": "Proficient", TensorRT: "Familiar", Whisper: "Familiar",
    Pandas: "Advanced", PostgreSQL: "Advanced", MongoDB: "Proficient", Redis: "Familiar", DynamoDB: "Proficient", "SQLite FTS5": "Proficient", LanceDB: "Familiar", OpenSearch: "Familiar", Neo4j: "Familiar",
    AWS: "Advanced", RunPod: "Proficient", Docker: "Proficient", Modal: "Familiar", "Cloudflare Workers": "Proficient", "GitHub Actions": "Advanced", CircleCI: "Proficient", Terraform: "Proficient", pytest: "Proficient",
    FastAPI: "Proficient", Django: "Proficient", "Node.js": "Advanced", React: "Advanced", "Next.js": "Proficient", "React Native": "Proficient",
  },

  // --- Skill notes (draft: one line on how I actually use each) --------------
  // Shown in the "tap a skill" detail. Grounded in the résumé/projects; the
  // thinner ones (Whisper, Redis, LanceDB, OpenSearch, Neo4j, CircleCI, FastAPI,
  // Django, Next.js, React Native) are best guesses to tighten with real detail.
  skillNotes: {
    // Languages
    Python: "My primary language: the thesis evaluation pipeline, all 127 open-source fixes, and every agent project are Python.",
    TypeScript: "The Nimbus gateway contribution (~1,100 lines) and most of my web tooling are TypeScript.",
    JavaScript: "Open-source fixes in JS parsers and tools (meriyah, javascript-obfuscator) and the front-ends of my hackathon projects.",
    SQL: "JADE's bitemporal PostgreSQL ledger, real-time validation on 25K+ daily transactions at WinIT, and many database-tool fixes (mycli, Antares, DBHub).",
    // LLM Eval & Agents
    LangGraph: "Orchestrates the multi-agent planners in HOLDOUT, Proof of Done, and Rewind.",
    LangChain: "Agent tooling and retrieval glue across my LLM projects.",
    CrewAI: "Multi-agent role orchestration in hackathon builds.",
    "Bedrock AgentCore": "Ran a five-agent squad on Amazon Bedrock AgentCore to the AWS re:Invent 2026 grand finale.",
    MCP: "Built custom MCP servers for Rewind (voice agents) and Obi/Dispatch (on-device context), plus fixes to DBHub, an MCP server for databases.",
    OpenTelemetry: "Contributed to OpenTelemetry's GenAI instrumentation and use it to trace agent runs.",
    EvalPlus: "Scored models on MBPP+ and HumanEval+ in Proof of Done and the thesis work.",
    LiveCodeBench: "A contamination-resistant benchmark I use to measure coding models in my evaluation work.",
    // ML & Inference
    PyTorch: "Trained a ResNet50 to detect breast cancer from mammograms at 91.8% accuracy.",
    "scikit-learn": "Ensemble models, anomaly detection, and K-means / RFM segmentation on 1.5M+ users at WinIT.",
    vLLM: "Self-host open models on vLLM (RunPod GPUs) for the thesis evaluation pipeline.",
    "llama.cpp": "Runs the models in Obi / Dispatch entirely on-device.",
    TensorRT: "Optimized the mammogram CNN for GPU inference at the UDAAN lab.",
    Whisper: "Speech-to-text for voice-driven interfaces.",
    // Data & Retrieval
    Pandas: "Behaviour data for 1.5M+ users, thesis result tables, and dataframe-library fixes (PyGraphistry).",
    PostgreSQL: "JADE's insert-only bitemporal ledger, plus fixes at the SQL layer (Antares, ibis).",
    MongoDB: "Real-time validation pipelines at WinIT at 99.2% data quality.",
    Redis: "Caching and queues in backend services.",
    DynamoDB: "Backed the AWS services I shipped at WinIT (Lambda + API Gateway + DynamoDB).",
    "SQLite FTS5": "The full-text half of Obi / Dispatch's hybrid on-device retrieval.",
    LanceDB: "On-device vector store for retrieval.",
    OpenSearch: "Search and retrieval over larger corpora.",
    Neo4j: "Graph data modelling and queries.",
    // Cloud & DevOps
    AWS: "Shipped Lambda, API Gateway, and DynamoDB services at WinIT; AWS re:Invent Grant Scholar (200 of 100,000).",
    RunPod: "Rent GPUs to self-host vLLM for model evaluation.",
    Docker: "Containerised the services I shipped at WinIT.",
    Modal: "Sandboxes that run untrusted code in the break-the-code security benchmark.",
    "Cloudflare Workers": "break-the-code runs on Workers, Durable Objects, and D1.",
    "GitHub Actions": "CI/CD at WinIT and the checks on every open-source pull request.",
    CircleCI: "CI pipelines for build and test.",
    Terraform: "Infrastructure-as-code for the AWS stack at WinIT.",
    pytest: "Every open-source fix ships with pytest tests that prove it.",
    // Backend & Frontend
    FastAPI: "Python API backends for my agent and data projects.",
    Django: "Server-rendered Python web apps.",
    "Node.js": "Backend services and build tooling.",
    React: "This portfolio (React Three Fiber) and the COVID-analysis web app.",
    "Next.js": "React apps with server rendering.",
    "React Native": "Cross-platform mobile front-ends.",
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
