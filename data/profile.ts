export const profile = {
  name: "Yousuf Borna",
  email: "yousufborna2626@gmail.com",
  linkedin: "https://linkedin.com/in/yousufborna",
  github: "https://github.com/yousufcsuf",
  // Keep the phone number out of this PDF. Set this to "" to hide the résumé buttons.
  resume: "/YousufAbdullahBorna_Resume.pdf",
} as const;

/** The moving strip: technologies and AI techniques only, all from data/skills.ts. */
export const ticker = ["RAG", "Python", "LLM evaluation", "LangChain", "Tool calling", "Groq", "Embeddings", "FAISS", "Semantic search", "FastAPI", "Prompt engineering", "React", "Spring Boot", "AWS Lambda"] as const;

export const strengths = [
  { title: "RAG and search", text: "Document chunking, embeddings and semantic search with LangChain and FAISS, so answers stay close to the source." },
  { title: "LLM evaluation", text: "Golden test cases, prompt and retrieval comparisons, and checks for hallucinations and bad input." },
  { title: "Tool calling", text: "Groq workflows that pick the right tool, reject invalid requests, and report response time and token use." },
  { title: "Human approval", text: "Structured drafts that a person reads, edits and approves before anything is saved." },
  { title: "Backend services", text: "REST APIs and microservices with Python, FastAPI, Java and Spring Boot, backed by SQL." },
  { title: "Full-stack and cloud", text: "React, TypeScript and Node.js features on AWS Lambda, with secure sign-in and event logging." },
] as const;

export const about = [
  "I engineer LLM applications, retrieval-augmented generation (RAG) pipelines, and full-stack features using Python, LangChain, vector search, and backend APIs. My focus is the system around the model: context retrieval, evaluation, and human approval.",
  "At Saayam For All, I build LLM evaluation tests and tool-calling workflows. At CSUF, I researched how to ground LLM responses in source material. My enterprise experience at Eagle Creek / Eviden gives me a practical foundation in Java and Spring Boot microservices, API integration, testing, and production troubleshooting.",
  "I’m looking for AI engineer, forward deployed engineer, full-stack, and backend roles focused on RAG, tool-using agents, evaluation, and the backend that supports them. I’m also interested in distributed AI systems, LLM inference and performance, and autonomous agents.",
  "I want to build systems where retrieval quality, model behavior, tool use, and failures can all be tested and traced. Let’s build a future that’s AI-first and AI-safe.",
] as const;

export const education = [
  { school: "California State University, Fullerton", degree: "M.S. Computer Science", date: "May 2026", note: "Coursework: Software Design & Architecture, Web Backend Engineering, Advanced Algorithms" },
  { school: "Siena College", degree: "B.S. Computer Science", date: "May 2021", note: "" },
] as const;
