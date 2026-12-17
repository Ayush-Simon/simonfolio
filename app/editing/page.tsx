import WorkStatus from "@/components/WorkStatus";
import type { Metadata } from "next";
import UnboxingVideo from "@/components/UnboxingVideo";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Ayush Simon Barwa — Video editing portfolio",
  description: "Watch Ayush’s MacBook unboxing edit and get in touch about remote junior editing roles.",
};

const email = `mailto:${site.contact.email}?subject=Remote%20video%20editing%20opportunity`;

const workflow = [
  ["Pick the shots", "I watch the clips, choose the moments I want to keep and put them in order."],
  ["Trim and listen", "I shorten shots that feel too long, check the sound and add captions if they help."],
  ["Share a first version", "I ask which parts feel clear and where the video drags. Then I make changes and save the final video."],
];

const questions = [
  ["What roles are you looking for?", "I’m looking for remote junior or assistant editor jobs. I’d like to help make short videos for creators and small teams."],
  ["What should I put in my email?", "Tell me what kind of video you need, when you need it and what the role pays."],
];

export default function EditingPortfolio() {
  return (
    <main id="editing-main" tabIndex={-1}>
      <section className="edit-hero">
        <div className="edit-wrap edit-hero-inner">
          <p className="edit-pill">Open to remote editing roles</p>
          <div><WorkStatus /></div>
          <h1>My first<br /><em>video edits.</em></h1>
          <p>I’m Ayush. I’m learning how to turn everyday footage into short videos, starting with my own MacBook unboxing.</p>
          <a className="edit-button" href="#work">Watch my edit</a>
        </div>
        <div className="edit-wrap edit-frame-note">Still from MacBook Unboxing</div>
      </section>

      <section id="work" className="edit-section edit-wrap">
        <p className="edit-label">Work</p>
        <h2>My latest edit.</h2>
        <article className="edit-feature" id="macbook-unboxing">
          <UnboxingVideo />
          <div className="edit-feature-copy">
            <p className="edit-label">Product unboxing / 27 seconds</p>
            <h3>MacBook Unboxing.</h3>
            <p>I start with the box under the monitor and hold the reveal of the welcome screen until the end.</p>
          </div>
        </article>
      </section>

      <section id="about" className="edit-about">
        <div className="edit-wrap edit-about-inner">
          <div><p className="edit-label">About</p><h2>How I got into editing.</h2></div>
          <p>I like making apps and mixing music. Editing lets me try both interests together, especially when I’m choosing the moment to cut from one shot to the next.</p>
        </div>
      </section>

      <section id="process" className="edit-wrap edit-section">
        <p className="edit-label">Process</p>
        <h2>How I edit.</h2>
        <div className="edit-notes">
          {workflow.map(([title, description]) => (
            <article key={title}><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>

      <section className="edit-wrap edit-section edit-faq">
        <div><p className="edit-label">FAQ</p><h2>Working with me.</h2></div>
        <div>{questions.map(([question, answer]) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}</div>
      </section>

      <section id="contact" className="edit-contact">
        <div className="edit-wrap">
          <p className="edit-label">Remote jobs and freelance work</p>
          <h2>Have a video<br />I could help with?</h2>
          <a className="edit-button" href={email}>Email Ayush</a>
          <a className="edit-email" href={email}>{site.contact.email}</a>
        </div>
      </section>
    </main>
  );
}
