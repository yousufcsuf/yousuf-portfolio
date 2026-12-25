export type Project = {
  id: string;
  name: string;
  status: string;
  tagline: string;
  description: string;
  technologies: readonly string[];
  /** Words above the tools. Use "Planned stack" until the tools are really in use. */
  stackLabel: string;
  /** Main parts of the project, shown as a short list. */
  parts?: readonly string[];
  /** Why it is built this way, for hiring managers. */
  decisions?: readonly { title: string; text: string }[];
  /** What will be measured. Fill in result with a real number after a release, such as "9 of 10". */
  measures?: { note: string; items: readonly { name: string; result: string }[] };
  /** Full link to a working demo. While empty, the button says "Soon". */
  demoUrl: string;
  /** Full link to a public repository. While empty, the button says "Soon". */
  githubUrl: string;
  /**
   * A short demo video. Put an MP4 in public/videos/ and write its path here,
   * such as "/videos/holdtrue.mp4". Aim for 20 to 40 seconds, 16:9, under 10 MB.
   * It plays without sound when visitors scroll to it. Nothing shows while empty.
   */
  video: string;
  screenshot?: { src: string; alt: string; width: number; height: number };
};

export const projects: readonly Project[] = [
  {
    id: "clinical",
    name: "Clinical Documentation Assistant",
    status: "Completed academic project",
    tagline: "From conversation to notes a person has approved.",
    description: "Turns a recorded doctor and patient conversation into draft SOAP notes and a report. Nothing is saved until a person reads, edits and approves the draft. Questions about a report are answered with retrieval-augmented generation (RAG). All patients are made up.",
    technologies: ["Python", "Whisper", "LangChain", "Gemini", "FAISS", "Streamlit", "SQLite"],
    stackLabel: "Built with",
    demoUrl: "",
    githubUrl: "", // https://github.com/yousufcsuf/clinical-documentation-assistant when it is public
    video: "",
    screenshot: {
      src: "/screenshots/clinical-documentation/report-page.png",
      alt: "Patient report page with a clinical summary and a box for asking questions about the report.",
      width: 1280,
      height: 760,
    },
  },
  {
    id: "holdtrue",
    name: "HoldTrue",
    status: "In progress",
    tagline: "AI agents make promises. HoldTrue checks they still hold.",
    description: "Companies change their AI agents all the time: a new model, a new policy, a new add-on. Any change can quietly break a rule, such as “never refund more than $100 without approval”. I’m building HoldTrue as a safety check that runs before the change goes live. First release planned for 2 January 2027, then a new version every Saturday.",
    technologies: ["Python", "FastAPI", "React", "PostgreSQL", "Kafka", "OpenTelemetry", "AWS"],
    stackLabel: "Planned stack",
    parts: ["Change Radar", "Skill Inspector", "Focused retests", "Human approval"],
    decisions: [
      { title: "Retest only what is at risk", text: "Running every test on every change is slow and costly. Change Radar will map each change to the promises it could break." },
      { title: "Kafka between the steps", text: "Several services need to read each change, and I want to replay failed tests. For a product this small, a simple queue would do. I chose Kafka to practice failure recovery, and I say so." },
      { title: "“Ask a person” is a real outcome", text: "When the evidence is unclear, the system should not guess." },
      { title: "My own agent harness first, then LangGraph", text: "I’m writing the loop, tools, step limits and approval pause by hand, so I can explain what a framework does for me." },
    ],
    measures: {
      note: "Results will appear here with each release, good or bad.",
      items: [
        { name: "Broken promises caught", result: "" },
        { name: "Safe changes blocked by mistake", result: "" },
        { name: "Time and cost per check", result: "" },
        { name: "Recovery after a worker is stopped", result: "" },
      ],
    },
    demoUrl: "",
    githubUrl: "", // https://github.com/yousufcsuf/holdtrue when it is public
    video: "",
  },
];
