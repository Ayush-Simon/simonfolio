import Image from "next/image";
import { tracks } from "@/content/projects";

export const metadata = {title: "Groove — A two-deck mixer by Ayush Simon Barwa"};

export default function Groove() {
  const project = tracks[0].projects[0];
  return <>
    <p className="eyebrow">Product design & development · {project.year}</p>
    <h1>Groove</h1>
    <p>{project.story}</p>
    <Image src={project.cover!} width={1440} height={900} alt={project.coverAlt!} />
    <h2>The problem</h2>
    <p>When I’m DJing, I need to hear the next track before the audience does. If I move the playhead to check a beat, it needs to be obvious which song I’m changing.</p>
    <h2>Two decks, two jobs</h2>
    <p>{project.decision}</p>
    <h2>How a transition works</h2>
    <ol>
      <li><strong>Choose.</strong> Compare the speed and key of the next song with the one that’s playing.</li>
      <li><strong>Prepare.</strong> Find the first beat on the waveform and preview the cue point.</li>
      <li><strong>Mix.</strong> Bring the new track in gradually with the crossfader.</li>
    </ol>
    <h2>What I’d test next</h2>
    <p>I’d ask a first-time DJ to cue a second track while the first plays. I’d watch which deck they reach for, whether they can tell what the audience hears, and where they hesitate before moving the fader.</p>
    <div className="page-actions">
      <a href={project.link}>View Groove on GitHub ↗</a>
      <a href="/#b-side">Try the portfolio mixer</a>
    </div>
  </>;
}
