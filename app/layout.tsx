import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/data/profile";

const display = Cormorant_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-display-face", display: "swap" });
const body = Jost({ subsets: ["latin"], variable: "--font-body-face", display: "swap" });

const title = "Yousuf Borna | AI Engineer";
const description = "AI engineer in San Diego. I engineer RAG pipelines, LLM tool-calling workflows, and backend services, evaluated for hallucinations and regressions.";

export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };

// Runs before the first paint, so night visitors never see a flash of day.
// A saved choice wins. Otherwise the page follows the visitor's device.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="wrap footer-top">
            <p>AI engineer building features people can test and trust.</p>
            <ul><li><a href={profile.linkedin}>LinkedIn</a></li><li><a href={profile.github}>GitHub</a></li>{profile.resume && <li><a href={profile.resume} target="_blank" rel="noopener">Résumé</a></li>}</ul>
          </div>
          <div className="wrap footer-end label"><p>San Diego, CA</p><a href="#main">Back to top ↑</a></div>
        </footer>
      </body>
    </html>
  );
}
