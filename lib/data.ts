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

/* Map photo names to real assets until the corresponding product and gallery
   photographs are added to /public/images. */
const PHOTO_FALLBACKS: Record<string, string> = {
  hero: "cafe-culture-background.png",
  interior: "cafe-interior.jpg",
  cup: "latte-pour.jpg",
  brew: "barista-latte-art.jpg",
  visit: "cafe-counter.jpg",
  "latte-art": "latte-pour.jpg",
  machine: "espresso-machine.jpg",
  seating: "cafe-interior.jpg",
  croissants: "croissants.jpg",
  beans: "coffee-beans.jpg",
  barista: "barista-latte-art.jpg",
  friends: "coffee-with-friends.jpg",
  counter: "cafe-counter.jpg",
  "signature-latte": "signature-latte.jpg",
  "iced-americano": "iced-americano.jpg",
  "caramel-macchiato": "caramel-macchiato.jpg",
  "matcha-latte": "matcha-latte.jpg",
  "cold-brew": "cold-brew.jpg",
  "choc-croissant": "choc-croissant.jpg",
};

export const img = (n: string) => {
  const file = PHOTO_FALLBACKS[n] ?? `${n}.jpg`;
  return `/images/${file}`;
};

export const MENU = [
  { name: "Creamy Cold Brew", desc: "Slow-steeped coffee, fresh cream, ice.", price: 4.25, cat: "Cold Drinks", img: "cold-brew" },
  { name: "Iced Americano", desc: "Bold espresso poured over ice.", price: 3.25, cat: "Cold Drinks", img: "iced-americano" },
  { name: "Caramel Coffee", desc: "Espresso, milk, caramel, and crushed ice.", price: 4.5, cat: "Cold Drinks", img: "caramel-macchiato" },
  { name: "Iced Matcha Latte", desc: "Ceremonial matcha, fresh milk, ice.", price: 4.75, cat: "Tea", img: "matcha-latte" },
  { name: "Signature Latte", desc: "Double espresso, steamed milk, silky foam.", price: 3.75, cat: "Hot Coffee", img: "signature-latte" },
  { name: "Chocolate Almond Croissant", desc: "Flaky pastry, chocolate, toasted almonds.", price: 4, cat: "Bakery", img: "choc-croissant" },
];

export const REVIEWS = [
  { name: "Alex M.", text: "Beautiful atmosphere, amazing coffee, and friendly staff. Definitely one of my favorite places." },
  { name: "Sarah L.", text: "The latte is incredible, and the interior is so cozy. Perfect place to work or catch up with friends." },
  { name: "Daniel K.", text: "Great coffee, delicious pastries, and a lovely experience every time." },
];
