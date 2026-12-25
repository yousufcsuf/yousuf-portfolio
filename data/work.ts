export type WorkCard = {
  kind: string;
  /** A short measured result, shown in green. Leave out when there is none. */
  result?: string;
  title: string;
  text: string;
  tools: readonly string[];
};

export type Job = {
  id: string;
  organization: string;
  title: string;
  team?: string;
  start: string;
  end: string;
  location: string;
  summary: string;
  cards: readonly WorkCard[];
};

// Titles, dates and results match Yousuf's résumé (December 2026).
export const jobs: readonly Job[] = [
  {
    id: "saayam",
    organization: "Saayam For All",
    title: "Full-Stack Generative AI Engineer",
    start: "Nov 2026",
    end: "Present",
    location: "Remote, USA",
    summary: "LLM evaluation, Groq tool calling, and tests for an AWS Lambda AI backend.",
    cards: [
      { kind: "LLM evaluation", result: "90.6% passed", title: "Evaluation framework", text: "Built a Python LLM evaluation framework with 32 golden test cases. The production prompt passed 90.6% and the control prompt 84.4%, and the tests exposed hallucinations, semantic regressions, and input-validation failures.", tools: ["Python", "Golden tests", "Prompt comparison"] },
      { kind: "Tool calling", result: "6 of 6 bad inputs rejected", title: "Emergency service finder", text: "Engineered a Groq-powered tool-calling workflow that finds emergency services across 73 records. It rejected all six invalid and unsupported test inputs, and I measured response time and token use.", tools: ["Groq", "Tool calling", "Python"] },
      { kind: "Reliability", result: "12 tests, all passing", title: "AI backend regression tests", text: "Diagnosed and resolved two integration failures in a local testing harness for an AWS Lambda-based AI backend, and added 12 automated regression tests, all passing.", tools: ["AWS Lambda", "Python", "Regression tests"] },
    ],
  },
  {
    id: "csuf",
    organization: "California State University, Fullerton",
    title: "Graduate Research Assistant",
    team: "Software & AI Engineering",
    start: "Feb 2025",
    end: "Sep 2025",
    location: "Fullerton, CA",
    summary: "RAG, mentor recommendations and full-stack features for MentorPal, an NSF-funded research project.",
    cards: [
      { kind: "RAG", title: "Mentor recommendations", text: "Built Python RAG and personalized mentor recommendation pipelines with document chunking, embeddings, and semantic search. Evaluated retrieval strategies and prompt context for grounded AI responses.", tools: ["Python", "RAG", "Embeddings", "Semantic search"] },
      { kind: "Full-stack AI", title: "Guided learning in MentorPal", text: "Developed full-stack AI features for MentorPal, an NSF-funded research project, including a 20-minute guided learning workflow with telemetry on student engagement.", tools: ["React", "TypeScript", "Node.js", "AWS Lambda"] },
      { kind: "Secure integration", title: "Canvas sign-in and grades", text: "Secured the Canvas LMS integration through LTI 1.3 by validating JWTs against JWKS for student launches, and automated grade passback to the Canvas gradebook.", tools: ["LTI 1.3", "JWT / JWKS", "Canvas"] },
    ],
  },
  {
    id: "eviden",
    organization: "Eagle Creek / Eviden",
    title: "Software Engineer",
    start: "Jan 2023",
    end: "Jun 2024",
    location: "Vermillion, SD",
    summary: "Java and Spring Boot microservices, API performance, and production releases.",
    cards: [
      { kind: "Backend", title: "Spring Boot microservices", text: "Built Java and Spring Boot microservices with REST APIs, request validation, and JPA/Hibernate persistence.", tools: ["Java", "Spring Boot", "JPA / Hibernate"] },
      { kind: "Performance", title: "Slow APIs and failed jobs", text: "Investigated p95 and p99 API latency and failed background jobs using correlated logs and distributed traces. Isolated database bottlenecks and reproduced downstream timeouts.", tools: ["Distributed tracing", "Logging", "SQL"] },
      { kind: "Releases", title: "API contracts and QA", text: "Resolved API contract regressions with downstream teams and verified production releases with QA.", tools: ["REST APIs", "Integration testing"] },
    ],
  },
  {
    id: "eagle-creek",
    organization: "Eagle Creek",
    title: "Junior Software Engineer",
    start: "Dec 2021",
    end: "Dec 2022",
    location: "Vermillion, SD",
    summary: "Java REST endpoints, SQL data access, unit tests, and defect fixes.",
    cards: [
      { kind: "Backend", title: "Java REST endpoints", text: "Developed Java REST endpoints with SQL-backed data access, reusable validation logic, and consistent error responses.", tools: ["Java", "SQL", "REST APIs"] },
      { kind: "Quality", title: "Tests and defects", text: "Wrote unit tests, investigated data-processing defects, and verified API compatibility with QA before releases.", tools: ["Unit testing", "Debugging"] },
    ],
  },
];
