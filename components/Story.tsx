import { Coffee, Heart, Leaf } from "lucide-react";
import { Btn, Photo, Reveal, Split, Star } from "./ui";

const STATS = [["100%", "Passion"], ["Daily", "Freshly brewed"], ["Quality", "Ingredients"]];

export default function Story() {
  return (
    <section id="story" className="relative isolate overflow-hidden px-5 py-16 sm:py-20 lg:min-h-[720px] lg:px-8 lg:py-0">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 md:grid-cols-[1fr_1fr] lg:min-h-[720px] lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-[510px] lg:ml-3 lg:mt-1">
          <div aria-hidden className="absolute -right-10 -top-12 size-32 rounded-full border border-primary/45" />
          <div aria-hidden className="absolute -left-24 top-64 size-48 rounded-full border border-primary/55" />
          <Star className="absolute -right-2 -top-16 z-10 size-10 text-accent" />
          <Photo
            src="/images/story.jpg"
            alt="Barista pouring steamed milk into a latte"
            className="aspect-[1/1.12] w-[88%] rounded-[3.15rem_3.15rem_3.15rem_0.75rem]"
            priority
          />
          <div className="absolute bottom-[11%] left-0 z-10 grid size-[138px] -translate-x-[23%] place-items-center rounded-full border-[7px] border-background bg-primary text-background shadow-sm">
            <Coffee className="size-14 stroke-[1.35]" />
          </div>
          <div aria-hidden className="absolute -left-16 bottom-[-18px] flex items-end gap-2">
            {[38, 29, 34].map((size, i) => (
              <span
                key={i}
                className="block rounded-full bg-primary shadow-[inset_-3px_-2px_6px_rgba(67,29,10,.25)]"
                style={{ width: size, height: size * 1.35, transform: `rotate(${[-24, 12, -10][i]}deg) translateY(${i === 1 ? 7 : 0}px)` }}
              />
            ))}
          </div>
        </Reveal>
        <div className="relative z-[1] lg:pb-2">
          <div className="mb-6 flex items-center gap-4">
            <p className="label text-primary">Our Story</p>
            <span className="h-px w-24 bg-primary/35" />
          </div>
          <h2 className="h2 mb-7 max-w-[620px] text-[38px] leading-[0.96] tracking-[-0.035em] text-primary sm:text-[clamp(46px,5.4vw,72px)]">
            <span className="block"><Split text="A little coffee." /></span>
            <span className="block"><Split text="A lot of love." /></span>
          </h2>
          <Reveal delay={0.1}>
            <p className="max-w-[560px] text-[15px] leading-[1.75] text-foreground/75 sm:text-[16px]">
              We believe coffee is more than a daily routine. It’s a moment to pause,
              a reason to connect, and an experience worth enjoying. At Café Culture,
              every cup is prepared with care, quality ingredients, and passion.
            </p>
            <dl className="mt-8 grid max-w-[560px] grid-cols-3">
              {STATS.map(([v, l], i) => (
                <div key={l} className={`px-3 text-center first:pl-0 ${i > 0 ? "border-l border-primary/25" : ""}`}>
                  <dt className="mb-2 flex h-8 items-center justify-center text-primary">
                    {i === 0 && <Coffee className="size-8 stroke-[1.5]" />}
                    {i === 1 && <Leaf className="size-8 stroke-[1.5]" />}
                    {i === 2 && <Heart className="size-8 stroke-[1.5]" />}
                  </dt>
                  <dd>
                    <span className="block font-display text-xl font-bold text-primary sm:text-[28px]">{v}</span>
                    <span className="label mt-1 block text-[9px] sm:text-[11px]">{l}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <Btn href="#craft" className="mt-9 px-8">Discover Our Story</Btn>
          </Reveal>
        </div>
      </div>

    </section>
  );
}
