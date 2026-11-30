// All the words on the site live here. Edit freely — no components to touch.
// Anything marked TODO is a placeholder waiting for the real thing.

export const site = {
  name: "simonfolio",
  owner: "Ayush Simon Barwa",
  title: "Ayush Simon Barwa — frontend developer & designer",
  description:
    "college student. freelance frontend websites, posters, brand identity and a bit of system design. djs for fun.",

  nav: [
    { label: "work", href: "#tracks" },
    { label: "music", href: "#b-side" },
    { label: "contact", href: "#contact" },
  ],

  preloader: { bpm: 128, label: "bpm" },

  // The background follows the time of day and the live weather here.
  // Preview any look with ?sky=dawn|day|dusk|night and ?weather=clear|clouds|fog|drizzle|rain|storm|snow
  sky: {
    city: "bhubaneswar",
    latitude: 20.2961,
    longitude: 85.8245,
    timezone: "Asia/Kolkata",
    utcOffsetMin: 330,
  },

  hero: {
    hello: "hey, i'm",
    line: "I design and build websites. Behind the decks, I mix the music.",
    action: { label: "explore my work", href: "#tracks" },
    secondary: { label: "how I work", href: "#process" },
  },

  story: {
    phrases: ["i design things", "and then i build them", "so they look good", "and actually work."],
    question: "okay so… what have i made?",
  },

  tracks: {
    heading: "selected work",
    hint: "the tracklist behind this portfolio.",
  },

  bside: {
    heading: "the dj",
    lines: [
      "off the clock (well, out of class), i dj.",
      "same brain as design honestly — reading the room, building up, knowing when to drop.",
    ],
    // TODO: paste a SoundCloud / Mixcloud *embed* URL, e.g.
    // "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/you/your-mix"
    mixEmbedUrl: "",
    vinylHint: "scroll faster and the record spins faster.",
  },

  pillars: {
    heading: "how i work",
    items: [
      {
        title: "space is a feeling",
        body: "most of design is deciding what to leave out. drag it and feel the difference.",
      },
      {
        title: "one colour, on purpose",
        body: "pick one accent and make it mean something. go on, pick one.",
      },
      {
        title: "the little stuff",
        body: "the details you only find if you poke around. like this one.",
      },
    ],
  },

  contact: {
    heading: "let’s make something.",
    sub: "Have a website or design project in mind? Tell me about it.",
    email: "simonbarwa48@gmail.com",
    copied: "copied. talk soon.",
    socials: [
      { label: "portfolio source on GitHub", href: "https://github.com/Ayush-Simon/simonfolio" },
    ],
    footer: "thanks for listening.",
    copyLabel: "copy email",
    mailApp: "send an email",
  },
} as const;
