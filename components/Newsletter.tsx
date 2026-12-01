"use client";
import { useState, type FormEvent } from "react";
import { CAFE } from "../lib/data";
import { Split } from "./ui";

export default function Newsletter() {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // No backend: a valid address opens a pre-filled email to the café instead of faking a subscription.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return setMsg({ ok: false, text: "Enter a valid email address, like name@example.com." });
    setMsg({ ok: true, text: "Thank you! Your email app is opening with a message ready to send. Press send to join our list." });
    window.location.href = `mailto:${CAFE.email}?subject=${encodeURIComponent("Add me to the Café Culture list")}&body=${encodeURIComponent(`Please add ${v} to your updates.`)}`;
  };

  return (
    <section className="bg-primary px-5 py-24 text-background lg:px-8 lg:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="h2"><Split text="Good things are brewing." /></h2>
        <p className="mx-auto mt-6 max-w-xl text-[17px]">Get updates about seasonal drinks, new menu items, and special café events.</p>
        <form onSubmit={submit} noValidate className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row">
          <label htmlFor="email" className="sr-only">Email address</label>
          <input id="email" name="email" type="email" required placeholder="your@email.com" aria-describedby="nl-note"
            className="min-h-12 min-w-0 flex-1 rounded-full border border-background/50 bg-background px-6 py-3 text-base text-foreground placeholder:text-foreground/50" />
          <button type="submit" className="label rounded-full bg-foreground px-7 py-4 font-bold text-background transition-colors hover:bg-secondary">Subscribe</button>
        </form>
        <p role="status" className={`mt-4 min-h-6 font-medium ${msg && !msg.ok ? "text-accent" : ""}`}>{msg?.text}</p>
        <p id="nl-note" className="label mt-2 text-[11px] text-background/75">No sign-up server yet: subscribing sends us a short email.</p>
      </div>
    </section>
  );
}
