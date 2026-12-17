import DisplayControls from "@/components/DisplayControls";
import { site } from "@/content/site";

export default function PortfolioLayout({children}: {children: React.ReactNode}) {
  return <div className="portfolio-page">
    <header className="page-bar">
      <a href="/">← Simonfolio</a>
      <DisplayControls />
    </header>
    <main>{children}</main>
    <footer className="page-bar">
      <a href="/">Home</a>
      <a href="/recruiters/">Recruiters</a>
      <a href="/archive/">Archive</a>
      <a href={`mailto:${site.contact.email}`}>Email Ayush</a>
    </footer>
  </div>;
}
