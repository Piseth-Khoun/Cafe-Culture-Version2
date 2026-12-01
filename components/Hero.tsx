"use client";
import { motion } from "motion/react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { Btn, Split } from "./ui";
import { CAFE } from "../lib/data";

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pb-12 pt-[128px] text-background sm:pb-16 sm:pt-[140px] lg:min-h-[min(820px,100svh)] lg:px-8 lg:pt-[160px]">
      <motion.div initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.5, ease: "easeOut" }} className="absolute inset-0 -z-20">
        <Image src="/images/cafe-culture-background.png" alt="" fill priority sizes="100vw" className="object-cover object-center" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-foreground/55 via-transparent to-foreground/15" />
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="max-w-4xl">
          <p className="label mb-6 text-accent">A place to slow down</p>
          <h1 className="h1">
            <span className="block"><Split text="Good Coffee." /></span>
            <span className="block text-accent"><Split text="Better" delay={0.3} /></span>
            <span className="block"><Split text="Moments." delay={0.5} /></span>
          </h1>
          <p className="mt-8 max-w-lg text-[17px] text-background/90">
            More than just coffee. A place to slow down, connect, and enjoy the little things. Discover thoughtfully crafted coffee, fresh pastries, and a welcoming atmosphere.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Btn href="#menu" variant="light">Explore Our Menu</Btn>
            <Btn href="#contact" variant="ghost" className="border-background/70 text-background hover:bg-background hover:text-foreground">Visit Our Café</Btn>
          </div>
          <p className="label mt-12 flex items-center gap-2 text-background/80"><MapPin className="size-4" />{CAFE.address}</p>
        </motion.div>
      </div>
    </section>
  );
}
