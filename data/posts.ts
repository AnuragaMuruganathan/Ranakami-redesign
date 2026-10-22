export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ul"; items: { lead?: string; text: string }[] };

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "why-ubud-is-the-ultimate-destination-for-wellness-tourism",
    title: "Why Ubud is the Ultimate Destination for Wellness Tourism",
    date: "2025-10-22",
    excerpt: "Jungle, ritual and a like-minded community: why this town is made for transformation.",
    image: "/images/journal-ubud.webp",
    body: [
      { type: "p", text: "As the global demand for wellness tourism grows, Ubud stands out as a premier destination for those seeking transformative experiences. Here’s why this charming town in Bali is the ideal place to embark on your wellness journey, and how Ranakami Wellness Center can elevate your experience." },
      { type: "h", text: "A haven of natural beauty" },
      { type: "p", text: "Surrounded by lush jungles, terraced rice fields, and tranquil rivers, Ubud’s natural beauty provides the perfect backdrop for relaxation and rejuvenation. The serene environment is ideal for practices like yoga, meditation, and energy healing, helping you reconnect with nature and yourself." },
      { type: "h", text: "Rich cultural heritage" },
      { type: "p", text: "Ubud’s wellness offerings are deeply intertwined with Balinese culture. From traditional healing practices to spiritual ceremonies, the town offers a unique blend of cultural immersion and personal growth. At Ranakami, we incorporate these traditions into our services, giving you an authentic and enriching experience." },
      { type: "h", text: "Diverse wellness activities" },
      { type: "p", text: "Whether you’re interested in detox retreats, spa treatments, or holistic therapies, Ubud has it all. At Ranakami Wellness Center, we offer a curated selection of activities that cater to your individual needs, ensuring a personalized and impactful journey." },
      { type: "h", text: "Community and connection" },
      { type: "p", text: "Ubud attracts a vibrant community of like-minded individuals who value health, spirituality, and personal development. By visiting Ranakami, you’ll have the opportunity to connect with others on a similar path, fostering a sense of belonging and inspiration." },
      { type: "h", text: "Plan your wellness getaway" },
      { type: "p", text: "Ubud’s charm, combined with the exceptional services at Ranakami Wellness Center, makes it the ultimate destination for wellness tourism. Whether you’re seeking relaxation, healing, or self-discovery, we’re here to guide you every step of the way. Book your wellness experience today and let Ubud work its magic on you." },
    ],
  },
  {
    slug: "discover-the-essence-of-wellness-in-ubud",
    title: "Discover the Essence of Wellness in Ubud",
    date: "2025-10-22",
    excerpt: "Yoga, holistic healing and tailored packages in the cultural heart of Bali.",
    image: "/images/sanctuary-7628.webp",
    body: [
      { type: "p", text: "Nestled in the heart of Bali, Ubud is a sanctuary for those seeking a harmonious blend of relaxation, rejuvenation, and self-discovery. Known as the cultural and spiritual hub of the island, Ubud offers a wealth of wellness experiences that cater to both body and soul. At Ranakami Wellness Center, we invite you to explore the transformative power of wellness amidst the serene beauty of this enchanting town." },
      { type: "h", text: "Yoga and meditation: the path to inner peace" },
      { type: "p", text: "Ubud is renowned for its yoga and meditation retreats, drawing practitioners from around the globe. Whether you’re a seasoned yogi or a beginner, Ranakami offers classes that suit all levels. Imagine starting your day with a sunrise yoga session overlooking lush rice fields, followed by a guided meditation to center your mind and spirit. Our experienced instructors ensure a personalized approach, helping you unlock your inner potential." },
      { type: "h", text: "Holistic healing practices" },
      { type: "p", text: "Ubud’s wellness scene is deeply rooted in traditional Balinese healing practices. At Ranakami, we honor these traditions by offering sessions with skilled practitioners who combine ancient wisdom with modern techniques. From energy healing and Access Bars to pranic healing, our holistic therapies aim to restore balance and vitality." },
      { type: "h", text: "Tailored wellness packages" },
      { type: "p", text: "For those looking for a comprehensive wellness journey, our tailor-made packages are the perfect solution. Combine yoga, qigong, meditation, healing sessions, and even tarot readings to create a program that aligns with your unique needs and goals. Our team is dedicated to curating an experience that leaves you feeling refreshed and inspired." },
      { type: "h", text: "Experience wellness beyond the ordinary" },
      { type: "p", text: "Ranakami Wellness Center is more than just a place; it’s a gateway to a healthier, happier you. Join us in Ubud and discover how wellness can transform your life. Book your session today and take the first step toward a more balanced and fulfilling existence." },
    ],
  },
  {
    slug: "embracing-silence-and-renewal-in-bali",
    title: "Embracing Silence and Renewal in Bali",
    date: "2025-03-21",
    excerpt: "Nyepi, the Balinese Day of Silence, and what a day of stillness can teach us.",
    image: "/images/journal-temple.webp",
    body: [
      { type: "p", text: "On March 29, 2025, Bali will come to a complete standstill for Nyepi, the Balinese Day of Silence. Unlike any other New Year celebration in the world, Nyepi is a sacred day dedicated to self-reflection, inner peace, and harmony with nature. Rooted in ancient wisdom and spiritual philosophy, this unique tradition offers a profound opportunity for renewal and balance." },
      { type: "h", text: "The philosophy behind Nyepi" },
      { type: "p", text: "Nyepi is deeply connected to the Balinese Hindu concept of Tri Hita Karana, which emphasizes the balance between humans, nature, and the divine. It is a time for purification, both individually and collectively, allowing space for spiritual reconnection and mindfulness. The day is observed with complete stillness to cleanse the island of negative energies and reset the cosmic order." },
      { type: "p", text: "Leading up to Nyepi, Bali experiences vibrant and deeply symbolic rituals:" },
      {
        type: "ul",
        items: [
          { lead: "Melasti (Water Purification Ceremony)", text: "Held at sacred beaches and water temples, this ritual cleanses spiritual impurities and prepares the Balinese for the silent day." },
          { lead: "Tawur Kesanga (Ogoh-Ogoh Parade)", text: "On the eve of Nyepi, enormous demon-like effigies called Ogoh-Ogoh are paraded through the streets, symbolizing negative forces that must be expelled before entering the new year." },
        ],
      },
      { type: "h", text: "What happens on Nyepi day?" },
      { type: "p", text: "From sunrise on March 29 to sunrise on March 30, Bali embraces absolute silence. The island comes to a halt, with no flights, no vehicles, and no outdoor activities. Even electricity use is minimized. Here’s what takes place:" },
      {
        type: "ul",
        items: [
          { lead: "No travel", text: "The airport and seaports shut down, and roads are completely empty." },
          { lead: "No work", text: "Businesses, markets, and entertainment venues close for 24 hours." },
          { lead: "No lights or fire", text: "Minimal electricity use ensures darkness at night, enhancing introspection." },
          { lead: "No noise", text: "Even conversations are kept to a whisper, promoting a meditative atmosphere." },
          { lead: "No entertainment", text: "Residents and visitors refrain from any leisure activities, focusing instead on self-reflection and rest." },
        ],
      },
      { type: "p", text: "Despite these restrictions, Nyepi is a deeply rejuvenating experience. Many use the time for meditation, journaling, or simply embracing stillness. The night sky, free from light pollution, reveals a breathtaking view of the stars, making it one of the most magical nights in Bali." },
      { type: "h", text: "Experiencing Nyepi as a visitor" },
      { type: "p", text: "If you find yourself in Bali during Nyepi, embrace the stillness. Hotels offer special silent retreats, wellness activities, and meditation sessions to help guests align with the spirit of the day. It is a rare opportunity to disconnect from the outside world and reconnect with yourself in a truly sacred setting." },
      { type: "h", text: "A call to reflection and renewal" },
      { type: "p", text: "Nyepi is not just a tradition; it is a powerful reminder of the importance of balance, introspection, and respect for nature. As the world moves at an ever-increasing pace, this day of silence invites us to pause, reflect, and find inner peace." },
      { type: "p", text: "Join us in embracing the wisdom of Nyepi and experience a transformational journey of renewal in Bali." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
