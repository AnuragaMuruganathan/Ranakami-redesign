export type CategoryId = "energy-healing" | "body-movement" | "serenity";

export type Service = {
  slug: string;
  name: string;
  category: CategoryId;
  duration: string;
  tagline: string;
  intro: string;
  notes?: string[];
  options?: { title: string; detail: string; text: string }[];
  benefitsTitle?: string;
  benefits: string[];
  closing: string;
  cta: string;
  image: string;
  detail?: string;
};

export const services: Service[] = [
  // Energy healing
  {
    slug: "access-bars",
    name: "Access Bars",
    category: "energy-healing",
    duration: "60",
    tagline: "Clear limiting beliefs and open space for new possibilities.",
    intro:
      "Gentle touch on 32 points of the head eases you into a deep theta state, releasing trapped energy and the beliefs that quietly shape your choices.",
    benefits: ["Stress relief", "Mental clarity", "Emotional balance", "Deep relaxation", "Energy boost", "Better sleep", "Creative flow", "Inner peace"],
    closing: "Your path to easeful change starts here.",
    cta: "Yes! I choose ease",
    image: "/images/access-bars.webp",
    detail: "/images/sanctuary-7614.webp",
  },
  {
    slug: "reiki-healing",
    name: "Reiki Healing",
    category: "energy-healing",
    duration: "60",
    tagline: "A gentle yet powerful therapy to restore balance and inner calm.",
    intro:
      "Universal life force energy flows through hands-on or distant work, clearing blockages, easing emotional tension and waking your own ability to heal.",
    notes: ["In person or remote"],
    benefitsTitle: "What you may experience",
    benefits: ["Less stress and anxiety", "Emotional release", "Restored energy flow", "Deep relaxation", "Better sleep", "Inner peace"],
    closing: "A soothing space to reset your energy and reconnect with your inner light.",
    cta: "Book Reiki Healing",
    image: "/images/reiki.webp",
  },
  {
    slug: "pranic-healing-2",
    name: "Pranic Healing",
    category: "energy-healing",
    duration: "30",
    tagline: "Cleanse and energise your aura for emotional and physical renewal.",
    intro:
      "A revered Asian energy technique. Personalised chakra cleansing releases deep-seated emotion and eases physical strain in a gentle, soothing way.",
    notes: ["In person or remote"],
    benefits: ["Energy cleansing", "Emotional balance", "Stress relief", "Deep relaxation", "Physical vitality", "Healing support", "Spiritual growth", "Inner peace"],
    closing: "Book your healing and let your natural energy flow again.",
    cta: "Book a session",
    image: "/images/pranic-healing.webp",
  },
  {
    slug: "chakra-balancing",
    name: "Chakra Balancing",
    category: "energy-healing",
    duration: "30",
    tagline: "Reformat your energy. Restore your inner harmony.",
    intro:
      "The B4 Format works through Body, Being, Bones and Blood to clear deep-rooted patterns and realign your chakras around a clear intention: love, work, home or financial flow.",
    notes: ["In person or remote"],
    benefits: ["Energetic reset", "Emotional release", "Mental clarity", "Deep relaxation", "Chakra harmony", "Stress relief", "Inner alignment", "Intention activation"],
    closing: "Ready to align your intentions with ease? Your reset begins here.",
    cta: "Align my chakras",
    image: "/images/chakra-crystals.webp",
    detail: "/images/chakra-silhouette.webp",
  },
  {
    slug: "energetic-facelift",
    name: "Energetic Facelift",
    category: "energy-healing",
    duration: "60",
    tagline: "Rejuvenate your face and body with gentle energy touch.",
    intro:
      "Not a treatment, a reset. No needles, no pressure: just energy and presence, inviting your body to let go of held stress and soften into its natural radiance.",
    benefits: ["Natural radiance", "Facial softening", "Stress release", "Nervous ease", "Youthful glow", "Graceful ageing", "Mental clarity", "Confidence boost"],
    closing: "When your face softens, your life softens too.",
    cta: "Say yes to radiance",
    image: "/images/pranic-hands.webp",
  },

  // Body movement
  {
    slug: "hatta-yoga",
    name: "Hatha Yoga",
    category: "body-movement",
    duration: "60",
    tagline: "Movement, breath and mindfulness in gentle balance.",
    intro:
      "Gentle postures, breath awareness and meditation to restore harmony, for first-timers and seasoned yogis alike.",
    notes: ["Every Tuesday, 4 PM"],
    benefits: ["Stress relief", "Mind clarity", "Energy balance", "Deep relaxation", "Better posture", "Flexibility", "Emotional stability", "Inner peace"],
    closing: "Join our Hatha Yoga class every Tuesday at 4 PM.",
    cta: "Book your spot",
    image: "/images/hatha-yoga.webp",
    detail: "/images/hatha-yoga-2.webp",
  },
  {
    slug: "mat-pilates",
    name: "Mat Pilates",
    category: "body-movement",
    duration: "60",
    tagline: "Strengthen your core, improve posture, build body awareness.",
    intro:
      "Precise, controlled movement that restores alignment and flexibility, guided for every level.",
    notes: ["Every Thursday, 4 PM"],
    benefits: ["Core strength", "Flexibility", "Injury prevention", "Body awareness", "Balance", "Muscle endurance", "Stress relief", "Better posture"],
    closing: "Feel the transformation in your body and mind, every Thursday at 4 PM.",
    cta: "Book a spot",
    image: "/images/mat-pilates.webp",
    detail: "/images/mat-pilates-2.webp",
  },
  {
    slug: "rhasa-movement",
    name: "Rhasa Movement",
    category: "body-movement",
    duration: "60",
    tagline: "A mystical dance of surrender and self-remembrance.",
    intro:
      "Guided by Ezca, dance becomes prayer and movement becomes medicine. No choreography, no performance, just feeling, surrendering and coming home to yourself.",
    benefits: ["Emotional release", "Inner awakening", "Embodied presence", "Nervous soothing", "Soul expression", "Energy flow", "Intuitive movement", "Deep surrender"],
    closing: "Let your body speak. Step into the dance of remembrance.",
    cta: "Join the movement",
    image: "/images/rhasa-movement.webp",
  },
  {
    slug: "zhan-zhuang-qigong",
    name: "Zhan Zhuang Qigong",
    category: "body-movement",
    duration: "120",
    tagline: "Stillness becomes your teacher.",
    intro:
      "A standing meditation to soften, root and awaken the quiet intelligence within, strengthening your life force without strain.",
    options: [
      { title: "Private journey", detail: "1–2 people", text: "4 sessions of 2 hours, scheduled around you." },
      { title: "Small group series", detail: "3–4 people", text: "6 sessions over 3 weeks, practising together." },
    ],
    benefits: ["Deep grounding", "Calm focus", "Energy cultivation", "Body awareness", "Posture alignment", "Stress reduction", "Joint strength", "Inner stability"],
    closing: "Feel the stillness that awakens your strength.",
    cta: "Begin my practice",
    image: "/images/qigong.webp",
    detail: "/images/homebase.webp",
  },

  // Serenity
  {
    slug: "soul-reading",
    name: "Soul Reading",
    category: "serenity",
    duration: "60",
    tagline: "Your soul’s vibration, read through ancient Balinese wisdom.",
    intro:
      "Intuitive soul reading meets Balinese Wariga astrology to illuminate your life path, emotional patterns and purpose.",
    benefitsTitle: "What you may receive",
    benefits: ["Insight on career, love and purpose", "Your natural strengths and challenges", "Elements of your Balinese birth cycle", "Ancestral wisdom for timing"],
    closing: "A sacred space to reconnect with your inner truth.",
    cta: "Book Soul Reading",
    image: "/images/soul-reading.webp",
    detail: "/images/soul-reading-2.webp",
  },
  {
    slug: "tarot-reading",
    name: "Tarot Reading",
    category: "serenity",
    duration: "60",
    tagline: "Clarity, guidance and soul discovery.",
    intro:
      "A reflective mirror for love, career, healing or a big transition. Intuitive, heart-centred and practical.",
    notes: ["Online or in person, by appointment"],
    benefitsTitle: "What tarot can support",
    benefits: ["Clear direction", "Emotional insight", "Soul alignment", "Decision support", "Inner healing", "Life perspective", "Energetic awareness", "Personal growth"],
    closing: "Ready to hear what your soul is trying to tell you?",
    cta: "Book my reading",
    image: "/images/tarot.webp",
    detail: "/images/tarot-2.webp",
  },
  {
    slug: "sound-journey",
    name: "Sound Journey",
    category: "serenity",
    duration: "60",
    tagline: "Healing vibrations to release and renew.",
    intro:
      "Sacred instruments guide you into deep relaxation and energetic alignment. Guests often call it better than a massage.",
    notes: ["Individuals or small groups", "Full Moon sessions"],
    benefits: ["Stress reduction", "Mental clarity", "Emotional balance", "Deep relaxation", "Energy alignment", "Inner harmony", "Improved focus", "Spiritual renewal"],
    closing: "Experience deep relaxation, balance and renewal today.",
    cta: "Book a session",
    image: "/images/sound-journey.webp",
  },
  {
    slug: "guasha-treatment",
    name: "Guasha Treatment",
    category: "serenity",
    duration: "60",
    tagline: "Revitalise with the traditional art of Guasha.",
    intro:
      "Slow, intentional strokes with smooth stone tools ease tension, lift circulation and bring out a natural glow.",
    notes: ["In person, by appointment"],
    benefits: ["Less facial puffiness", "Natural contour", "Glowing, healthy skin", "Relaxed face, neck and shoulders", "Detox and energetic balance"],
    closing: "Give your skin and your nervous system a slow, nourishing hour.",
    cta: "Book Guasha session",
    image: "/images/guasha.webp",
  },
  {
    slug: "water-purification",
    name: "Water Purification",
    category: "serenity",
    duration: "180",
    tagline: "Sacred cleansing in an ancient Balinese ritual.",
    intro:
      "Prayer, offerings and holy water over crown, heart and body wash away stagnant energy and old burdens: a profound emotional reset.",
    benefits: ["Energetic cleansing", "Emotional release", "Spiritual renewal", "Mindful presence", "Heart opening", "Stress relief", "Inner balance", "Fresh clarity"],
    closing: "Step into the sacred waters and let your spirit be renewed.",
    cta: "Book my purification",
    image: "/images/water-purification.webp",
    detail: "/images/water-purification-2.webp",
  },
  {
    slug: "om-chanting",
    name: "Om Chanting Circle",
    category: "serenity",
    duration: "60",
    tagline: "Collective healing on the eve of the Full Moon.",
    intro:
      "Voices blend into one resonant OM, the primordial sound of creation, cleansing the mind and opening the heart.",
    notes: ["Full Moon eve", "Group circle"],
    benefitsTitle: "Why you should join",
    benefits: ["Emotional softening", "Energetic cleansing", "Stress relief", "Deep grounding", "Mental calm", "Heart opening", "Spiritual alignment", "Collective resonance"],
    closing: "Join us under the rising Full Moon and let your whole being resonate.",
    cta: "Join the circle",
    image: "/images/om-chanting.webp",
  },
  {
    slug: "taste-of-soul-theraphy",
    name: "Inner Child Expression",
    category: "serenity",
    duration: "120",
    tagline: "Reconnect with the joy of your inner child.",
    intro:
      "Creative expression and art help heal old wounds, release blockages and rediscover playfulness, in a safe and supportive space.",
    benefits: ["Emotional release", "Inner peace", "Self discovery", "Stress relief", "Healing expression", "Joy awakening", "Creative flow", "Authentic connection"],
    closing: "Give yourself the gift of healing, creativity and inner joy.",
    cta: "Book your soul journey",
    image: "/images/inner-child.webp",
    detail: "/images/story.webp",
  },
  {
    slug: "intuitive-nature-mandala",
    name: "Intuitive Nature Mandala",
    category: "serenity",
    duration: "120",
    tagline: "Mindful creation, inner stillness, nature connection.",
    intro:
      "Gather flowers, leaves and seeds, then arrange them intuitively into a mandala that mirrors your inner landscape.",
    notes: ["Groups of 5 or more"],
    benefits: ["Creative flow", "Mindful presence", "Emotional release", "Nature connection", "Inner clarity", "Stress reduction", "Energetic grounding", "Soul expression"],
    closing: "Create a mandala that reflects your inner truth.",
    cta: "Create with nature",
    image: "/images/nature-mandala.webp",
    detail: "/images/nature-mandala-2.webp",
  },
  {
    slug: "cacao-resonance-mandala",
    name: "Cacao Resonance Mandala",
    category: "serenity",
    duration: "120",
    tagline: "Your New Moon ritual for renewal.",
    intro:
      "A heart-opening cacao ceremony, mindful mandala creation and soothing sound healing under the gentle energy of the New Moon.",
    notes: ["New Moon", "With Soundsanctuarybali and Soulhub.id"],
    benefitsTitle: "Why you should join",
    benefits: ["Heart opening", "Intention clarity", "Deep grounding", "Creative expression", "Emotional release", "Inner resonance", "Soul alignment", "New Moon renewal"],
    closing: "Step into your New Moon sanctuary. Your heart is ready.",
    cta: "Book my sacred seat",
    image: "/images/cacao.webp",
    detail: "/images/nature-mandala.webp",
  },
  {
    slug: "breathwork-reiki-journey",
    name: "Breathwork & Reiki Journey",
    category: "serenity",
    duration: "90",
    tagline: "Somatic release meets energetic healing.",
    intro:
      "Conscious connected breathwork softens what the body holds. Reiki then refills you with calm, grounding energy. Guided by Indri, at your own pace.",
    benefits: ["Emotional release", "Energy alignment", "Somatic awareness", "Nervous system calm", "Inner clarity", "Trauma softening", "Deep relaxation", "Heart opening"],
    closing: "Return to your breath, your body and your truth.",
    cta: "Begin my healing",
    image: "/images/reiki.webp",
    detail: "/images/sanctuary-7614.webp",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicesIn = (category: CategoryId) => services.filter((s) => s.category === category);
