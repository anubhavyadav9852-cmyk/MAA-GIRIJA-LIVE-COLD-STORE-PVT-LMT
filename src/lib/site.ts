/**
 * All business content lives here. Edit this file to make the site yours.
 * Set `isDraft` to false once every placeholder has been replaced with real data.
 */
export const site = {
  isDraft: true,
  name: "Maa Girija Livestock",
  shortName: "Maa Girija Livestock",
  product: "Kukhura Dana",
  supplies: "Kukhura Dana ra Challa",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Maa Girija Livestock, Janakpur. Kukhura dana ra challa supplier with trusted service, competitive pricing and reliable supply.",
  phone: "+977 9817811150",
  whatsapp: "9779817811150",
  /** Leave empty to hide email from the site. */
  email: "" as string,
  address: "Janakpur, Nepal",
  mapQuery: "Janakpur, Nepal",
  hours: "Sunday to Friday, 9:00 to 18:00",
  socials: [
    { label: "Facebook", href: "https://facebook.com/", icon: "facebook" },
    { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
    { label: "YouTube", href: "https://youtube.com/", icon: "youtube" },
  ],
} as const;

export const telLink = `tel:${site.phone.replace(/[^+\d]/g, "")}`;
export const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  `Hello! I'm interested in your ${site.supplies} products. Please provide more information and pricing.`,
)}`;

/** Prefixes files in /public with the folder the site is served from (needed on GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const nav = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Products", id: "products" },
  { label: "Gallery", id: "gallery" },
  { label: "Why Choose Us", id: "why-us" },
  { label: "Contact", id: "contact" },
] as const;

export const about = {
  story:
    "Maa Girija Livestock Janakpur ma kukhura palne kisan ra pasal haru lai dana ra challa supply garchha. Poshak pellet dana dekhi challa samma, tapailai chahine saman ek thau ma.",
  cards: [
    { icon: "target", title: "Our mission", text: "Supply dependable Kukhura Dana at a fair price, and make ordering it easy." },
    { icon: "eye", title: "Our vision", text: "To be the first name buyers think of when they need Kukhura Dana." },
    { icon: "clock", title: "Our experience", text: "A team that knows sourcing, storage and transport, and plans ahead for busy seasons." },
    { icon: "shield", title: "Quality commitment", text: "Every lot is checked before dispatch. If something is not right, we put it right." },
  ],
} as const;

export const products = [
  {
    id: "bps",
    name: "BPS Dana",
    image: "/images/dana-bps.svg",
    text: "BPS dana ko supply.",
    features: ["Bora ma packing", "Thorai wa dherai order", "Delivery ko byabastha"],
  },
  {
    id: "b1",
    name: "Poshak B1 Dana",
    image: "/images/dana-b1.svg",
    text: "Broiler kukhura ko lagi B1 dana.",
    features: ["Bora ma packing", "Thorai wa dherai order", "Delivery ko byabastha"],
  },
  {
    id: "b2",
    name: "Poshak B2 Dana",
    image: "/images/dana-b2.svg",
    text: "Broiler kukhura ko lagi B2 pellet dana, 29 dekhi 42 din samma.",
    features: ["29 dekhi 42 din ko lagi", "50 kg ko bora", "Made in Nepal"],
  },
  {
    id: "l3",
    name: "L3 Dana",
    image: "/images/dana-l3.svg",
    text: "L3 dana ko supply.",
    features: ["Bora ma packing", "Thorai wa dherai order", "Delivery ko byabastha"],
  },
  {
    id: "c2",
    name: "C2 Dana",
    image: "/images/dana-c2.svg",
    text: "C2 dana ko supply.",
    features: ["Bora ma packing", "Thorai wa dherai order", "Delivery ko byabastha"],
  },
  {
    id: "bulk",
    name: "Thok Supply",
    image: "/images/dana-stock.svg",
    text: "Pasal ra farm ko lagi thok ma dana.",
    features: ["Thok mulya", "Delivery ko samaya tay", "Sidha samparka"],
  },
  {
    id: "challa",
    name: "Kukhura ko Challa",
    image: "/images/challa.svg",
    text: "Farm ko lagi kukhura ko challa.",
    features: ["Order anusar supply", "Delivery ko byabastha", "Mulya ko lagi call garnuhos"],
  },
] as const;

export const reasons = [
  { icon: "gem", title: "Premium quality", text: "Lots are inspected before they leave us." },
  { icon: "tag", title: "Affordable price", text: "Clear quotes with no surprise charges." },
  { icon: "truck", title: "Fast delivery", text: "Orders are scheduled and confirmed quickly." },
  { icon: "shield", title: "Trusted supplier", text: "We do what we promise, and say early if we cannot." },
  { icon: "team", title: "Experienced team", text: "People who know the product and answer your questions." },
  { icon: "heart", title: "Customer satisfaction", text: "We follow up after delivery and fix problems." },
] as const;

/** Placeholder figures. Replace with numbers you can prove. */
export const stats = [
  { label: "Happy customers", value: 500, suffix: "+" },
  { label: "Orders completed", value: 1200, suffix: "+" },
  { label: "Years of experience", value: 10, suffix: "" },
  { label: "Product varieties", value: 6, suffix: "" },
] as const;

const galleryItems = [
  ["dana-b2", "B2 dana ko bora", 600],
  ["dana-b1", "B1 dana ko bora", 600],
  ["dana-stock", "Milayera rakhiyeka dana ka bora", 600],
  ["dana-pellet", "Dana ko illustration", 900],
  ["dana-truck", "Dana delivery gadi", 600],
  ["dana-stack", "Godam ma dana ka bora", 900],
] as const;

export const gallery = galleryItems.map(([file, alt, height]) => {
  // "poshak-" files are real photos; the others are drawings until photos replace them.
  const photo = file.startsWith("poshak-");
  return { src: `/images/${file}.${photo ? "jpg" : "svg"}`, alt: photo ? alt : `${alt} (illustration)`, width: photo ? 1200 : 800, height };
});

/** Namuna matra. Replace with real customers' words, published with their permission. */
export const testimonials = [
  { name: "Grahak ko naam", role: "Kukhura farm, Janakpur", rating: 5, review: "Yaha hajurko grahak le dana ko quality bare bhaneko kura aaunechha.", image: "/images/avatar.svg" },
  { name: "Grahak ko naam", role: "Dana pasal, Dhanusha", rating: 5, review: "Yaha delivery ra sewa bare grahak ko sachcha anubhav aaunechha.", image: "/images/avatar.svg" },
  { name: "Grahak ko naam", role: "Kisan, Mahottari", rating: 5, review: "Yaha mulya ra byabahar bare grahak ko aafnai kura aaunechha.", image: "/images/avatar.svg" },
] as const;
