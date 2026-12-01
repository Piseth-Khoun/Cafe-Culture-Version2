"use client";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, Star as StarIcon } from "lucide-react";
import { REVIEWS } from "../lib/data";
import { Split } from "./ui";

export default function Reviews() {
  const ref = useRef<HTMLUListElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <section className="px-5 py-24 lg:px-8 lg:py-32" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-end justify-between gap-6">
          <h2 id="reviews-title" className="h2 max-w-4xl"><Split text="Kind words. Good coffee." /></h2>
          <div className="flex gap-3 lg:hidden">
            {[-1, 1].map((d) => (
              <button key={d} aria-label={d < 0 ? "Previous review" : "Next review"} onClick={() => go(d)}
                className="grid size-12 place-items-center rounded-full border border-foreground transition-colors hover:bg-foreground hover:text-background">
                {d < 0 ? <ArrowLeft className="size-5" /> : <ArrowRight className="size-5" />}
              </button>
            ))}
          </div>
        </div>
        <ul ref={ref} className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none]">
          {REVIEWS.map((r) => (
            <li key={r.name} className="w-[88%] shrink-0 snap-start rounded-3xl border border-border/25 bg-card p-6 sm:p-8 md:w-[46%] lg:w-[calc((100%-3rem)/3)]">
              <span aria-hidden className="block font-display text-8xl leading-[0.8] text-primary">“</span>
              <div className="mt-4 flex gap-1 text-accent" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => <StarIcon key={i} className="size-5 fill-current" />)}
              </div>
              <blockquote className="mt-4 text-lg">{r.text}</blockquote>
              <p className="label mt-6 text-secondary">— {r.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
