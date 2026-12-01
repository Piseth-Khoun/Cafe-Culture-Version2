"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { mapsDir } from "../lib/data";
import { Btn } from "./ui";

const LINKS = [["home", "Home"], ["menu", "Menu"], ["story", "Our Story"], ["gallery", "Gallery"], ["contact", "Contact"]] as const;
const TEXT = "GOOD COFFEE · GOOD PEOPLE · GOOD DAYS · FRESHLY BREWED EVERY DAY · ";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    LINKS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="overflow-hidden bg-primary py-2 text-background">
        <div className="marquee flex w-max whitespace-nowrap font-mono text-xs font-bold">
          {[0, 1].map((k) => <span key={k} aria-hidden={k === 1}>{TEXT.repeat(4)}</span>)}
        </div>
      </div>
      <nav aria-label="Main" className={`sticky top-0 z-50 -mb-[85px] h-[85px] transition-colors duration-300 ${scrolled && !open ? "bg-background/95 shadow-sm backdrop-blur" : ""}`}>
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-5 lg:px-8">
          <a href="#home" onClick={() => setOpen(false)} className={`relative z-10 flex items-center gap-2 font-display text-[15px] font-extrabold tracking-wide sm:gap-2.5 sm:text-xl ${open ? "text-background" : ""}`}>
            <img
              src="/images/hot-cappuccino-logo.jpg"
              alt=""
              width={56}
              height={56}
              className="size-11 rounded-full object-cover sm:size-14"
            />
            <span>CAFÉ CULTURE</span>
          </a>
          <ul className="hidden gap-9 lg:flex">
            {LINKS.map(([id, t]) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? "true" : undefined}
                  className="label relative py-2 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-foreground after:transition-all after:duration-300 hover:after:w-full">
                  {t}
                  {active === id && <motion.span layoutId="dot" className="absolute -bottom-2 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-primary" />}
                </a>
              </li>
            ))}
          </ul>
          <Btn href={mapsDir} className="hidden lg:inline-flex">Find Us</Btn>
          <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}
            className={`relative z-10 grid size-11 place-items-center lg:hidden ${open ? "text-background" : ""}`}>
            <span className="relative block h-3 w-7">
              <motion.span animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} className="absolute top-0 h-0.5 w-full bg-current" />
              <motion.span animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} className="absolute bottom-0 h-0.5 w-full bg-current" />
            </span>
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-0 flex flex-col justify-center gap-3 overflow-y-auto bg-foreground px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(96px,env(safe-area-inset-top))] text-background sm:px-8 lg:hidden">
              {LINKS.map(([id, t], i) => (
                <motion.a key={id} href={`#${id}`} onClick={() => setOpen(false)} initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 + i * 0.07 }} className="min-h-12 font-display text-[40px] font-bold leading-tight sm:text-5xl">{t}</motion.a>
              ))}
              <Btn href={mapsDir} variant="light" className="mt-6">Find Us</Btn>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
