import { Instagram } from "lucide-react";
import { Btn, Photo, Reveal, Split } from "./ui";
import { CAFE, img } from "../lib/data";

const SHOTS = [
  ["latte-art", "The pour makes the moment", "aspect-[3/4]"],
  ["barista", "Made by hand", "aspect-square"],
  ["seating", "A seat to slow down", "aspect-[4/5]"],
  ["croissants", "Fresh from the oven", "aspect-[4/3]"],
  ["beans", "Rich, roasted aroma", "aspect-[4/5]"],
  ["machine", "Craft behind the cup", "aspect-[3/4]"],
  ["friends", "Coffee brings us together", "aspect-square"],
  ["counter", "A warm welcome awaits", "aspect-[4/3]"],
];

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-[1440px] px-5 py-24 lg:px-8 lg:py-32">
      <p className="label mb-4 text-primary">Coffee Moments</p>
      <h2 className="h2 mb-12 max-w-4xl"><Split text="Life looks better with coffee." /></h2>
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
        {SHOTS.map(([n, cap, ar], i) => (
          <Reveal key={n} delay={(i % 4) * 0.08} className="mb-4 break-inside-avoid">
            <figure className="group relative">
              <Photo src={img(n)} alt={cap} sizes="(min-width:1024px) 25vw, 50vw"
                className={`${ar} ${i % 2 ? "rounded-[2rem_0.5rem_2rem_0.5rem]" : "rounded-[0.5rem_2rem_0.5rem_2rem]"}`} />
              <figcaption className="label absolute bottom-3 left-3 translate-y-2 rounded-full bg-background/90 px-3 py-1.5 text-[11px] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">{cap}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-border/25 pt-8 md:flex-row md:items-center">
        <p className="font-display text-3xl font-bold md:text-4xl">Follow our daily brews</p>
        <Btn href={CAFE.instagram}><Instagram className="size-4" />Follow on Instagram</Btn>
      </div>
    </section>
  );
}
