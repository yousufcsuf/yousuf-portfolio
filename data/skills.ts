export const mainTools = [
  { name: "Python", use: "AI applications" },
  { name: "LangChain", use: "LLM workflows" },
  { name: "Groq", use: "Fast LLM inference" },
  { name: "FAISS", use: "Vector search" },
  { name: "FastAPI", use: "Python APIs" },
  { name: "Spring Boot", use: "Java services" },
  { name: "React", use: "User interfaces" },
  { name: "TypeScript", use: "Full-stack code" },
  { name: "PostgreSQL", use: "Application data" },
  { name: "Redis", use: "Caching, rate limits" },
  { name: "Docker", use: "Containers" },
  { name: "AWS Lambda", use: "Cloud functions" },
] as const;

export type AgentSkill = { name: string; text: string; glyph: "mcp" | "agents" | "harness" };

/** Shown beside the orbit, each with its own small moving picture. */
export const agentSkills: readonly AgentSkill[] = [
  { name: "MCP", text: "Model Context Protocol: one standard way to connect an agent to tools and data.", glyph: "mcp" },
  { name: "Multi-agent systems", text: "A lead agent splits the work, and the others report back.", glyph: "agents" },
  { name: "Harness engineering", text: "The loop, tools, step limits and approvals around a model.", glyph: "harness" },
];

export const skillGroups = [
  { title: "Agent engineering", skills: ["Model Context Protocol (MCP)", "Multi-agent systems", "Harness engineering"] },
  { title: "AI and LLM engineering", skills: ["LLM APIs", "Groq", "Tool calling", "LangChain", "RAG", "FAISS", "Embeddings", "Semantic search", "Prompt engineering"] },
  { title: "AI evaluation", skills: ["LLM evaluation", "Prompt and retrieval evaluation", "Structured outputs", "Human-in-the-loop validation"] },
  { title: "Languages", skills: ["Python", "TypeScript", "JavaScript", "Java", "SQL"] },
  { title: "Full-stack", skills: ["React", "Next.js", "FastAPI", "Node.js", "Express.js", "Spring Boot", "JPA / Hibernate", "REST APIs", "Streamlit"] },
  { title: "Data and cloud", skills: ["PostgreSQL", "Redis", "MongoDB", "MySQL", "SQLite", "AWS Lambda", "API Gateway", "Docker", "JWT / JWKS"] },
  { title: "Quality and delivery", skills: ["Git", "GitHub Actions", "CI/CD", "pytest", "Unit and integration testing", "Logging", "Distributed tracing", "Linux", "Maven", "Gradle"] },
] as const;

export const credentials = [
  { name: "Generative AI Fundamentals", issuer: "Databricks" },
  { name: "AI Agent Fundamentals", issuer: "Databricks" },
  { name: "Google Cloud Computing Foundations", issuer: "Google Cloud" },
] as const;
