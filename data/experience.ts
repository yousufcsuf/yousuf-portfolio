export type ExperienceRole = {
  title: string;
  team?: string;
  employer?: string;
  start: { label: string; dateTime: string };
  end: { label: string; dateTime?: string };
  location: string;
  highlights: readonly string[];
};

export type ExperienceGroup = {
  id: string;
  organization: string;
  initials: string;
  roles: readonly ExperienceRole[];
};

// Dates and responsibilities match Yousuf's résumé (December 2026).
export const experience: readonly ExperienceGroup[] = [
  {
    id: "saayam",
    organization: "Saayam For All",
    initials: "SFA",
    roles: [
      {
        title: "Full-Stack Generative AI Engineer",
        start: { label: "Nov 2026", dateTime: "2026-11" },
        end: { label: "Present" },
        location: "Remote, USA",
        highlights: [
          "Built a Python LLM evaluation framework with 32 golden test cases. The production prompt passed 90.6% and the control prompt 84.4%, and the tests exposed hallucinations, semantic regressions, and input-validation failures.",
          "Engineered a Groq-powered tool-calling workflow that finds emergency services across 73 records. It rejected all six invalid and unsupported test inputs, and I measured response time and token use.",
          "Diagnosed and resolved two integration failures in a local testing harness for an AWS Lambda-based AI backend, and added 12 automated regression tests, all passing.",
        ],
      },
    ],
  },
  {
    id: "csuf",
    organization: "California State University, Fullerton",
    initials: "CSUF",
    roles: [
      {
        title: "Graduate Research Assistant",
        team: "Software & AI Engineering",
        start: { label: "Feb 2025", dateTime: "2025-02" },
        end: { label: "Sep 2025", dateTime: "2025-09" },
        location: "Fullerton, CA",
        highlights: [
          "Built Python RAG and personalized mentor recommendation pipelines with document chunking, embeddings, and semantic search. Evaluated retrieval strategies and prompt context for grounded AI responses.",
          "Developed full-stack AI features for MentorPal, an NSF-funded research project, using React, TypeScript, Node.js, and AWS Lambda, including a 20-minute guided learning workflow with telemetry on student engagement.",
          "Secured the Canvas LMS integration through LTI 1.3 by validating JWTs against JWKS for student launches, and automated grade passback to the Canvas gradebook.",
        ],
      },
    ],
  },
  {
    id: "eagle-creek",
    organization: "Eagle Creek",
    initials: "EC",
    roles: [
      {
        title: "Software Engineer",
        employer: "Eagle Creek / Eviden",
        start: { label: "Jan 2023", dateTime: "2023-01" },
        end: { label: "Jun 2024", dateTime: "2024-06" },
        location: "Vermillion, SD",
        highlights: [
          "Built Java and Spring Boot microservices with REST APIs, request validation, and JPA/Hibernate persistence.",
          "Investigated p95 and p99 API latency and failed background jobs using correlated logs and distributed traces. Isolated database bottlenecks and reproduced downstream timeouts.",
          "Resolved API contract regressions with downstream teams and verified production releases with QA.",
        ],
      },
      {
        title: "Junior Software Engineer",
        employer: "Eagle Creek",
        start: { label: "Dec 2021", dateTime: "2021-12" },
        end: { label: "Dec 2022", dateTime: "2022-12" },
        location: "Vermillion, SD",
        highlights: [
          "Developed Java REST endpoints with SQL-backed data access, reusable validation logic, and consistent error responses.",
          "Wrote unit tests, investigated data-processing defects, and verified API compatibility with QA before releases.",
        ],
      },
    ],
  },
];
