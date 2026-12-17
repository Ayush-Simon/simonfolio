import Image from "next/image";
import Mixer from "@/components/Mixer";
import WorkStatus from "@/components/WorkStatus";
import DisplayControls from "@/components/DisplayControls";
import PixelIcon from "@/components/PixelIcon";
import type { Metadata } from "next";
import PixelAvatar from "@/components/PixelAvatar";
import WatchUnboxing from "@/components/WatchUnboxing";
import DesktopMotion from "@/components/DesktopMotion";
import ProjectWindows from "@/components/ProjectWindows";
import UnboxingVideo from "@/components/UnboxingVideo";
import { tracks } from "@/content/projects";
import { site } from "@/content/site";
import "./desktop.css";

export const metadata: Metadata = {
  title: "Ayush Simon Barwa — Product designer & DJ",
  description: "Product design, web experiments and DJing by Ayush Simon Barwa, with video editing on the side.",
};

const projects = tracks.flatMap((track) => track.projects);

export default function Home() {
  return (
    <div className="desk" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <DesktopMotion />
      <header className="desk-mast">
        <a href="#top" aria-label="Simonfolio home">{site.name}</a>
        <DisplayControls />
        <a className="hire-link" href="/recruiters/">Recruiters</a>
        <a className="mast-email" href={`mailto:${site.contact.email}`}>Email Ayush</a>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="desk-hero" aria-labelledby="desk-name">
          <div className="desk-portrait-stage" aria-hidden="true"><PixelAvatar dj /></div>
          <div className="desk-hero-content">
            <div className="desk-profile">
              <div><strong>{site.owner}</strong><span>Bhubaneswar, India</span><WorkStatus /></div>
            </div>
            <div className="desk-headline">
              <h1 id="desk-name">I design apps.<br /><em>I mix music.</em></h1>
              <a className="desk-sticker desk-sticker-design" href="#tracks"><span aria-hidden="true"><PixelIcon name="design" /></span> Product design</a>
              <a className="desk-sticker desk-sticker-dj" href="#b-side"><span aria-hidden="true"><PixelIcon name="music" /></span> Behind the decks</a>
              <a className="desk-sticker desk-sticker-edit" href="#extras"><span aria-hidden="true"><PixelIcon name="film" /></span> Video editing</a>
            </div>
            <p>I’m learning product design by building small apps. In my spare time, I DJ and edit videos.</p>
            <div className="hero-paths"><a href="#tracks" className="desk-hero-link">See design projects <span aria-hidden="true"><PixelIcon name="down" /></span></a><WatchUnboxing /></div>
          </div>
        </section>

        <section id="tracks" className="desk-work desk-grid-paper">
          <div className="desk-wrap desk-section">
            <div className="desk-section-title" data-desk-reveal>
              <p className="desk-meta">Selected work</p>
              <h2>Things I’ve <em>made.</em></h2>
              <p>Featured project · Groove, my two-deck music app.</p>
            </div>
            <a className="case-link" href="/groove/">Read the Groove case study</a>
            <ProjectWindows projects={projects} />
          </div>
        </section>

        <section id="b-side" className="deck-run" aria-labelledby="deck-title">
          <div className="deck-stage">
            <div className="deck-inner">
              <header className="deck-header">
                <div><h2 id="deck-title">Behind the <em>decks.</em></h2></div>
                <p className="deck-model">Pioneer DJ<br /><strong>DDJ-FLX4</strong></p>
              </header>
              <Mixer />
            </div>
          </div>
        </section>
        <div className="deck-caption desk-wrap">
          <p>I DJ for fun. My favourite part is finding two songs that sound good together. I built Groove to try out those mixes in a browser.</p>
          <a className="desk-action" href="https://github.com/Ayush-Simon/groove">Explore Groove <span aria-hidden="true"><PixelIcon name="external" /></span></a>
        </div>
        {site.bside.mixEmbedUrl && <iframe className="desk-mix" title="Ayush’s DJ mix" src={site.bside.mixEmbedUrl} loading="lazy" />}

        <section id="extras" className="desk-grid-paper">
          <div className="desk-wrap desk-section desk-extra">
            <div data-desk-reveal>
              <p className="desk-meta">Extras</p>
              <h2>Video <em>editing.</em></h2>
              <p>I open on the box under the monitor and end on the MacBook’s welcome screen. The whole unboxing takes 27 seconds.</p>
              <a className="desk-action" href="/editing#work">My editing page</a>
            </div>
            <div className="desk-unboxing" id="macbook-film"><UnboxingVideo /></div>
          </div>
        </section>

        <section className="desk-faq desk-grid-paper" aria-labelledby="desk-faq-title">
          <div className="desk-wrap desk-faq-grid" data-desk-reveal>
            <h2 id="desk-faq-title">A little <em>about me.</em></h2>
            <div>
              <details><summary>What do you design and build?</summary><p>I make websites and small apps. For my final-year project, I worked on a map that shows where streets might flood in New York City.</p></details>
              <details><summary>Where can I see your video work?</summary><p>Watch my MacBook unboxing edit on the <a href="/editing">video editing portfolio</a>.</p></details>
              <details><summary>How can I get in touch?</summary><p>Email me with a little about your project or role. I’d love to hear what you’re working on.</p></details>
            </div>
          </div>
        </section>

        <section id="contact" className="desk-contact desk-section">
          <div className="desk-wrap">
            <div className="desk-contact-card" data-desk-reveal>
              <Image className="contact-avatar" src="/avatar/wave.webp" width={500} height={500} alt="" loading="lazy" />
              <h2>Say <em>hello.</em></h2>
              <p>I’m looking for remote junior editing work. You can also write to me about design or music.</p>
              <a className="desk-action" href={`mailto:${site.contact.email}`}>Email Ayush</a>
            </div>
            <footer className="desk-footer">
              <a href="#top" className="desk-brand">{site.name}</a>
              <a href="/archive/">Archive</a>
              <a href={site.contact.socials[0].href}>GitHub</a>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
