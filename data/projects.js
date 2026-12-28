export const projects = [
  {
    id: "dueback",
    index: "01",
    name: "dueBack",
    role: "Refund resolution for online marketplaces",
    summary: null,
    description:
      "A refund case only closes when three things line up: a valid UTR, the exact amount, and a confirmed inward credit. A rules engine names where the money is stuck instead of leaving it in a support queue. Sellers see the same case from the other side, and Gemini reads return photos and bank SMS to fill the evidence in.",
    metrics: [
      "5-table Postgres schema with row-level security",
      "2,500-line rules engine",
      "23 typed API routes",
      "41 Vitest tests in 6 files",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Postgres",
      "Supabase",
      "Gemini API",
      "Vercel",
    ],
    links: {
      live: "https://due-back-ivory.vercel.app",
      code: "https://github.com/t-s-8/dueBack",
      demo: "https://dueback-shopkart.vercel.app",
    },
    tier: "primary",
    cover: null,
  },
  {
    id: "campus-lost-and-found",
    index: "02",
    name: "Campus Lost & Found",
    role: "Lost and found for a university campus",
    summary: null,
    description:
      "Students report what they lost or found. The app scores every pair on category, location, date, name and description and surfaces the ones worth checking. An admin approves a claim, which runs as one ACID transaction with row locking so two people cannot take the same item. Spring Boot and MySQL, shipped in Docker.",
    metrics: [
      "109 JUnit tests across 16 classes",
      "20 REST endpoints across 8 controllers",
      "3NF schema, 5 tables",
      "Match threshold 70 of 100",
    ],
    stack: ["Java", "Spring Boot", "MySQL", "Docker", "Render"],
    links: {
      live: "https://campuslostfound-q1m5.onrender.com",
      code: "https://github.com/t-s-8/CampusLostFound",
      demo: null,
    },
    tier: "primary",
    cover: null,
  },
  {
    id: "wardro",
    index: "03",
    name: "wardro",
    role: "A wardrobe that assembles outfits",
    summary: null,
    description:
      "Save the clothes you own and wardro builds outfit cards from them instead of handing you a feed to scroll. Cloudflare Workers and D1, 17 tables, 35 route handlers, and Brevo for the email that brings people back. My first project on Cloudflare and the first where I designed the schema before the screens.",
    metrics: [
      "17-table D1 schema",
      "35 route handlers",
      "38 Vitest tests plus Playwright",
      "Cloudflare Workers and D1",
    ],
    stack: ["Cloudflare Workers", "D1", "TypeScript", "Brevo", "Playwright"],
    links: {
      live: "https://wardro.wardrot-s-8.workers.dev",
      code: "https://github.com/t-s-8/wardro",
      demo: null,
    },
    tier: "primary",
    cover: null,
  },
  {
    id: "mind-garden",
    index: "04",
    name: "Mind-Garden",
    role: "A journal that grows a tree",
    summary: null,
    description:
      "Every entry plants something on a 3D island you can walk around: three growth stages, four GLB models, and a 17.6 MB island rendered with three.js. A React app on a Render service with its own API, and the island keeps its state per account.",
    metrics: [
      "4 GLB models",
      "3 growth stages",
      "17.6 MB island",
      "three.js with a live API",
    ],
    stack: ["React", "three.js", "GLB", "Node.js", "Render"],
    links: {
      live: "https://mind-garden-1.onrender.com",
      code: "https://github.com/t-s-8/Mind-Garden",
      demo: null,
    },
    tier: "primary",
    cover: null,
  },
  {
    id: "lexindia",
    index: "05",
    name: "lexindia",
    role: "Retrieval Q&A over Indian law",
    summary: null,
    description:
      "Ask about the Constitution of India or landmark Supreme Court judgments and get a streamed answer grounded in the passages it came from. ChromaDB searches 450 live Articles and 11 judgments with local all-MiniLM-L6-v2 embeddings. A 1.2 L2 distance gate rejects off-topic questions before calling Groq, and an LRU cache keeps repeat queries fast. FastAPI and React, shipped in Docker.",
    metrics: [
      "450 constitutional Articles indexed",
      "11 Supreme Court judgments",
      "1.2 L2 relevance gate before Groq",
      "50-entry LRU answer cache",
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "Groq", "React", "Docker"],
    links: {
      live: "https://lexindia-erur.onrender.com",
      code: "https://github.com/t-s-8/lexindia",
      demo: null,
    },
    tier: "primary",
    cover: null,
  },
];

export default projects;
