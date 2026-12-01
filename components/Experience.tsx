"use client";
import { motion } from "motion/react";
import { Coffee, Sparkles, Sprout } from "lucide-react";
import { Bean, Photo, Reveal, Split, Star } from "./ui";
import { img } from "../lib/data";

const FEATURES = [
  [Sprout, "Carefully Selected Beans", "Quality beans sourced for exceptional flavor."],
  [Coffee, "Crafted by Baristas", "Every drink prepared with attention and passion."],
  [Sparkles, "Fresh Every Day", "Fresh ingredients and carefully prepared products."],
] as const;

export default function Experience() {
  return (
    <section id="craft" className="relative overflow-hidden bg-foreground text-background">
      <Photo src={img("brew")} alt="Barista pouring espresso into a cup" className="absolute inset-0 opacity-40" sizes="100vw" />
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 40, ease: "linear" }} className="absolute -right-16 top-8 text-accent/30"><Star className="size-56" /></motion.div>
      <motion.div animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }} className="absolute bottom-12 left-[8%] hidden text-primary/60 md:block"><Bean className="size-12 rotate-45" /></motion.div>
      <div className="relative mx-auto max-w-[1440px] px-5 py-28 lg:px-8 lg:py-40">
        <h2 className="h2 max-w-4xl"><Split text="The art of a perfect cup." /></h2>
        <p className="mt-6 max-w-xl text-[17px]">From carefully selected beans to the final pour, every detail matters. Experience the craft behind every cup.</p>
        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {FEATURES.map(([Icon, t, d], i) => (
            <li key={t}>
              <Reveal delay={i * 0.1} className="h-full rounded-3xl border border-background/20 bg-foreground/60 p-8 backdrop-blur-sm">
                <Icon className="size-8 text-accent" aria-hidden />
                <h3 className="mt-5 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-[15px] text-background/80">{d}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
