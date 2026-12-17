// Your work, grouped into "tracks". Add real projects here — the tracklist builds itself.
// Optional covers live under /public. Projects without images use a text card.

export type TrackId = "web" | "posters" | "brand" | "systems";

export type Project = {
  title: string;
  year: number;
  tags: string[];
  cover?: string;
  coverAlt?: string;
  link?: string;
  decision?: string;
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
        cover: "/desktop/groove-mix.webp",
        coverAlt: "Groove’s Mix screen with separate current and next decks",
        decision: "I separated the next track from the one that’s playing. The Mix screen lets you cue and preview the next song, choose its starting point on the waveform, and then bring it in with the crossfader.",
        year: 2026,
        tags: ["audio", "web app", "DJ tools"],
        link: "https://github.com/Ayush-Simon/groove",
        story: "I built Groove so I could mix two songs in a browser. It shows each song’s speed and key, which helps me pick what to play next.",
      },
      {
        title: "NYC Flood Watch",
        cover: "/desktop/flood-risk.webp",
        coverAlt: "Road flood-risk map from the NYC Flood Watch report",
        year: 2026,
        tags: ["Python", "LSTM", "geospatial data"],
        link: "https://github.com/Ayush-Simon/Flood-Prediction",
        story: "For my final-year project, I explored whether rainfall could help predict street flooding. The map lets you replay past storms and compare predictions with water levels from 27 sensors in New York City.",
      },
      {
        title: "Library Management System",
        cover: "/desktop/library-repository.webp",
        coverAlt: "GitHub repository preview for the Library Management System backend",
        year: 2026,
        tags: ["Node.js", "Express", "MySQL"],
        link: "https://github.com/Ayush-Simon/library_management_system",
        story: "I worked on the part of a college library app that manages books and accounts. Students and librarians have different permissions, and librarians can add new books.",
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
        tags: ["portfolio", "animation", "interaction design"],
        cover: "/desktop/simonfolio-home.webp",
        coverAlt: "Simonfolio homepage with a pixel headline and DJ avatar on a green LCD-style screen",
        link: "https://github.com/Ayush-Simon/simonfolio",
        story: "I built this site to put my design projects, music and video edits in one place. The DJ controller turns as you scroll through the page.",
      },
    ],
  },
];
