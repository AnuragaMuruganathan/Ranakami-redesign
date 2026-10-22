/** Focal points for photos whose subject sits off-centre, as CSS object-position. */
const focal: Record<string, string> = {
  "/images/access-bars.webp": "60% 78%",
  "/images/sound-journey.webp": "58% 55%",
  "/images/sanctuary-7592.webp": "50% 85%",
  "/images/sanctuary-7628.webp": "72% 60%",
};

export const focus = (src: string) => (focal[src] ? { objectPosition: focal[src] } : undefined);
