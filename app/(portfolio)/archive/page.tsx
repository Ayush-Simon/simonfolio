import Image from "next/image";

export const metadata = {title: "Simonfolio — Design archive"};

export default function Archive() {
  return <>
    <p className="eyebrow">Simonfolio · Design archive</p>
    <h1>Past screens</h1>
    <h2>First LCD edition</h2>
    <p>I turned the homepage into a handheld display with pixel portraits and a moving waveform. This was the version just before I added sound and screen controls.</p>
    <Image src="/desktop/lcd-first.webp" alt="First green LCD homepage with the DJ portrait and waveform" width={1440} height={900} />
    <h2>Sky edition</h2>
    <p>The earlier portfolio opened with a waving avatar. The sky changed with the time and weather in Bhubaneswar, and I arranged the projects like a tracklist.</p>
    <Image src="/desktop/sky-edition.webp" alt="Sky edition with a waving avatar above the introduction" width={1440} height={900} />
  </>;
}
