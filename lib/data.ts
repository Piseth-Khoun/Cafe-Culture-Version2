// Placeholder business details: replace with the real ones.
export const CAFE = {
  email: "hello@cafeculture.example",
  phone: "+855 12 345 678",
  whatsapp: "85512345678",
  address: "Street 240, Phnom Penh, Cambodia",
  instagram: "https://instagram.com/cafeculture",
  facebook: "https://facebook.com/cafeculture",
};
export const HOURS = [["Monday – Friday", "7:00 AM – 8:00 PM"], ["Saturday – Sunday", "8:00 AM – 9:00 PM"]];
export const wa = (t: string) => `https://wa.me/${CAFE.whatsapp}?text=${encodeURIComponent(t)}`;
export const mapsDir = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CAFE.address)}`;
export const mail = `mailto:${CAFE.email}`;

/* Photos live in /public/images/<name>.jpg. Needed (19):
   hero interior cup brew visit latte-art machine seating croissants beans barista friends counter
   signature-latte iced-americano caramel-macchiato matcha-latte cold-brew choc-croissant
   Until a file exists, a warm gradient placeholder is shown. */
export const img = (n: string) => `/images/${n}.jpg`;

export const MENU = [
  { name: "Signature Latte", desc: "Espresso, steamed milk, silky foam.", price: 3.5, cat: "Hot Coffee", img: "signature-latte" },
  { name: "Iced Americano", desc: "Double espresso, cold water, ice.", price: 3, cat: "Cold Drinks", img: "iced-americano" },
  { name: "Caramel Macchiato", desc: "Espresso, milk, caramel drizzle.", price: 4, cat: "Hot Coffee", img: "caramel-macchiato" },
  { name: "Matcha Latte", desc: "Premium matcha, fresh milk.", price: 4.5, cat: "Tea", img: "matcha-latte" },
  { name: "Cold Brew", desc: "Slow-steeped coffee, smooth finish.", price: 3.75, cat: "Cold Drinks", img: "cold-brew" },
  { name: "Chocolate Croissant", desc: "Buttery pastry with rich chocolate.", price: 3.25, cat: "Bakery", img: "choc-croissant" },
];

export const REVIEWS = [
  { name: "Alex M.", text: "Beautiful atmosphere, amazing coffee, and friendly staff. Definitely one of my favorite places." },
  { name: "Sarah L.", text: "The latte is incredible, and the interior is so cozy. Perfect place to work or catch up with friends." },
  { name: "Daniel K.", text: "Great coffee, delicious pastries, and a lovely experience every time." },
];
