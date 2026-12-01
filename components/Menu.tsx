"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MENU, img, wa } from "../lib/data";
import { Photo, Split } from "./ui";

const CATS = ["All", "Hot Coffee", "Cold Drinks", "Tea", "Bakery"];

export default function Menu() {
  const [cat, setCat] = useState("All");
  const items = MENU.filter((m) => cat === "All" || m.cat === cat);
  return (
    <section id="menu" className="bg-card px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <p className="label mb-4 text-primary">Our Menu</p>
        <h2 className="h2 max-w-4xl"><Split text="Made fresh. Served with love." /></h2>
        <p className="mt-6 max-w-xl text-[17px]">Explore our selection of specialty coffee, refreshing drinks, and freshly prepared treats.</p>
        <div className="mt-10 flex gap-2.5 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {CATS.map((c) => (
            <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}
              className={`label min-h-11 shrink-0 whitespace-nowrap rounded-full border border-foreground px-5 py-2.5 transition-colors ${cat === c ? "bg-foreground text-background" : "hover:bg-foreground/10"}`}>{c}</button>
          ))}
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((m, i) => (
              <motion.li layout key={m.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ scale: 1.02 }} transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex h-full flex-col rounded-2xl border border-border/20 bg-background p-2.5 sm:rounded-3xl sm:p-4">
                <Photo src={img(m.img)} alt={`${m.name}: ${m.desc}`} className="aspect-[4/3] rounded-xl sm:rounded-2xl" sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 48vw" />
                <div className="flex flex-1 items-start justify-between gap-1.5 px-1 pt-3 sm:gap-4 sm:px-2 sm:pt-5">
                  <div>
                    <p className="label text-[8px] leading-tight text-secondary sm:text-[12px]">{m.cat}</p>
                    <h3 className="mt-1 text-[15px] leading-tight font-bold sm:text-xl">{m.name}</h3>
                    <p className="mt-1 hidden text-[15px] sm:block">{m.desc}</p>
                  </div>
                  <p className="shrink-0 text-[13px] font-bold sm:text-xl">${m.price.toFixed(2)}</p>
                </div>
                <a href={wa(`Hi Café Culture! I’d like to ask about the ${m.name}.`)} target="_blank" rel="noopener noreferrer"
                  className="label mt-3 inline-block min-h-11 px-1 py-2 text-[9px] leading-tight text-primary underline-offset-4 hover:underline sm:mt-4 sm:px-2 sm:text-[12px]">Ask on WhatsApp</a>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
