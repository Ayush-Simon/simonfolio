// Add finished, licensed edits here. Blank videoUrl keeps each piece explicitly planned.
// Use a local /editing/work/name.mp4 URL (files in public/editing/work), or an
// HTTPS YouTube/Vimeo watch URL. External URLs open on their hosting service.
export type EditingProject = {
  slug: string; title: string; format: string; duration: string;
  description: string; skills: string; videoUrl: string; poster: string;
  credits: string; decisions: string;
};
export const editingProjects: EditingProject[] = [
  { slug: "the-weekend", title: "The weekend, recut.", format: "Travel / brand film", duration: "30–45 seconds", description: "A self-directed destination film: anticipation, arrival, then a moment worth staying for.", skills: "Story structure, sound design, colour", videoUrl: "", poster: "", credits: "", decisions: "" },
  { slug: "one-good-idea", title: "One idea. No distractions.", format: "Talking-head / social", duration: "30–60 seconds", description: "A self-recorded explanation shaped into a clear, captioned vertical story.", skills: "Dialogue cleanup, captions, pacing", videoUrl: "", poster: "", credits: "", decisions: "" },
  { slug: "small-rituals", title: "Small rituals.", format: "Product / spec ad", duration: "15–30 seconds", description: "An independently conceived coffee spot, built around detail, rhythm and a simple call to action.", skills: "Match cuts, music editing, delivery formats", videoUrl: "", poster: "", credits: "", decisions: "" },
];
