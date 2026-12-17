import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your first editing portfolio — Ayush’s starter guide",
  description: "Where to find footage, what to practise and how to share your first edits with recruiters.",
};

export default function EditingGuide() {
  return (
    <main id="editing-main" className="edit-wrap edit-guide">
      <p className="edit-kicker">Editing notes</p>
      <h1>Make your<br />first edit.</h1>
      <p className="edit-large">Start with something you can film today. Opening a box, making a drink or explaining a hobby can give you enough footage for a short video.</p>
      <p>You can watch <a href="/editing#macbook-unboxing">my MacBook unboxing</a> for an example.</p>
      <nav aria-label="Guide contents"><a href="#footage">Find footage</a><a href="#projects">Pick a project</a><a href="#plan">Make a reel</a><a href="#remote">Find work</a><a href="#publish">Share your edit</a></nav>

      <section id="footage">
        <h2>Where can I get footage?</h2>
        <p>Your phone is a good place to start. Try a wide shot of the whole scene, then move closer to film the details. Ask anyone you film before sharing the video.</p>
        <ul>
          <li><a href="https://www.pexels.com/videos/">Pexels Videos</a> has free clips. Search for a specific subject, like a rainy street, and read the <a href="https://www.pexels.com/license/">license</a> before you use them.</li>
          <li><a href="https://mixkit.co/free-stock-video/">Mixkit</a> has short clips too. Check the <a href="https://mixkit.co/license/">license on each clip</a> to see whether you can use it in a public portfolio.</li>
          <li><a href="https://editstock.com/">EditStock</a> sells footage from film scenes. If you want to practise cutting a conversation, check its <a href="https://editstock.com/pages/terms-of-use">terms</a> and follow its <a href="https://editstock.com/pages/proper-use-and-credit">credit instructions</a>.</li>
        </ul>
        <details><summary>What records should I keep?</summary><p>Save each creator’s name, the link, the date and a copy of the permission or license. Do this for music and sound effects too. Include any required credits when you publish.</p></details>
      </section>

      <section id="projects">
        <h2>Pick one small project.</h2>
        <article id="the-weekend"><h3>A weekend in one place</h3><p>Choose 8–12 clips from the same place. Start with a wide shot so we know where we are. Then show a few details. Aim for 30–45 seconds and try one version with just the sounds of the place.</p></article>
        <article id="one-good-idea"><h3>Explain one thing</h3><p>Film yourself explaining a hobby for two minutes. Cut it to 30–60 seconds, keeping the part a new listener needs most. Add captions and watch it on your phone with the sound off.</p></article>
        <article id="small-rituals"><h3>A short practice ad</h3><p>Film yourself making a cup of coffee. Pick one sound, like the first pour, to build a 15–30 second edit around. Try two different openings and see which one makes you want to keep watching.</p></article>
      </section>

      <section id="plan">
        <h2>Build up to a short reel.</h2>
        <ol>
          <li><strong>Week one.</strong> Learn to bring clips into your editor, trim them and save a finished video. Try the talking video first.</li>
          <li><strong>Week two.</strong> Edit the weekend video. Ask a friend where their attention wandered, then try a shorter cut.</li>
          <li><strong>Week three.</strong> Make the practice ad. Watch it on a phone and listen with headphones before sharing it.</li>
          <li><strong>Week four.</strong> Pick the strongest moments from your finished edits. Put your favourite first, cut them into a 30–45 second reel, and finish with your name and email.</li>
        </ol>
      </section>

      <section id="remote">
        <h2>Apply for remote editing work.</h2>
        <p>Try searching for “remote junior video editor” or “remote assistant editor” on job boards and studio websites. Check where applicants can live and which hours the team works.</p>
        <p>Send the edit closest to the job. For a role editing interviews, share a clip where the voice is clear and the captions are easy to follow. Say what you edited yourself, which software you used and when you can work.</p>
        <p>If the team asks for a test edit, agree on the time limit, payment and how they can use the video before you start.</p>
      </section>

      <section id="publish">
        <h2>Share your finished edit.</h2>
        <ol>
          <li>Save an MP4 copy for the web and keep the full-size original.</li>
          <li>Give the video a title. Say whether it was a personal, college or client project. Mention one choice you made, like why you shortened the opening.</li>
          <li>Add credits for footage and music. Open the portfolio link on your phone while signed out and check that a recruiter can press play and find your email.</li>
        </ol>
      </section>
    </main>
  );
}
