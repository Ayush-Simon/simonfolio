import WorkStatus from "@/components/WorkStatus";
import UnboxingVideo from "@/components/UnboxingVideo";
import { site } from "@/content/site";
import { tracks } from "@/content/projects";

export const metadata = {title: "Ayush Simon Barwa — Recruiter overview"};

export default function Recruiters() {
  return <>
    <p className="eyebrow">Bhubaneswar, India · IST</p>
    <WorkStatus />
    <h1>{site.owner}</h1>
    <p>I’m looking for remote junior or assistant video editing roles. I also design and build web apps, including a browser mixer for DJs.</p>
    <div className="page-actions">
      <a href="/ayush-simon-barwa.pdf" download>Download résumé (PDF)</a>
      <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
    </div>
    <section className="film-summary">
      <UnboxingVideo />
      <div>
        <h2>MacBook Unboxing</h2>
        <p>Product video · 27 seconds</p>
        <p>I cut from the box under my monitor to the first startup, saving the welcome screen for the final shot.</p>
        <a href="/editing/">My editing process</a>
      </div>
    </section>
    <h2>Selected projects</h2>
    {tracks.flatMap(track => track.projects).map(project =>
      <article key={project.title}>
        <h3><a href={project.link?.endsWith("/groove") ? "/groove/" : project.link}>{project.title} ↗</a></h3>
        <p>{project.story}</p>
      </article>)}
    <a href={site.contact.socials[0].href}>GitHub profile ↗</a>
  </>;
}
