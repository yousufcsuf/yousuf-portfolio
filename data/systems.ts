export type SystemNode = { id: string; x: number; y: number; label: string; detail: string; strong?: boolean };
/** One made-up example the animation plays. path and lines have five steps each. */
export type Story = {
  kind: string;
  path: readonly [string, string, string, string, string];
  lines: readonly [string, string, string, string, string];
  /** Which radar dots light up, from 0 to 6. */
  atRisk: readonly number[];
};
export type System = {
  id: string;
  caption: string;
  nodes: readonly SystemNode[];
  edges: readonly (readonly [string, string])[];
  stories: readonly Story[];
};

// Positions are on a 960 by 300 canvas and mark the centre of each box.
// Phones show the same nodes as a list, in this order.
export const holdtrueDesign: System = {
  id: "holdtrue",
  caption: "The planned design. A change is noticed, only the promises at risk are retested, then the change is allowed, blocked or sent to a person.",
  nodes: [
    { id: "change", x: 90, y: 150, label: "Change", detail: "policy, model, add-on" },
    { id: "radar", x: 285, y: 150, label: "Change Radar", detail: "finds promises at risk" },
    { id: "retest", x: 480, y: 150, label: "Retest", detail: "Kafka and 3 workers", strong: true },
    { id: "decide", x: 675, y: 150, label: "Decision", detail: "do they still hold?" },
    { id: "allow", x: 870, y: 55, label: "Allow", detail: "all promises hold" },
    { id: "ask", x: 870, y: 150, label: "Ask a person", detail: "not sure" },
    { id: "block", x: 870, y: 245, label: "Block", detail: "a promise broke" },
  ],
  edges: [["change", "radar"], ["radar", "retest"], ["retest", "decide"], ["decide", "allow"], ["decide", "ask"], ["decide", "block"]],
  stories: [
    { kind: "model", path: ["change", "radar", "retest", "decide", "allow"], atRisk: [1, 4], lines: ["Example: the agent gets a new model.", "Which promises could it break?", "Only those are tested again.", "Do they still hold?", "All promises hold. The change goes live."] },
    { kind: "policy", path: ["change", "radar", "retest", "decide", "ask"], atRisk: [0, 2, 5], lines: ["Example: a policy is rewritten.", "Which promises could it break?", "Only those are tested again.", "Do they still hold?", "The evidence is unclear. A person decides."] },
    { kind: "add-on", path: ["change", "radar", "retest", "decide", "block"], atRisk: [3, 6, 2], lines: ["Example: someone installs an add-on.", "Which promises could it break?", "Only those are tested again.", "Do they still hold?", "A promise broke. The change is stopped."] },
  ],
};
