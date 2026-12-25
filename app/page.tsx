import Image from "next/image";
import portrait from "@/public/yousuf-cutout.png";
import { Chips } from "@/components/chips";
import { ProjectShowcase } from "@/components/project-showcase";
import { Silk } from "@/components/silk";
import { SkillsOrbit } from "@/components/skills-orbit";
import { about, education, profile, strengths, ticker } from "@/data/profile";
import { projects } from "@/data/projects";
import { agentSkills, credentials, mainTools, skillGroups } from "@/data/skills";
import { holdtrueDesign } from "@/data/systems";
import { jobs } from "@/data/work";

const headline = ["I build production-grade,", "scalable AI systems", "that solve real-world", "problems smartly."].map((line) => line.split(" "));

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-heading">
        <Silk />
        <div className="wrap hero-body">
          <p className="label">AI Engineer · San Diego, CA</p>
          <h1 id="hero-heading">{headline.map((words, line) => (
            <span key={line} className="line">{words.map((word, index) => <span key={index}><span className="word" style={{ animationDelay: `${200 + line * 220 + index * 80}ms` }}>{word}</span>{" "}</span>)}</span>
          ))}</h1>
          <div className="hero-foot">
            <p>I engineer RAG pipelines, LLM tool-calling workflows, and the backend services behind them. I evaluate against golden test cases to catch hallucinations and semantic regressions, and I measure latency and token use. Open to AI engineer, forward deployed, full-stack, and backend roles.</p>
            <p className="actions"><a href="#projects" className="button">See my projects</a>{profile.resume && <><a href={profile.resume} download className="button button-outline wide-only">Download résumé</a><a href={profile.resume} target="_blank" rel="noopener" className="button button-outline phone-only">View résumé</a></>}</p>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">{[0, 1].map((copy) => <ul key={copy}>{ticker.map((item) => <li key={item}>{item}</li>)}</ul>)}</div>
      </div>

      <section className="band sheet" aria-labelledby="strengths-heading">
        <div className="wrap">
          <p className="label">What I work on</p>
          <h2 id="strengths-heading">What I can <em>build for you.</em></h2>
          <ol className="strengths">{strengths.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section id="projects" className="band" aria-labelledby="projects-heading">
        <div className="wrap">
          <p className="label">Selected work</p>
          <h2 id="projects-heading">Personal <em>Projects</em></h2>
          {projects.map((project, index) => <ProjectShowcase key={project.id} project={project} index={index} design={project.id === holdtrueDesign.id ? holdtrueDesign : undefined} />)}
        </div>
      </section>

      <section id="career" className="band sheet" aria-labelledby="career-heading">
        <div className="wrap">
          <p className="label">Professional experience</p>
          <h2 id="career-heading">My <em>Career</em></h2>
          <ol className="jobs">{jobs.map((job) => (
            <li key={job.id}>
              <div className="job">
                <p className="label">{job.start} to {job.end}</p>
                <h3>{job.title}</h3>
                <p className="job-place">{job.organization}</p>
                <p>{job.summary}</p>
                <p>{job.team && `${job.team} · `}{job.location}</p>
              </div>
              <ul className="achievements">{job.cards.map((card) => (
                <li key={card.title}>
                  <p className="label">{card.kind}{card.result && <span className="result">{card.result}</span>}</p>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                  <Chips items={card.tools} label={`Used for ${card.title}`} />
                </li>
              ))}</ul>
            </li>
          ))}</ol>
        </div>
      </section>

      <section id="skills" className="band" aria-labelledby="skills-heading">
        <div className="wrap">
          <p className="label">Skills</p>
          <h2 id="skills-heading">The tools <em>I use</em></h2>
          <SkillsOrbit tools={mainTools} agentSkills={agentSkills} />
          <dl className="skill-rows">{skillGroups.map(({ title, skills }) => <div key={title}><dt>{title}</dt><dd><Chips items={skills} label={title} /></dd></div>)}</dl>
        </div>
      </section>

      <section id="about" className="band sheet" aria-labelledby="about-heading">
        <div className="wrap">
          <div className="about">
            <div className="portrait"><Image src={portrait} alt="Illustrated portrait of Yousuf wearing glasses and a tuxedo." sizes="(min-width: 900px) 460px, 90vw" /></div>
            <div>
              <p className="label">About</p>
              <h2 id="about-heading">Beyond the model. <em>Engineer the system.</em></h2>
              {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <div className="facts">
            <div>
              <h3 className="label">Education</h3>
              <ul>{education.map(({ school, degree, date, note }) => <li key={school}><div><strong>{degree}</strong><span>{school}</span>{note && <span>{note}</span>}</div><span>{date}</span></li>)}</ul>
            </div>
            <div>
              <h3 className="label">Certifications</h3>
              <ul>{credentials.map(({ name, issuer }) => <li key={name}><div><strong>{name}</strong></div><span>{issuer}</span></li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-heading">
        <Silk />
        <div className="wrap">
          <p className="label">Contact</p>
          <h2 id="contact-heading">Let’s build AI that <em>people can trust.</em></h2>
          <p>Hiring for an AI, full-stack or backend role? I’d like to hear about it.</p>
          <p className="actions"><a href={`mailto:${profile.email}`} className="button">Email me</a><a href={profile.linkedin} className="button button-outline">LinkedIn</a><a href={profile.github} className="button button-outline">GitHub</a></p>
        </div>
      </section>
    </main>
  );
}
