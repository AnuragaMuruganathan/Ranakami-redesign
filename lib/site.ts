export const site = {
  name: "Ranakami Wellness",
  url: "https://ranakami.com",
  tagline: "Feeling seen, feeling heard, feeling like home.",
  description:
    "A gentle sanctuary of energy healing, mindful movement and soulful rituals in Penestanan, Ubud, Bali.",
  address: "Jl. Raya Penestanan Kelod no 16, Sayan, Ubud, Gianyar, Bali",
  addressShort: "Penestanan Kelod 16, Ubud",
  phone: "+62 852 5386 1441",
  phoneHref: "tel:+6285253861441",
  email: "hi@ranakami.com",
  whatsapp: "https://wa.me/6285253861441",
  community: "https://chat.whatsapp.com/JExE9t1AmDxKA7lQ4DHrxX",
  instagram: "https://www.instagram.com/ranakamiwellness",
  instagramHandle: "@ranakamiwellness",
  reviewUrl:
    "https://admin.trustindex.io/api/googleWriteReview?place-id=ChIJZaFhUa_WckkRGFzmUUS4Oa4",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ranakami+Wellness+Penestanan+Ubud",
  mapsEmbed:
    "https://www.google.com/maps?q=Jl.+Raya+Penestanan+Kelod+no+16,+Sayan,+Ubud,+Gianyar,+Bali&output=embed",
  hours: ["By appointment only", "Every soul welcome", "Sundays, we recharge"],
};

export function whatsappLink(message?: string) {
  if (!message) return site.whatsapp;
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
