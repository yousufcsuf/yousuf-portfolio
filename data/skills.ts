export const skillGroups = [
  { title: "AI & LLM engineering", skills: ["LLM APIs", "Groq", "Tool calling", "LangChain", "RAG", "FAISS", "Embeddings", "Semantic search", "Prompt engineering"] },
  { title: "AI evaluation", skills: ["LLM evaluation", "Prompt & retrieval evaluation", "Structured outputs", "Human-in-the-loop validation"] },
  { title: "Languages", skills: ["Python", "TypeScript", "JavaScript", "Java", "SQL"] },
  { title: "Full-stack", skills: ["React", "Next.js", "FastAPI", "Node.js", "Spring Boot", "JPA / Hibernate", "REST APIs", "Streamlit"] },
  { title: "Data & cloud", skills: ["PostgreSQL", "Redis", "MongoDB", "AWS Lambda", "API Gateway", "Docker", "JWT / JWKS"] },
  { title: "Quality & delivery", skills: ["Git", "GitHub Actions", "CI/CD", "pytest", "Unit & integration testing", "Logging", "Distributed tracing"] },
] as const;

export const credentials = [
  { name: "Generative AI Fundamentals", issuer: "Databricks" },
  { name: "AI Agent Fundamentals", issuer: "Databricks" },
] as const;

export const aiTools = [
  { name: "Python", mark: "Py", purpose: "AI application development", detail: "Retrieval pipelines, model integrations, and data processing.", tone: "blue" },
  { name: "Groq", mark: "G", purpose: "Fast LLM inference", detail: "Tool-calling workflows with measured response time and token use.", tone: "coral" },
  { name: "LangChain", mark: "LC", purpose: "LLM application workflows", detail: "Connect language models, retrieval, and application logic.", tone: "teal" },
  { name: "FAISS", mark: "F", purpose: "Vector retrieval", detail: "Embedding similarity search for grounded RAG applications.", tone: "purple" },
  { name: "FastAPI", mark: "↯", purpose: "Python backend APIs", detail: "API endpoints connecting AI workflows with applications.", tone: "teal" },
  { name: "Spring Boot", mark: "SB", purpose: "Java backend services", detail: "REST services with request validation and database access.", tone: "green" },
  { name: "PostgreSQL", mark: "Pg", purpose: "Persistent application data", detail: "Relational storage for backend services.", tone: "blue" },
  { name: "Redis", mark: "R", purpose: "Caching & rate limiting", detail: "Fast temporary storage for backend services.", tone: "coral" },
  { name: "Docker", mark: "D", purpose: "Containerized services", detail: "Package AI and backend services in reproducible environments.", tone: "blue" },
  { name: "AWS Lambda", mark: "λ", purpose: "Cloud workflows", detail: "Event-driven backend functions and research application logging.", tone: "amber" },
] as const;
