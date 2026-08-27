// ============================================================================
//  YOUR CONTENT — edit here. Everything on the page is driven by this file.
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
    { label: "LinkedIn", url: "https://www.linkedin.com/in/himavanth-karpurapu-6907561b3/" },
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
    { title: "AWS re:Invent Grant Scholar", sub: "100 selected globally" },
    { title: "TreeHacks 2026 — Healthcare AI Track", sub: "Winner · Stanford" },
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
      period: "May 2025 – Present",
      points: [
        "Formalized the generation-verification gap in LLMs as G(M,T) − V(M,T) with LangGraph, building evaluation pipelines that quantify when models solve problems but cannot verify their own outputs.",
        "Benchmarked GPT-4o, Claude 3.5 Sonnet, Llama 3.1, and DeepSeek on GSM8K, MATH, HumanEval, and MBPP, analyzing false positives, calibration errors, and diversity collapse.",
        "Won SJSU Grad Slam 2026 presenting findings on when LLMs recognize their own mistakes.",
      ],
    },
    {
      role: "Software Engineer",
      org: "WinIT",
      meta: "Hyderabad, India",
      period: "May 2022 – Jul 2024",
      points: [
        "Delivered features for a production platform on AWS Lambda, API Gateway, and DynamoDB using GitHub Actions and Agile sprints across the full SDLC.",
        "Wrote and maintained Lambda functions and SQL queries, improving performance on high-traffic endpoints.",
        "Implemented JWT authentication in Java with Kubernetes secrets and led security reviews that strengthened access controls.",
      ],
    },
  ],

  // --- Projects -------------------------------------------------------------
  // Tip: replace each url with the exact repo link when you have it handy.
  projects: [
    {
      title: "Rewind",
      award: "TreeHacks 2026 Winner",
      blurb:
        "A 7-agent autonomous scheduling system on Fetch.ai uAgents / Agentverse — agents coordinate calendar, email, tasks, and context, with Meta Ray-Ban glasses for hands-free voice capture.",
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
    {
      title: "Three-Tier AWS Migration",
      award: "Cloud · DevOps",
      blurb:
        "A three-tier app containerized on AWS ECS/ECR with autoscaling and CloudWatch, plus a CircleCI pipeline gated on Jest tests and security across VPC, IAM, and CORS.",
      tech: ["React", "Node.js", "MongoDB", "AWS ECS"],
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
};
