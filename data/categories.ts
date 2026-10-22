import type { CategoryId } from "./services";

export type Category = {
  slug: CategoryId;
  name: string;
  tagline: string;
  intro: string;
  closing: string;
  cta: string;
  image: string;
  cover: string;
};

export const categories: Category[] = [
  {
    slug: "energy-healing",
    name: "Energy Healing",
    tagline: "Deep renewal through energy work.",
    intro:
      "Restore balance, release blockages and nurture your whole being. Choose one modality, or combine them for a fuller journey.",
    closing: "Feel lighter, clearer and more at home in yourself.",
    cta: "Yes, I am ready for healing",
    image: "/images/chakra-silhouette.webp",
    cover: "/images/access-bars.webp",
  },
  {
    slug: "body-movement",
    name: "Body Movement",
    tagline: "Move with awareness, breathe with intention, live in flow.",
    intro:
      "Movement as a language between body, mind and spirit. Slow down, listen within and wake your body’s natural intelligence.",
    closing: "Weekly classes and private journeys in our garden studio.",
    cta: "Move with ease",
    image: "/images/homebase.webp",
    cover: "/images/qigong.webp",
  },
  {
    slug: "serenity",
    name: "Serenity",
    tagline: "Gentle gatherings to soothe your soul.",
    intro:
      "Sound, breath, ritual and creativity to help you unwind, release and return to your natural state of peace.",
    closing: "Let your soul rest, recharge and rise.",
    cta: "Reserve my serenity",
    image: "/images/soul-reading-2.webp",
    cover: "/images/sound-journey.webp",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
