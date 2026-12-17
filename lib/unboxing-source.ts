const localSource = "/editing/work/macbook-unboxing.mp4";
const configured = process.env.NEXT_PUBLIC_UNBOXING_VIDEO_URL;
export const unboxingSource = configured && URL.canParse(configured) && new URL(configured).protocol === "https:"
  ? configured : localSource;
