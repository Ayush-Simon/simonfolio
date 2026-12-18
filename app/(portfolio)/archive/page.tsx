import Image from "next/image";

export const metadata = {title: "Simonfolio — Design archive"};

export default function Archive() {
  return <>
    <p className="eyebrow">Simonfolio · Design archive</p>
    <h1>First LCD edition</h1>
    <p>I turned the homepage into a handheld display with pixel portraits and a moving waveform. This was the version just before I added sound and screen controls.</p>
    <Image src="/desktop/lcd-first.webp" alt="First green LCD homepage with the DJ portrait and waveform" width={1440} height={900} />
  </>;
}
