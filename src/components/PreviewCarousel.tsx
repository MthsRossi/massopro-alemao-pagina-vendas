import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, X } from "lucide-react";
import type { PreviewScreen } from "../content";

interface PreviewCarouselProps {
  screens: PreviewScreen[];
}

export function PreviewCarousel({ screens }: PreviewCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState<PreviewScreen | null>(null);

  const prev = () => setActiveIndex((i) => (i === 0 ? screens.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === screens.length - 1 ? 0 : i + 1));

  return (
    <div>
      {/* Desktop 4-column showcase / Mobile single focus carousel */}
      <div className="hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
        {screens.map((screen) => (
          <button
            key={screen.id}
            type="button"
            onClick={() => setZoomed(screen)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left transition-all duration-200 hover:-translate-y-1 hover:border-emerald-action/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-emerald-action"
          >
            <div className="relative aspect-[9/15] w-full overflow-hidden bg-sand/60 p-2">
              <img
                src={screen.src}
                alt={screen.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col gap-1.5 border-t border-line/70 p-4">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-emerald-action">
                <span>{screen.category}</span>
                <span className="inline-flex items-center gap-1 text-muted">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {screen.duration}
                </span>
              </div>
              <h3 className="text-[15px] font-bold leading-snug text-ink">
                {screen.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted">{screen.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Mobile swipe-friendly stepper */}
      <div className="sm:hidden">
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="aspect-[9/14] w-full bg-sand/60 p-3">
            <img
              src={screens[activeIndex].src}
              alt={screens[activeIndex].title}
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-xl object-contain"
            />
          </div>
          <div className="border-t border-line/70 p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-action">
              <span>{screens[activeIndex].category}</span>
              <span className="text-muted">{screens[activeIndex].duration}</span>
            </div>
            <h3 className="mt-1 text-base font-bold text-ink">
              {screens[activeIndex].title}
            </h3>
            <p className="mt-1 text-sm text-muted">{screens[activeIndex].caption}</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Vorherige Vorschau"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-surface text-ink hover:bg-sand"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex items-center gap-2">
            {screens.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Vorschau ${idx + 1}: ${s.title}`}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  idx === activeIndex ? "w-7 bg-emerald-action" : "w-2.5 bg-line"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Nächste Vorschau"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-surface text-ink hover:bg-sand"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      {/* Lightbox for inspecting full protocol detail */}
      {zoomed ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.title}
          onClick={() => setZoomed(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-md overflow-hidden rounded-2xl bg-surface shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomed(null)}
              aria-label="Vorschau schließen"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-ink/80 text-white hover:bg-ink"
            >
              <X className="size-5" />
            </button>
            <img
              src={zoomed.src}
              alt={zoomed.title}
              className="max-h-[78vh] w-full bg-sand/50 object-contain p-2"
            />
            <div className="border-t border-line p-4">
              <p className="text-xs font-semibold text-emerald-action">
                {zoomed.category} · {zoomed.duration}
              </p>
              <p className="mt-0.5 font-display text-base font-bold text-ink">
                {zoomed.title}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
