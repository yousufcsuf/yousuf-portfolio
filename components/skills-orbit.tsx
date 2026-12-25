"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { usePlayback } from "@/components/use-playback";
import type { AgentSkill } from "@/data/skills";

type Tool = { name: string; use: string };

/** A line with a spark travelling along it. */
function Wire({ d, delay = 0 }: { d: string; delay?: number }) {
  return <><path d={d} className="wire" /><path d={d} pathLength={100} className="spark" style={{ animationDelay: `${delay}s` }} /></>;
}

const glyphs: Record<AgentSkill["glyph"], ReactNode> = {
  // One agent, one shared plug, three tools.
  mcp: <>
    <Wire d="M16 40H52" /><Wire d="M68 40C86 40 84 14 104 14" delay={0.8} /><Wire d="M68 40H104" delay={1.1} /><Wire d="M68 40C86 40 84 66 104 66" delay={1.4} />
    <circle cx="12" cy="40" r="7" className="solid" /><rect x="51" y="31" width="18" height="18" rx="4" className="hollow" />
    {[14, 40, 66].map((y) => <circle key={y} cx="108" cy={y} r="5" className="hollow" />)}
  </>,
  // A lead agent hands out work and the others report back.
  agents: <>
    <Wire d="M60 16 20 62" /><Wire d="M60 16V62" delay={0.4} /><Wire d="M60 16 100 62" delay={0.8} /><Wire d="M20 64H60" delay={1.4} /><Wire d="M100 64H60" delay={1.4} />
    <circle cx="60" cy="14" r="9" className="solid" />
    {[20, 60, 100].map((x) => <circle key={x} cx={x} cy="64" r="7" className="hollow" />)}
  </>,
  // The loop around the model, with a gate it has to pass.
  harness: <>
    <circle cx="60" cy="40" r="30" className="wire" fill="none" />
    <g className="runner"><circle cx="60" cy="10" r="5" className="solid" /></g>
    <path d="M84 40H96" className="gate" /><circle cx="60" cy="40" r="10" className="hollow core-beat" />
  </>,
};

export function SkillsOrbit({ tools, agentSkills }: { tools: readonly Tool[]; agentSkills: readonly AgentSkill[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const { playing, paused, lessMotion, togglePaused } = usePlayback(stage);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!playing || held) return;
    // 5 and 12 share no factor, so the calls jump around the circle and still reach every tool.
    const timer = window.setTimeout(() => setActive((active + 5) % tools.length), 2400);
    return () => window.clearTimeout(timer);
  }, [playing, held, active, tools.length]);

  const hold = (index: number) => { setActive(index); setHeld(true); };

  return (
    <div ref={stage} className="skills-stage" data-playing={playing}>
      <div>
        <div className="orbit" data-held={held}>
          <span className="ring" /><span className="ring ring-outer" />
          <ul aria-label="Main tools">
            {tools.map(({ name, use }, index) => (
              <li key={name} className={index === active ? "is-called" : undefined} style={{ "--a": `${(index * 360) / tools.length}deg`, "--r": index % 2 ? 38.5 : 27 } as CSSProperties}>
                <button type="button" onPointerEnter={() => hold(index)} onPointerLeave={() => setHeld(false)} onFocus={() => hold(index)} onBlur={() => setHeld(false)} onClick={() => setActive(index)}>
                  {name}<span className="sr-only">: {use}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="orbit-core sheet" aria-hidden="true"><p key={active}><strong>{tools[active].name}</strong><span>{tools[active].use}</span></p></div>
        </div>
        {!lessMotion && <button type="button" className="pause-button" onClick={togglePaused}>{paused ? "Play" : "Pause"}<span className="sr-only"> skills animation</span></button>}
      </div>
      <ul className="agent-skills">
        {agentSkills.map(({ name, text, glyph }) => (
          <li key={name}>
            <svg viewBox="0 0 120 80" aria-hidden="true" focusable="false">{glyphs[glyph]}</svg>
            <div><h3>{name}</h3><p>{text}</p></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
