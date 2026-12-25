import { profile } from "@/data/profile";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "Projects", href: "#projects" },
  { label: "Career", href: "#career" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <a href="#main" className="brand">{profile.name}</a>
        <nav aria-label="Main navigation"><ul className="site-links">{links.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
        <div className="header-actions"><ThemeToggle /><a href="#contact" className="button">Get in touch</a></div>
      </div>
      <div className="progress" aria-hidden="true" />
    </header>
  );
}
