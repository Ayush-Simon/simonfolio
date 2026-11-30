import wavingPortrait from "@/public/avatar/wave.webp";

// Your work, grouped into "tracks". Add real projects here — the tracklist builds itself.
// Optional covers live under /public. Projects without images use a text card.

export type TrackId = "web" | "posters" | "brand" | "systems";

export type Project = {
  title: string;
  year: number;
  tags: string[];
  cover?: string;
  link?: string;
  story: string; // one line, in your tone
};

export type Track = {
  id: TrackId;
  number: string;
  title: string;
  blurb: string;
  projects: Project[];
};

export const tracks: Track[] = [
  {
    id: "systems",
    number: "01",
    title: "apps & experiments",
    blurb: "a DJ booth, a flood map and a library desk.",
    projects: [
      {
        title: "Groove",
        year: 2026,
        tags: ["audio", "web app", "DJ tools"],
        link: "https://github.com/Ayush-Simon/groove",
        story: "Load songs from your own collection, line up their waveforms and crossfade between two decks. Groove detects tempo and key to help you choose the next track.",
      },
      {
        title: "NYC Flood Watch",
        year: 2026,
        tags: ["Python", "LSTM", "geospatial data"],
        link: "https://github.com/Ayush-Simon/Flood-Prediction",
        story: "How far ahead can rainfall warn us about street flooding? This final-year project compares forecasts against water depths at 27 New York City sensors and lets you replay past storms on a map.",
      },
      {
        title: "Library Management System",
        year: 2026,
        tags: ["Node.js", "Express", "MySQL"],
        link: "https://github.com/Ayush-Simon/library_management_system",
        story: "A backend for a college library, with separate access for students and librarians and a procurement workflow for adding books to the collection.",
      },
    ],
  },
  {
    id: "web",
    number: "02",
    title: "frontend websites",
    blurb: "sites that look good and actually work.",
    projects: [
      {
        title: "Simonfolio",
        year: 2026,
        tags: ["Next.js", "GSAP", "interaction design"],
        cover: wavingPortrait.src,
        link: "https://github.com/Ayush-Simon/simonfolio",
        story: "A portfolio that follows the sky in Bhubaneswar. Explore the waving avatar, scroll-driven record and interactive design experiments.",
      },
    ],
  },
];
