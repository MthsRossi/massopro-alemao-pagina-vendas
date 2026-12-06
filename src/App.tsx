import {
  Check,
  Crown,
  Gift,
  Lock,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { COMERCIAL, formatEuro } from "./comercial";
import { CONTENT } from "./content";
import { CtaButton } from "./components/CtaButton";
import { PreviewCarousel } from "./components/PreviewCarousel";
import { FaqAccordion } from "./components/FaqAccordion";
import { ThankYouPage } from "./components/ThankYouPage";

const CATEGORY_IMAGES: Record<string, string> = {
  Entspannungsmassage: "/img/covers/Entspannung.jpg",
  "Therapeutische Massage": "/img/covers/Therapeutisch.jpg",
  Sportmassage: "/img/covers/Sportmassage.jpg",
  Lymphdrainage: "/img/covers/Lymphdrainage.jpg",
  "Myofasziale Massage": "/img/covers/Myofaszial.jpg",
  "Massage für Schwangere": "/img/covers/Schwangere.jpg",
  "Massage für Senioren": "/img/covers/Senioren.jpg",
  "Kurzmassage (Express)": "/img/covers/Kurzmassage.jpg",
  "Hausbesuch-Protokolle": "/img/covers/Hausbesuch.jpg",
  "Postoperative Begleitung": "/img/covers/Postoperativ.jpg",
};

export function App() {
  const path =
    typeof window !== "undefined" ? window.location.pathname.toLowerCase() : "/";

  if (path === "/danke" || path === "/gracias" || path === "/obrigado") {
    return <ThankYouPage />;
  }

  const stackTotal = CONTENT.offer.stackItems.reduce(
    (sum, item) => sum + item.valueEur,
    0,
  );

  return (
    <div className="min-h-screen bg-cream text-ink antialiased">
      <main>
        {/* 1. HERO: Hook + Big Domino + Visual Proof + 3 Functional Bullets */}
        <section className="bg-cream px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
          <div className="mx-auto max-w-5xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-action/20 bg-emerald-tint px-4 py-1.5 text-xs font-bold tracking-widest text-emerald-action uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {CONTENT.hero.badge}
            </span>

            <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              {CONTENT.hero.headline}
            </h1>

            <div className="mx-auto mt-7 max-w-4xl">
              <img
                src="/img/hero-mockup-800.webp"
                srcSet="/img/hero-mockup-400.webp 400w, /img/hero-mockup-665.webp 665w, /img/hero-mockup-800.webp 800w, /img/hero-mockup-1024.webp 1024w"
                sizes="(max-width: 768px) 92vw, 900px"
                alt="MassoPro-Bibliothek auf Smartphone, Laptop und Handbuch"
                width={1024}
                height={758}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                className="shadow-hero mx-auto h-auto w-full max-w-[820px] rounded-2xl"
              />
            </div>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {CONTENT.hero.subheadline}
            </p>

            <div className="mt-7 flex justify-center">
              <CtaButton
                label={CONTENT.hero.ctaLabel}
                href={CONTENT.hero.ctaHref}
              />
            </div>

            {/* 3 Functional Bullets */}
            <ul className="mx-auto mt-8 grid max-w-4xl gap-3 text-left sm:grid-cols-3">
              {CONTENT.hero.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4 text-sm leading-relaxed text-ink"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-tint text-emerald-action">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* 4-Fact Trust Strip */}
            <div className="mx-auto mt-7 grid max-w-4xl grid-cols-2 gap-2 border-t border-line pt-6 text-xs font-semibold text-muted sm:grid-cols-4 sm:text-sm">
              {CONTENT.hero.trustStrip.map((fact) => (
                <div key={fact} className="px-2 py-1 text-center">
                  {fact}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. PAIN & AGITATION + CLOSED BRIDGE (PaginaPro V1 Framework) */}
        <section className="bg-sand px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
              {CONTENT.pain.title}
            </h2>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {CONTENT.pain.chips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink shadow-2xs"
                >
                  {chip}
                </span>
              ))}
            </div>

            <p className="mx-auto mt-9 max-w-2xl rounded-2xl border border-emerald-action/20 bg-surface px-6 py-5 text-base font-bold leading-relaxed text-ink sm:text-lg">
              {CONTENT.pain.bridge}
            </p>
          </div>
        </section>

        {/* 3. EPIPHANY BRIDGE STORY (Russell Brunson Expert Secrets) */}
        <section className="bg-cream px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-emerald-action uppercase">
              {CONTENT.story.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
              {CONTENT.story.title}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-[1.75] text-muted sm:text-[17px]">
              {CONTENT.story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-8 rounded-2xl border-l-4 border-gold bg-surface p-6 font-display text-lg font-bold leading-snug text-ink shadow-2xs sm:text-xl">
              "{CONTENT.story.highlightQuote}"
            </blockquote>
          </div>
        </section>

        {/* 4. THE 3 SECRETS / FALSE BELIEF BREAKERS (Russell Brunson) */}
        <section className="bg-surface px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold tracking-widest text-emerald-action uppercase">
                {CONTENT.secrets.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                {CONTENT.secrets.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {CONTENT.secrets.subtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {CONTENT.secrets.items.map((secret) => (
                <article
                  key={secret.number}
                  className="flex flex-col rounded-2xl border border-line bg-cream p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-extrabold text-gold-dark">
                      GEHEIMNIS {secret.number}
                    </span>
                    <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink">
                      {secret.beliefType}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-semibold tracking-wide text-danger uppercase">
                    Typischer Irrtum
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted line-through decoration-danger/50">
                    {secret.falseBelief}
                  </p>

                  <h3 className="mt-4 text-lg font-extrabold leading-snug text-ink">
                    {secret.newTruth}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {secret.explanation}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. REAL PRODUCT PREVIEWS (#vorschau - Show before explaining/price) */}
        <section
          id="vorschau"
          className="scroll-mt-8 bg-sand px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold tracking-widest text-emerald-action uppercase">
                {CONTENT.previews.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                {CONTENT.previews.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {CONTENT.previews.subtitle}
              </p>
            </div>

            <div className="mt-10">
              <PreviewCarousel screens={CONTENT.previews.screens} />
            </div>
          </div>
        </section>

        {/* 6. UNIQUE MECHANISM (Deep Forest Ink Contrast Section) */}
        <section className="bg-ink px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold tracking-widest text-gold uppercase">
                {CONTENT.mechanism.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
                {CONTENT.mechanism.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/75">
                {CONTENT.mechanism.subtitle}
              </p>
            </div>

            <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
              <div>
                <img
                  src="/img/mockup2-800.webp"
                  srcSet="/img/mockup2-400.webp 400w, /img/mockup2-665.webp 665w, /img/mockup2-800.webp 800w"
                  sizes="(max-width: 1024px) 92vw, 600px"
                  alt="MassoPro-App auf Laptop, Tablet und Smartphone im Praxisalltag"
                  width={800}
                  height={447}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-2xl border border-white/10 shadow-2xl"
                />
              </div>

              <ol className="space-y-4">
                {CONTENT.mechanism.steps.map((step) => (
                  <li
                    key={step.num}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-ink-soft/80 p-5"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gold font-display text-base font-extrabold text-ink">
                      {step.num}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-white sm:text-lg">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/75">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-12 flex justify-center">
              <CtaButton label={CONTENT.mechanism.ctaLabel} href="#angebot" />
            </div>
          </div>
        </section>

        {/* 7. 10 REAL CATEGORIES + 16 VIDEO LESSONS */}
        <section className="bg-cream px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                {CONTENT.categories.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {CONTENT.categories.subtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {CONTENT.categories.items.map((cat) => (
                <article
                  key={cat.name}
                  className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
                >
                  <div className="aspect-square w-full overflow-hidden bg-sand">
                    <img
                      src={CATEGORY_IMAGES[cat.name]}
                      alt={cat.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-[15px] font-bold leading-snug text-ink">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {cat.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-action/20 bg-emerald-tint/60 p-6 sm:flex-row">
              <div className="flex items-start gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-action text-white">
                  <PlayCircle className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink sm:text-lg">
                    Plus: 16 integrierte Technik-Videokurse direkt in der App
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Filterbar nach Kategorie und Dauer (kurz bis über 30 Minuten), ideal zum Auffrischen einzelner Griffabfolgen.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. WHO IS THIS FOR (6 Real Situations -> Concrete Outcomes) */}
        <section className="bg-surface px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-emerald-action uppercase">
                <Users className="size-4" aria-hidden="true" />
                FÜR WEN IST MASSOPRO?
              </span>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                {CONTENT.audience.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {CONTENT.audience.subtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CONTENT.audience.profiles.map((profile) => (
                <div
                  key={profile.title}
                  className="rounded-2xl border border-line bg-cream p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-action text-white">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-bold text-ink">{profile.title}</h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {profile.gain}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. 4 REAL INTEGRATED BONUSES */}
        <section
          id="boni"
          className="bg-sand px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-4 py-1.5 text-xs font-bold tracking-widest text-gold-dark uppercase">
                <Gift className="size-3.5" aria-hidden="true" />
                {CONTENT.bonuses.eyebrow}
              </span>
              <h2 className="mt-4 text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                {CONTENT.bonuses.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {CONTENT.bonuses.subtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CONTENT.bonuses.items.map((bonus) => (
                <article
                  key={bonus.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xs"
                >
                  <div className="relative aspect-square w-full bg-cream">
                    <img
                      src={`/img/${bonus.imgBase}-640.webp`}
                      srcSet={`/img/${bonus.imgBase}-320.webp 320w, /img/${bonus.imgBase}-640.webp 640w`}
                      sizes="(max-width: 640px) 92vw, 280px"
                      alt={bonus.title}
                      width={640}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="text-gold-dark">{bonus.number}</span>
                      <span className="rounded-full bg-emerald-tint px-2.5 py-0.5 text-emerald-action">
                        INKLUSIVE
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-extrabold leading-snug text-ink">
                      {bonus.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-muted">
                      Einzelwert:{" "}
                      <span className="line-through">
                        {formatEuro(bonus.valueEur)}
                      </span>
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {bonus.description}
                    </p>
                    <div className="mt-auto border-t border-line/70 pt-3.5">
                      <p className="flex items-start gap-2 text-xs font-semibold text-ink">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-emerald-action"
                          aria-hidden="true"
                        />
                        <span>{bonus.practicalGain}</span>
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 10. RUSSELL BRUNSON VALUE STACK + OFFER CARD (#angebot) */}
        <section
          id="angebot"
          className="scroll-mt-8 bg-ink px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                {CONTENT.offer.title}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75">
                {CONTENT.offer.subtitle}
              </p>
            </div>

            {/* Dashed Russell Brunson Value Stack */}
            <div className="mt-10 rounded-2xl border-2 border-dashed border-gold/55 bg-ink-soft/75 p-6 sm:p-8">
              <ul className="divide-y divide-white/10">
                {CONTENT.offer.stackItems.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-col justify-between gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                          item.isBonus
                            ? "bg-gold text-ink"
                            : "bg-emerald-action text-white"
                        }`}
                      >
                        <Check className="size-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-white sm:text-base">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-white/65 sm:text-sm">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 pl-8 font-display text-sm font-bold text-gold sm:pl-0 sm:text-base">
                      Wert: {formatEuro(item.valueEur)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-5 sm:flex-row">
                <span className="font-display text-base font-bold text-white/85">
                  Gesamtwert aller Inhalte und Boni:
                </span>
                <span className="font-display text-2xl font-extrabold text-gold line-through">
                  {formatEuro(stackTotal)}
                </span>
              </div>
            </div>

            {/* Single Narrow High-Contrast White Offer Card */}
            <div className="relative mx-auto mt-12 max-w-lg">
              <div className="flex justify-center">
                <span className="relative z-10 -mb-4 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2 font-display text-xs font-extrabold tracking-widest text-ink uppercase shadow-md">
                  <Crown className="size-4" aria-hidden="true" />
                  {CONTENT.offer.cardBadge}
                </span>
              </div>

              <div className="shadow-offer rounded-3xl border-2 border-emerald-action bg-surface px-6 pt-10 pb-8 text-ink sm:px-8">
                <div className="mx-auto max-w-xs">
                  <img
                    src="/img/hero-mockup-665.webp"
                    alt="MassoPro Komplettpaket"
                    width={665}
                    height={492}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </div>

                <ul className="mt-6 space-y-2.5 border-y border-line py-6">
                  {CONTENT.offer.cardBullets.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-ink"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-tint text-emerald-action">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 text-center">
                  <p className="text-sm font-semibold text-muted">
                    Statt Gesamtwert{" "}
                    <span className="line-through">
                      {formatEuro(stackTotal)}
                    </span>{" "}
                    heute nur:
                  </p>
                  <p className="mt-1 font-display text-5xl font-extrabold tracking-tight text-emerald-action sm:text-6xl">
                    {COMERCIAL.priceFormatted}
                    <span className="ml-1.5 text-lg font-bold text-muted">
                      einmalig*
                    </span>
                  </p>
                  <p className="mt-2 text-xs font-semibold text-muted">
                    {COMERCIAL.billingTerms}
                  </p>
                </div>

                <div className="mt-6">
                  <CtaButton
                    label={CONTENT.offer.ctaLabel}
                    href={COMERCIAL.checkoutUrl}
                    external={COMERCIAL.checkoutUrl.startsWith("http")}
                    fullWidth
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="size-3.5 text-emerald-action" aria-hidden="true" />
                    SSL-geschützter Checkout
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 text-emerald-action" aria-hidden="true" />
                    7 Tage Garantie
                  </span>
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-white/65">
                {CONTENT.offer.currencyNote}
              </p>
            </div>
          </div>
        </section>

        {/* 11. GUARANTEE & 3 POST-PURCHASE STEPS */}
        <section className="bg-cream px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-12">
            {/* Risk Reversal Card */}
            <div className="flex flex-col items-center gap-6 rounded-3xl border border-emerald-action/25 bg-surface p-7 text-center sm:flex-row sm:p-9 sm:text-left">
              <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-emerald-action text-white">
                <ShieldCheck className="size-9" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest text-emerald-action uppercase">
                  {CONTENT.guarantee.eyebrow}
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold text-ink sm:text-3xl">
                  {CONTENT.guarantee.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                  {CONTENT.guarantee.description}
                </p>
              </div>
            </div>

            {/* 3 Post-Purchase Steps */}
            <div>
              <h2 className="text-center text-2xl font-extrabold text-ink sm:text-3xl">
                {CONTENT.postPurchase.title}
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-3">
                {CONTENT.postPurchase.steps.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-2xl border border-line bg-surface p-6"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-emerald-tint font-display text-base font-extrabold text-emerald-action">
                      {step.num}
                    </span>
                    <h3 className="mt-4 text-base font-bold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 12. OBJECTION-CRUSHING FAQ */}
        <section className="bg-sand px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-2xl font-extrabold text-ink sm:text-4xl">
              Häufig gestellte Fragen
            </h2>
            <div className="mt-8">
              <FaqAccordion items={CONTENT.faq} />
            </div>
          </div>
        </section>

        {/* 13. FINAL EMOTIONAL CLOSE */}
        <section className="bg-cream px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl bg-ink px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <h2 className="mx-auto max-w-3xl text-2xl font-extrabold leading-tight sm:text-4xl">
              {CONTENT.finalClose.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
              {CONTENT.finalClose.subtitle}
            </p>
            <div className="mt-8 flex justify-center">
              <CtaButton label={CONTENT.finalClose.ctaLabel} href="#angebot" />
            </div>
            <p className="mt-4 text-xs font-medium text-white/60">
              {CONTENT.finalClose.microcopy}
            </p>
          </div>
        </section>
      </main>

      {/* 14. CLEAN FOOTER */}
      <footer className="border-t border-line bg-surface px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-muted sm:flex-row">
          <span className="font-display text-lg font-extrabold text-ink">
            Masso<span className="text-emerald-action">Pro</span>
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="size-3.5" aria-hidden="true" />
              Sichere Zahlung
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              SSL-verschlüsselt
            </span>
          </div>
          <p>© {COMERCIAL.year} MassoPro. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
