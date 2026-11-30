import { Compass } from "lucide-react";
import { ANIMALS } from "@/data/animals";
import { IMAGES } from "@/data/images";

export default function Calculating() {
  return (
    <div className="forest-bg grid min-h-dvh place-items-center px-6 text-cream">
      <div className="animate-fade-up text-center">
        <div className="animate-pulse-soft mx-auto grid h-20 w-20 place-items-center rounded-full bg-amber/15 text-amber">
          <Compass size={36} />
        </div>
        <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight">Reading your answers…</h2>
        <p className="mt-2 text-cream/70">Tallying points across all eight animals</p>
        <div className="mt-8 flex justify-center gap-2 sm:gap-3">
          {ANIMALS.map((a, i) => (
            <img
              key={a.id}
              src={IMAGES[a.id]}
              alt={a.name}
              className="animate-pop h-9 w-9 rounded-full border-2 border-cream/20 object-cover sm:h-12 sm:w-12"
              style={{ animationDelay: `${i * 90}ms` }}
            />
          ))}
        </div>
        <div className="mt-8 flex justify-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="animate-bounce h-2 w-2 rounded-full bg-amber" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
