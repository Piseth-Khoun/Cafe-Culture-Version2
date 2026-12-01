import { Btn, Photo, Reveal, Split, Star } from "./ui";
import { img } from "../lib/data";

const STATS = [["100%", "Passion"], ["Daily", "Freshly brewed"], ["Quality", "Ingredients"]];

export default function Story() {
  return (
    <section id="story" className="mx-auto max-w-[1440px] px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid items-center gap-14 md:grid-cols-2 lg:gap-24">
        <Reveal className="relative pb-20 md:pb-24">
          <Photo src={img("interior")} alt="Sunlit café interior with wooden tables" className="aspect-[4/5] w-[85%] rounded-[3rem_3rem_3rem_0.5rem]" />
          <Photo src={img("cup")} alt="Coffee cup on a wooden table" className="absolute bottom-0 right-0 aspect-square w-[48%] rounded-full border-8 border-background" sizes="25vw" />
          <Star className="absolute right-6 top-4 size-10 text-accent" />
        </Reveal>
        <div>
          <p className="label mb-4 text-primary">Our Story</p>
          <h2 className="h2 mb-6"><Split text="A little coffee. A lot of love." /></h2>
          <Reveal delay={0.1}>
            <p className="max-w-xl text-[17px]">We believe coffee is more than a daily routine. It’s a moment to pause, a reason to connect, and an experience worth enjoying. At Café Culture, every cup is prepared with care, quality ingredients, and passion.</p>
            <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-border/25 pt-6">
              {STATS.map(([v, l]) => (
                <div key={l}><dt className="font-display text-xl font-bold text-primary sm:text-3xl">{v}</dt><dd className="label mt-1 text-[11px]">{l}</dd></div>
              ))}
            </dl>
            <Btn href="#craft" className="mt-10 w-full sm:w-auto">Discover Our Story</Btn>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
