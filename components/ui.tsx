"use client";
import { Fragment, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "motion/react";

export const Root = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

/** Staggered word or character reveal with a small hover displacement. */
export function Split({ text, by = "word", delay = 0 }: { text: string; by?: "word" | "char"; delay?: number }) {
  let n = 0;
  const piece = (s: string, k: number) => (
    <motion.span key={k} aria-hidden className="inline-block" initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: delay + n++ * (by === "char" ? 0.03 : 0.1) } }}
      viewport={{ once: true }} whileHover={{ y: -6, rotate: -2 }}>{s}</motion.span>
  );
  return (
    <span aria-label={text}>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="inline-block whitespace-nowrap">{by === "char" ? Array.from(w).map(piece) : piece(w, 0)}</span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

/** Warm-graded photo with hover zoom. Shows a gradient until the file exists. */
export function Photo({ src, alt, className = "", priority = false, sizes = "(min-width:1024px) 40vw, 90vw" }:
  { src: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  const [ok, setOk] = useState(true);
  const pos = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";
  return (
    <div role="img" aria-label={alt} className={`group ${pos} overflow-hidden bg-gradient-to-br from-accent/50 to-primary/60 ${className}`}>
      {ok && (
        <Image src={src} alt="" fill priority={priority} sizes={sizes} onError={() => setOk(false)}
          className="object-cover saturate-[1.1] sepia-[.12] transition duration-500 group-hover:scale-105 group-hover:brightness-105" />
      )}
    </div>
  );
}

export function Btn({ href, children, variant = "solid", className = "" }:
  { href: string; children: ReactNode; variant?: "solid" | "ghost" | "light"; className?: string }) {
  const v = { solid: "bg-primary text-background hover:bg-foreground", ghost: "border border-foreground hover:bg-foreground hover:text-background", light: "bg-background text-foreground hover:bg-accent" }[variant];
  const ext = href.startsWith("http");
  return (
    <a href={href} {...(ext && { target: "_blank", rel: "noopener noreferrer" })}
      className={`label inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold transition-colors duration-300 ${v} ${className}`}>
      {children}
    </a>
  );
}

export const Bean = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 40 60" aria-hidden className={className}><ellipse cx="20" cy="30" rx="16" ry="26" fill="currentColor" /><path d="M20 6c-8 12 8 36 0 48" fill="none" stroke="var(--background)" strokeWidth="3" /></svg>
);
export const Star = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className}><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);
export const Badge = ({ className = "" }: { className?: string }) => (
  <div aria-hidden className={`grid place-items-center rounded-full ${className}`}>
    <svg viewBox="0 0 120 120" className="spin absolute inset-0">
      <defs><path id="ring" d="M60 60m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0" /></defs>
      <text className="font-mono" fill="currentColor" fontSize="10" fontWeight="700" textLength="296" lengthAdjust="spacing">
        <textPath href="#ring">BREWED WITH LOVE · BREWED WITH LOVE ·</textPath>
      </text>
    </svg>
    <Star className="size-6" />
  </div>
);
