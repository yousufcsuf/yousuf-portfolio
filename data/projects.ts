export type ProjectScreenshot = {
  /** A local path beneath public/, such as /screenshots/docuflow-ai/overview.png. */
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  name: string;
  number: string;
  variant: "documents" | "systems" | "inference";
  description: string;
  status?: "Work in progress" | "Completed Academic Project";
  tagline?: string;
  subtitle?: string;
  architectureQuestion?: string;
  engineeringFocus?: readonly string[];
  demoUrl?: string;
  githubUrl?: string;
  technologies?: readonly string[];
  links?: readonly { label: string; href: string }[];
  screenshots: readonly ProjectScreenshot[];
};

export const projects: readonly Project[] = [
  {
    name: "HoldTrue",
    number: "01",
    variant: "systems",
    status: "Work in progress",
    tagline: "AI agents make promises. HoldTrue checks they still hold.",
    subtitle: "Change Safety for AI Agents",
    description: "A new policy, model or add-on can quietly break an AI agent. HoldTrue will notice the change, retest the promises at risk, then allow the change, block it or ask a person. The first release is planned for 2 January 2027, with a new version every Saturday after that.",
    engineeringFocus: ["Evals", "Agent Security", "Human Approval", "Observability"],
    demoUrl: "",
    githubUrl: "https://github.com/yousufcsuf/holdtrue",
    technologies: ["Python", "FastAPI", "React", "PostgreSQL", "OpenTelemetry", "AWS"],
    screenshots: [],
  },
  {
    name: "Clinical Documentation Assistant",
    number: "02",
    variant: "documents",
    status: "Completed Academic Project",
    tagline: "From conversation to notes a person has approved.",
    subtitle: "Speech to Text, Draft Notes and Human Review",
    description: "Turns a recorded doctor and patient conversation into draft SOAP notes and a report. Nothing is saved until a person reads, edits and approves the draft. Questions about a report are answered with retrieval-augmented generation (RAG). All patients are made up.",
    engineeringFocus: ["Speech-to-Text", "RAG", "Human-in-the-Loop", "Automated Tests"],
    technologies: ["Python", "Whisper", "LangChain", "Gemini", "FAISS", "Streamlit", "SQLite"],
    demoUrl: "",
    githubUrl: "https://github.com/yousufcsuf/clinical-documentation-assistant",
    screenshots: [
      {
        src: "/screenshots/clinical-documentation/report-page.png",
        alt: "Patient report page with a clinical summary and a box for asking questions about the report.",
        caption: "Report page with a made-up patient",
      },
    ],
  },
];
