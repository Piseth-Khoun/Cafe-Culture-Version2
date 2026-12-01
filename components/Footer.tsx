import { Facebook, Instagram, MapPin } from "lucide-react";
import { CAFE, HOURS, mail, mapsDir } from "../lib/data";
import { Split } from "./ui";

const NAV = [["#home", "Home"], ["#menu", "Menu"], ["#story", "Our Story"], ["#gallery", "Gallery"], ["#contact", "Contact"]];
const SOCIAL = [[Instagram, "Instagram", CAFE.instagram], [Facebook, "Facebook", CAFE.facebook], [MapPin, "Find us on Google Maps", mapsDir]] as const;

export default function Footer() {
  return (
    <footer className="bg-foreground px-5 pb-8 pt-20 text-background lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="font-display text-[clamp(30px,8.8vw,150px)] font-extrabold leading-none tracking-tight sm:whitespace-nowrap">
          <Split text="CAFÉ CULTURE" by="char" delay={0.15} />
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-4">
          <p className="max-w-xs text-[15px] text-background/80">An independent specialty coffee shop for slowing down, catching up, and enjoying the little things.</p>
          <nav aria-label="Footer"><ul className="space-y-2">{NAV.map(([h, t]) => <li key={h}><a href={h} className="hover:text-accent">{t}</a></li>)}</ul></nav>
          <div className="space-y-2 text-[15px]">
            <p>{CAFE.address}</p>
            <p><a href={`tel:${CAFE.phone.replace(/\s/g, "")}`} className="hover:text-accent">{CAFE.phone}</a></p>
            <p><a href={mail} className="hover:text-accent">{CAFE.email}</a></p>
            <ul className="flex gap-3 pt-2">
              {SOCIAL.map(([Icon, l, h]) => (
                <li key={l}><a href={h} aria-label={l} target="_blank" rel="noopener noreferrer" className="grid size-10 place-items-center rounded-full border border-background/40 transition-colors hover:bg-accent hover:text-foreground"><Icon className="size-4" /></a></li>
              ))}
            </ul>
          </div>
          <dl className="space-y-3 text-[15px]">{HOURS.map(([d, h]) => <div key={d}><dt className="font-bold">{d}</dt><dd className="text-background/80">{h}</dd></div>)}</dl>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-background/20 pt-6 text-sm text-background/80 md:flex-row">
          <p>Made with passion. Brewed with love.</p>
          <p>© 2026 Café Culture. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
