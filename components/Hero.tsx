"use client";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { Badge, Bean, Btn, Photo, Split } from "./ui";
import { CAFE, img, mapsDir } from "../lib/data";

const float = (d: number) => ({ animate: { y: [0, -12, 0], rotate: [0, 12, 0] }, transition: { repeat: Infinity, duration: d, ease: "easeInOut" as const } });

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-5 pb-16 pt-[140px] lg:px-8 lg:pt-[160px]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative z-10">
          <h1 className="h1 ink">
            <span className="block"><Split text="Good Coffee." /></span>
            <span className="block text-primary"><Split text="Better" delay={0.3} /></span>
            <span className="block"><Split text="Moments." delay={0.5} /></span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.7 }} className="mt-8 max-w-lg text-[17px]">
            More than just coffee. A place to slow down, connect, and enjoy the little things. Discover thoughtfully crafted coffee, fresh pastries, and a welcoming atmosphere.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.7 }} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Btn href="#menu">Explore Our Menu</Btn>
            <Btn href={mapsDir} variant="ghost">Visit Our Café</Btn>
          </motion.div>
          <p className="label mt-12 flex items-center gap-2 text-secondary"><MapPin className="size-4" />{CAFE.address}</p>
        </div>
        <motion.div initial={{ scale: 1.1, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.1, ease: "easeOut" }} className="relative">
          <Photo src={img("hero")} priority alt="Espresso pouring into a ceramic cup" className="aspect-[4/5] rounded-t-[999px] rounded-b-3xl" sizes="(min-width:1024px) 40vw, 90vw" />
          <Badge className="absolute -left-2 bottom-10 size-28 bg-accent text-foreground lg:-left-10 lg:size-36" />
          <motion.div {...float(6)} className="absolute -right-3 top-16 hidden text-secondary md:block"><Bean className="size-10 rotate-12" /></motion.div>
          <motion.div {...float(8)} className="absolute -left-8 top-1/3 hidden text-primary md:block"><Bean className="size-7 -rotate-12" /></motion.div>
        </motion.div>
      </div>
    </section>
  );
}
