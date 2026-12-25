import Image from "next/image";
import type { Project } from "@/data/projects";
import type { System } from "@/data/systems";
import { Chips } from "./chips";
import { DemoVideo } from "./demo-video";
import { SystemDiagram } from "./system-diagram";

function ProjectLink({ href, label, project, outline = false }: { href: string; label: string; project: string; outline?: boolean }) {
  if (!href) return <span className="button button-soon">{label}<i>soon</i></span>;
  return <a href={href} className={outline ? "button button-outline" : "button"}>{label}<span className="sr-only"> for {project}</span><span aria-hidden="true">↗</span></a>;
}

export function ProjectShowcase({ project, index, design }: { project: Project; index: number; design?: System }) {
  const { id, name, status, tagline, description, technologies, stackLabel, parts, decisions, measures, demoUrl, githubUrl, video, screenshot } = project;
  return (
    <article className="project sheet" aria-labelledby={`${id}-heading`}>
      <header className="project-head">
        <span className="numeral" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <div><p className="label">{status}</p><h3 id={`${id}-heading`}>{name}</h3></div>
      </header>
      {video ? <div className="stage"><DemoVideo src={video} poster={screenshot?.src} name={name} /></div>
        : screenshot && <div className="stage"><Image {...screenshot} alt={screenshot.alt} sizes="(min-width: 1240px) 1080px, 92vw" /></div>}
      {design && <SystemDiagram system={design} />}
      <div className="project-body">
        <p className="tagline">{tagline}</p>
        <div>
          <p>{description}</p>
          {parts && <ul className="parts" aria-label={`Parts of ${name}`}>{parts.map((part) => <li key={part}>{part}</li>)}</ul>}
          <p className="label stack-label">{stackLabel}</p>
          <Chips items={technologies} label={`Tools for ${name}`} />
          <p className="actions"><ProjectLink href={demoUrl} label="Live demo" project={name} /><ProjectLink href={githubUrl} label="GitHub" project={name} outline /></p>
        </div>
      </div>
      {decisions && <section className="project-extra" aria-labelledby={`${id}-decisions`}>
        <h4 id={`${id}-decisions`}>Design <em>decisions</em></h4>
        <ul className="decisions">{decisions.map(({ title, text }) => <li key={title}><h5>{title}</h5><p>{text}</p></li>)}</ul>
      </section>}
      {measures && <section className="project-extra" aria-labelledby={`${id}-measures`}>
        <h4 id={`${id}-measures`}>How I’ll <em>measure it</em></h4>
        <ul className="measures">{measures.items.map(({ name: measure, result }) => <li key={measure}>{result && <strong>{result}</strong>}<span>{measure}</span></li>)}</ul>
        <p>{measures.note}</p>
      </section>}
    </article>
  );
}
