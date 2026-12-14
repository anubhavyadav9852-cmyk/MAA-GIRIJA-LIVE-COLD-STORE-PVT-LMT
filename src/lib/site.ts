/**
 * All business content lives here. Edit this file to make the site yours.
 * Set `isDraft` to false once every placeholder has been replaced with real data.
 */
export const site = {
  isDraft: true,
  name: "Maa Girija Live Cold Store Pvt. Ltd.",
  shortName: "Maa Girija Cold Store",
  product: "Kuhuri Daa",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Premium Kuhuri Daa supplier. High-quality Kuhuri Daa with trusted service, competitive pricing and reliable supply.",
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
  `Hello! I'm interested in your ${site.product} products. Please provide more information and pricing.`,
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
    "We started with a simple idea: buyers of Kuhuri Daa should get the same quality on the hundredth order as on the first. Today we supply households, retailers and bulk buyers with clear prices and delivery dates we keep.",
  cards: [
    { icon: "target", title: "Our mission", text: "Supply dependable Kuhuri Daa at a fair price, and make ordering it easy." },
    { icon: "eye", title: "Our vision", text: "To be the first name buyers think of when they need Kuhuri Daa." },
    { icon: "clock", title: "Our experience", text: "A team that knows sourcing, storage and transport, and plans ahead for busy seasons." },
    { icon: "shield", title: "Quality commitment", text: "Every lot is checked before dispatch. If something is not right, we put it right." },
  ],
} as const;

export const products = [
  {
    id: "classic",
    name: "Classic Kuhuri Daa",
    image: "/images/product-1.svg",
    text: "Our everyday grade for regular orders.",
    features: ["Consistent quality", "Flexible quantities", "Steady availability"],
  },
  {
    id: "select",
    name: "Select Kuhuri Daa",
    image: "/images/product-2.svg",
    text: "Hand-picked lots for buyers who want the best.",
    features: ["Extra quality checks", "Careful packing", "Priority dispatch"],
  },
  {
    id: "bulk",
    name: "Bulk Supply",
    image: "/images/product-3.svg",
    text: "Scheduled deliveries for retailers and large buyers.",
    features: ["Volume pricing", "Delivery schedule", "Dedicated contact"],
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
  { label: "Product varieties", value: 3, suffix: "" },
] as const;

export const gallery = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
  src: `/images/gallery-${n}.svg`,
  alt: `Gallery placeholder ${n}: replace with a photo of your ${site.product}`,
  width: 800,
  height: [1000, 600, 800, 1100, 700, 900, 640][n - 1],
}));

/** Sample layout only. Replace with real reviews, published with the customer's permission. */
export const testimonials = [
  { name: "Customer name", role: "Retailer, Kathmandu", rating: 5, review: "A real customer's words about quality and consistency go here.", image: "/images/avatar.svg" },
  { name: "Customer name", role: "Bulk buyer, Pokhara", rating: 5, review: "A real customer's words about delivery and communication go here.", image: "/images/avatar.svg" },
  { name: "Customer name", role: "Household customer", rating: 4, review: "A real customer's words about price and service go here.", image: "/images/avatar.svg" },
] as const;
