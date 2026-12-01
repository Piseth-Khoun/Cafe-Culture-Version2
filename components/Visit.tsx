import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Btn, Photo, Reveal, Split } from "./ui";
import { CAFE, HOURS, img, mail, mapsDir } from "../lib/data";

export default function Visit() {
  return (
    <section id="contact" className="bg-card px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Photo src={img("visit")} alt="Inside Café Culture, warm light over the wooden counter" className="aspect-[4/5] rounded-[3rem_0.5rem_3rem_0.5rem]" />
        </Reveal>
        <div>
          <p className="label mb-4 text-primary">Visit Our Café</p>
          <h2 className="h2"><Split text="Your next coffee stop." /></h2>
          <p className="mt-6 max-w-xl text-[17px]">Come by, grab your favorite drink, and enjoy a little moment for yourself. We’d love to see you.</p>
          <ul className="mt-8 space-y-4">
            <li className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden />{CAFE.address}</li>
            <li className="flex gap-3"><Clock className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
              <dl>{HOURS.map(([d, h]) => <div key={d} className="flex flex-wrap gap-x-2"><dt className="font-bold">{d}:</dt><dd>{h}</dd></div>)}</dl></li>
            <li className="flex gap-3"><Phone className="mt-1 size-5 shrink-0 text-primary" aria-hidden /><a href={`tel:${CAFE.phone.replace(/\s/g, "")}`} className="hover:underline">{CAFE.phone}</a></li>
            <li className="flex gap-3"><Mail className="mt-1 size-5 shrink-0 text-primary" aria-hidden /><a href={mail} className="hover:underline">{CAFE.email}</a></li>
          </ul>
          <iframe title="Map showing Café Culture" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(CAFE.address)}&output=embed`}
            className="mt-8 aspect-[16/10] w-full rounded-2xl border border-border/25" />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Btn href={mapsDir}>Get Directions</Btn>
            <Btn href={mail} variant="ghost">Contact Us</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
