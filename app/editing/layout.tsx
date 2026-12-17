import DisplayControls from "@/components/DisplayControls";
import Link from "next/link";
import { site } from "@/content/site";
import "./editing.css";

export default function EditingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="editing-site">
      <a className="skip-link" href="#editing-main">Skip to content</a>
      <header className="edit-nav edit-wrap">
        <Link className="edit-wordmark" href="/editing">Ayush Simon Barwa</Link>
        <Link href="/editing/guide">Starter guide</Link>
        <DisplayControls />
      </header>
      {children}
      <footer className="edit-footer edit-wrap">
        <span>{site.owner}</span>
        <Link href="/">Design &amp; development</Link>
        <Link href="/editing/guide">Starter guide</Link>
      </footer>
    </div>
  );
}
