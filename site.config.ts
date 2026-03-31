// ╔══════════════════════════════════════════════════════════════════════╗
// ║  FINE DINING / SIT-DOWN RESTAURANT TEMPLATE — SITE CONFIG            ║
// ║  Edit this file to rebrand for a new client.                         ║
// ║  Nothing else needs to change for a basic customization.             ║
// ╚══════════════════════════════════════════════════════════════════════╝

export const SITE = {
  // ── Brand ──────────────────────────────────────────────────────────────
  name:        "Restaurant Name",             // TODO: "DE Thai Kitchen 2"
  cuisine:     "Cuisine Type",               // TODO: "Authentic Thai Cuisine"
  location:    "City, State",               // TODO: "Las Vegas"
  address:     "123 Main St, City, ST 00000",// TODO
  year:        "2024",

  // ── Contact ────────────────────────────────────────────────────────────
  phone:       "(000) 000-0000",
  phoneHref:   "tel:+10000000000",
  email:       "info@yourrestaurant.com",

  // ── External links ─────────────────────────────────────────────────────
  yelpUrl:     "https://yelp.com/biz/your-restaurant",  // TODO
  googleUrl:   "https://maps.google.com/?q=your+restaurant", // TODO

  // ── Hero ───────────────────────────────────────────────────────────────
  hero: {
    headline:    "Restaurant Name",           // TODO: large display heading
    subheadline: "Cuisine Type · Location",  // TODO: "Authentic Thai Cuisine · Las Vegas"
    description: "One evocative sentence about the restaurant experience.",
    cta1:        "View Menu",
    cta2:        "Get Directions",
  },

  // ── Info bar (hours + quick facts) ─────────────────────────────────────
  hours: [
    { day: "Mon – Thu", time: "11am – 9pm" },
    { day: "Fri – Sat",  time: "11am – 10pm" },
    { day: "Sunday",     time: "12pm – 8pm" },
  ],

  // ── Featured dishes (shown on home page) ──────────────────────────────
  // image paths are relative to /public/images/gallery/
  featuredDishes: [
    { name: "Signature Dish 1", description: "Short evocative description", price: "$00.00", image: "/images/gallery/dish1.jpg" },
    { name: "Signature Dish 2", description: "Short evocative description", price: "$00.00", image: "/images/gallery/dish2.jpg" },
    { name: "Signature Dish 3", description: "Short evocative description", price: "$00.00", image: "/images/gallery/dish3.jpg" },
    { name: "Signature Dish 4", description: "Short evocative description", price: "$00.00", image: "/images/gallery/dish4.jpg" },
  ],

  // ── Reviews ────────────────────────────────────────────────────────────
  reviews: [
    {
      id:     1,
      name:   "Customer A.",
      rating: 5,
      date:   "Recent",
      text:   "Glowing review from a real customer. The more specific and authentic the better — mention dishes by name.",
      source: "Yelp",
    },
    {
      id:     2,
      name:   "Customer B.",
      rating: 5,
      date:   "Recent",
      text:   "Second glowing review. Mention the vibe, service, and a specific dish or experience.",
      source: "Yelp",
    },
    {
      id:     3,
      name:   "Customer C.",
      rating: 5,
      date:   "Recent",
      text:   "Third review. Ideally from someone who traveled or compared to other restaurants.",
      source: "Google",
    },
  ],

  // ── Story / About section ──────────────────────────────────────────────
  story: {
    heading:    "Our Story",
    paragraphs: [
      "First paragraph — origin, inspiration, what makes the cuisine or chef special.",
      "Second paragraph — commitment to ingredients, technique, or community.",
    ],
  },
};
