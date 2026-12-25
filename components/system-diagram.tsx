"use client";

import { useEffect, useRef, useState } from "react";
import { usePlayback } from "@/components/use-playback";
import type { System, SystemNode } from "@/data/systems";

const W = 158;
const H = 62;
/** Height of the small instruments drawn above the first four boxes. */
const TOP = 60;
/** How long the story stays on each step, in milliseconds. */
const STEP_TIME = [1500, 2300, 2300, 1700, 3000];

function edgePath(a: SystemNode, b: SystemNode) {
  const x1 = a.x + W / 2;
  const x2 = b.x - W / 2;
  const mid = (x1 + x2) / 2;
  return `M${x1} ${a.y}C${mid} ${a.y} ${mid} ${b.y} ${x2} ${b.y}`;
}

const blips = [[-20, -12], [10, -22], [22, 4], [-8, 14], [12, 18], [-24, 8], [2, -6]] as const;
const symbols: Record<string, string> = { allow: "M-10 1l7 7 13-15", ask: "M-7-6a7 7 0 1 1 9 7q-2 1-2 5M0 12v.5", block: "M-8-8 8 8M8-8-8 8" };

export function SystemDiagram({ system }: { system: System }) {
  const figure = useRef<HTMLElement>(null);
  // Step -1 is the resting picture: shown before the story starts and to people who prefer less motion.
  const [{ run, step }, setStory] = useState({ run: 0, step: -1 });
  const { playing, paused, lessMotion, togglePaused } = usePlayback(figure);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setStory((now) => (
      now.step >= STEP_TIME.length - 1 ? { run: (now.run + 1) % system.stories.length, step: 0 } : { ...now, step: now.step + 1 }
    )), step < 0 ? 500 : STEP_TIME[step]);
    return () => window.clearTimeout(timer);
  }, [playing, run, step, system.stories.length]);

  const now = lessMotion ? -1 : step;
  const story = system.stories[run];
  const nodes = new Map(system.nodes.map((node) => [node.id, node]));
  const at = (id: string) => nodes.get(id)?.x ?? 0;
  const place = (id: string) => story.path.indexOf(id);
  const stateOf = (node: SystemNode) => {
    if (now < 0) return node.strong ? "is-active" : "";
    const index = place(node.id);
    if (index === now) return "is-active";
    if (index >= 0 && index < now) return "is-done";
    return now === 4 && index < 0 ? "is-quiet" : "";
  };

  return (
    <figure ref={figure} className="diagram" data-playing={playing}>
      <svg viewBox="0 0 960 300" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="sweep" cx="0" cy="0" r="38" gradientUnits="userSpaceOnUse"><stop stopColor="var(--flourish)" stopOpacity="0.75" /><stop offset="1" stopColor="var(--flourish)" stopOpacity="0.1" /></radialGradient>
        </defs>

        <g transform={`translate(${at("change")} ${TOP})`}>
          {system.stories.map(({ kind }, index) => (
            <g key={kind} className={now >= 0 && index === run ? "kind is-on" : "kind"} transform={`translate(0 ${index * 26 - 26})`}>
              <rect x="-42" y="-11" width="84" height="22" rx="11" /><text y="4.5" textAnchor="middle">{kind}</text>
            </g>
          ))}
        </g>

        <g transform={`translate(${at("radar")} ${TOP})`} className={now === 1 ? "radar is-on" : now > 1 ? "radar is-done" : "radar"}>
          {[38, 25, 12].map((r) => <circle key={r} r={r} className="dial" />)}
          <path d="M-38 0H38M0-38V38" className="dial" />
          <path d="M0 0L0-38A38 38 0 0 1 32.9-19Z" fill="url(#sweep)" className="sweep" />
          {blips.map(([x, y], index) => <circle key={index} cx={x} cy={y} r="2.6" className={story.atRisk.includes(index) ? "blip is-risk" : "blip"} style={{ transitionDelay: `${700 + index * 130}ms` }} />)}
        </g>

        <g transform={`translate(${at("retest")} ${TOP})`} className={now >= 2 ? "workers is-on" : "workers"}>
          {[0, 1, 2].map((worker) => (
            <g key={worker} transform={`translate(-42 ${worker * 22 - 25})`}>
              <rect width="84" height="7" rx="3.5" className="track" />
              <rect width="84" height="7" rx="3.5" className="fill" style={{ transitionDelay: now >= 2 ? `${450 + worker * 260}ms` : "0ms" }} />
            </g>
          ))}
        </g>

        <g transform={`translate(${at("decide")} ${TOP})`} className={now >= 3 ? "verdict is-on" : "verdict"}>
          <circle r="30" className="dial" /><circle r="30" pathLength={100} className="verdict-ring" transform="rotate(-90)" />
          {now === 4 && <path key={run} d={symbols[story.path[4]]} pathLength={100} className="verdict-mark" />}
        </g>

        {system.edges.map(([from, to]) => {
          const a = nodes.get(from);
          const b = nodes.get(to);
          if (!a || !b) return null;
          const d = edgePath(a, b);
          const arriving = place(to) > 0 && place(to) === now;
          const done = place(to) > 0 && place(to) < now;
          return (
            <g key={`${from}-${to}`} fill="none">
              <path d={d} className={done ? "diagram-line is-done" : "diagram-line"} />
              {arriving && <g key={run}><path d={d} pathLength={100} className="diagram-trail" /><path d={d} pathLength={100} className="diagram-comet" /></g>}
            </g>
          );
        })}

        {system.nodes.map((node) => (
          <g key={node.id} className={`diagram-node ${stateOf(node)}`}>
            {now >= 0 && place(node.id) === now && <rect key={run} x={node.x - W / 2} y={node.y - H / 2} width={W} height={H} rx="12" className="diagram-ripple" />}
            <rect x={node.x - W / 2} y={node.y - H / 2} width={W} height={H} rx="12" className="diagram-box" />
            <text x={node.x} y={node.y - 3} textAnchor="middle" className="diagram-label">{node.label}</text>
            <text x={node.x} y={node.y + 16} textAnchor="middle" className="diagram-detail">{node.detail}</text>
          </g>
        ))}

        {now >= 0 && <text key={`${run}-${now}`} x={(at("change") + at("decide")) / 2} y="248" textAnchor="middle" className="diagram-story">{story.lines[now]}</text>}
      </svg>

      <ol className="diagram-list">
        {system.nodes.map((node) => <li key={node.id} className={stateOf(node)}><strong>{node.label}</strong><span>{node.detail}</span></li>)}
      </ol>
      <p className="diagram-story diagram-story-phone" aria-hidden="true">{now >= 0 && <span key={`${run}-${now}`}>{story.lines[now]}</span>}</p>
      <div className="diagram-foot">
        <figcaption>{system.caption}</figcaption>
        {!lessMotion && <button type="button" className="pause-button" onClick={togglePaused}>{paused ? "Play" : "Pause"}<span className="sr-only"> diagram animation</span></button>}
      </div>
    </figure>
  );
}
