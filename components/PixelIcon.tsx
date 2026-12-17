const paths = {
  settings: "M5 0h4v2h2V1h2v2h-1v2h2v4h-2v2h1v2h-2v-1H9v2H5v-2H3v1H1v-2h1V9H0V5h2V3H1V1h2v1h2z M5 5v4h4V5z",
  design: "M1 1h12v2H3v8h8V7h2v6H1z M6 7h1V6h1V5h1V4h1V3h1V2h1V1h2v3h-1v1h-1v1h-1v1h-1v1H9v1H6z",
  music: "M4 2h4V1h5v10h-1v1H9v-1H8V9h1V8h2V4H6v8H5v1H2v-1H1v-2h1V9h2z",
  film: "M0 2h14v10H0z M3 4v6h3V4z M8 4v6h3V4z M1 4v2h1V4z M1 8v2h1V8z M12 4v2h1V4z M12 8v2h1V8z",
  play: "M3 1h2v1h2v1h2v1h2v1h2v4h-2v1H9v1H7v1H5v1H3z",
  arrow: "M1 6h8V4H7V2h2v2h2v2h2v2h-2v2H9v2H7v-2h2V8H1z",
  close: "M2 2h2v2h2v2h2V4h2V2h2v2h-2v2H8v2h2v2h2v2h-2v-2H8V8H6v2H4v2H2v-2h2V8h2V6H4V4H2z",
  external: "M4 1h9v9h-2V5H9v2H7v2H5v2H3v2H1v-2h2V9h2V7h2V5h2V3H4z",
};

export default function PixelIcon({ name }: { name: keyof typeof paths | "left" | "down" }) {
  const path = name === "left" || name === "down" ? paths.arrow : paths[name];
  return <svg className={`pixel-icon pixel-${name}`} aria-hidden="true" viewBox="0 0 14 14" fill="currentColor" shapeRendering="crispEdges">
    <path d={path} fillRule="evenodd" />
  </svg>;
}
