import {
  Activity,
  AlertTriangle,
  Baby,
  BookOpen,
  Calendar,
  Check,
  ClipboardCheck,
  Clock,
  CreditCard,
  Crown,
  Droplets,
  Dumbbell,
  Gift,
  Hand,
  HeartHandshake,
  HeartPulse,
  Home,
  Infinity as InfinityIcon,
  Layers,
  ListChecks,
  Lock,
  MailCheck,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Target,
  TrendingUp,
  Waves,
  Zap,
} from "lucide-react";
import { COMERCIAL, formatEuro } from "./comercial";
import { CONTENT } from "./content";
import { CtaButton } from "./components/CtaButton";
import { PreviewCarousel } from "./components/PreviewCarousel";
import { FaqAccordion } from "./components/FaqAccordion";
import { ThankYouPage } from "./components/ThankYouPage";

const PILL_ICONS = {
  protocols: BookOpen,
  videos: PlayCircle,
  bonuses: Gift,
  lifetime: InfinityIcon,
};

const SECRET_STYLES = [
  {
    icon: Layers,
    tile: "bg-emerald-tint text-emerald-action",
  },
  {
    icon: Clock,
    tile: "bg-gold-soft text-gold-dark",
  },
  {
    icon: ShieldCheck,
    tile: "bg-sky-100 text-sky-700",
  },
];

const CATEGORY_ICONS = [
  { icon: Sparkles, color: "bg-emerald-tint text-emerald-action" },
  { icon: HeartPulse, color: "bg-sky-100 text-sky-700" },
  { icon: Dumbbell, color: "bg-amber-100 text-amber-700" },
  { icon: Waves, color: "bg-teal-100 text-teal-700" },
  { icon: Hand, color: "bg-violet-100 text-violet-700" },
  { icon: Baby, color: "bg-rose-100 text-rose-700" },
  { icon: HeartHandshake, color: "bg-indigo-100 text-indigo-700" },
  { icon: Zap, color: "bg-yellow-100 text-yellow-700" },
  { icon: Home, color: "bg-cyan-100 text-cyan-700" },
  { icon: Stethoscope, color: "bg-orange-100 text-orange-700" },
];

const MECHANISM_ICONS = [Target, Droplets, ListChecks, AlertTriangle];
const BONUS_ICONS = [ClipboardCheck, Calendar, Crown, TrendingUp];
const POST_ICONS = [CreditCard, MailCheck, Sparkles];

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
      {/* Slim energetic top bar */}
      <div className="bg-gradient-to-r from-ink via-ink-soft to-ink px-4 py-2 text-center text-[11px] font-bold tracking-wider text-white uppercase sm:text-xs">
        <span className="inline-flex items-center justify-center gap-1.5">
          <Zap className="size-3.5 shrink-0 fill-gold text-gold" aria-hidden="true" />
          <span>{CONTENT.topBar}</span>
        </span>
      </div>

      <main>
        {/* 1. HERO: Compact, High-Energy Hook + Visual Proof */}
        <section className="relative overflow-hidden bg-cream px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8">
          <div className="pointer-events-none absolute top-24 left-1/2 -z-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-bright/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-action/25 bg-emerald-tint px-3.5 py-1 text-[11px] font-extrabold tracking-widest text-emerald-action uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {CONTENT.hero.badge}
            </span>

            <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              {CONTENT.hero.headlineStart}{" "}
              <span className="bg-gradient-to-r from-emerald-action to-emerald-bright bg-clip-text text-transparent">
                {CONTENT.hero.headlineHighlight}
              </span>{" "}
              {CONTENT.hero.headlineEnd}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {CONTENT.hero.subheadline}
            </p>

            {/* Quick Doppler Metric Pills */}
            <div className="mx-auto mt-5 flex max-w-4xl flex-wrap items-center justify-center gap-2">
              {CONTENT.hero.quickPills.map((pill) => {
                const Icon = PILL_ICONS[pill.key as keyof typeof PILL_ICONS];
                return (
                  <span
                    key={pill.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-bold text-ink shadow-2xs"
                  >
                    <Icon className="size-3.5 text-emerald-action" aria-hidden="true" />
                    {pill.label}
                  </span>
                );
              })}
            </div>

            {/* Hero Mockup */}
            <div className="mx-auto mt-6 max-w-3xl">
              <img
                src="/img/hero-mockup-800.webp"
                srcSet="/img/hero-mockup-400.webp 400w, /img/hero-mockup-665.webp 665w, /img/hero-mockup-800.webp 800w, /img/hero-mockup-1024.webp 1024w"
                sizes="(max-width: 768px) 92vw, 780px"
                alt="MassoPro-Bibliothek auf Smartphone, Laptop und Handbuch"
                width={1024}
                height={758}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                className="shadow-hero mx-auto h-auto w-full rounded-2xl"
              />
            </div>

            <div className="mt-7 flex flex-col items-center gap-3">
              <CtaButton
                label={CONTENT.hero.ctaLabel}
                href={CONTENT.hero.ctaHref}
              />
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                <ShieldCheck className="size-4 text-emerald-action" aria-hidden="true" />
                Sofortiger Zugriff · 7 Tage Geld-zurück-Garantie
              </span>
            </div>

            {/* 3 Sharp Benefit Chips */}
            <div className="mx-auto mt-7 grid max-w-4xl gap-3 text-left sm:grid-cols-3">
              {CONTENT.hero.bullets.map((bullet, i) => {
                const BulletIcon = [Zap, ListChecks, ShieldCheck][i];
                return (
                  <div
                    key={bullet}
                    className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 shadow-2xs"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-emerald-tint text-emerald-action">
                      <BulletIcon className="size-4" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-medium leading-relaxed text-ink sm:text-[13px]">
                      {bullet}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. 3 FAST BELIEF BREAKERS (Compact Russell Brunson Core) */}
        <section className="bg-surface px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-emerald-action uppercase">
                <Activity className="size-3.5" aria-hidden="true" />
                {CONTENT.secrets.eyebrow}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                {CONTENT.secrets.title}
              </h2>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {CONTENT.secrets.items.map((secret, idx) => {
                const style = SECRET_STYLES[idx];
                const Icon = style.icon;
                return (
                  <article
                    key={secret.number}
                    className="flex flex-col rounded-2xl border border-line bg-cream p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-action/40 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`grid size-10 place-items-center rounded-xl ${style.tile}`}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-bold text-muted ring-1 ring-line">
                        {secret.tag}
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-medium text-danger/90 line-through">
                      {secret.falseBelief}
                    </p>
                    <h3 className="mt-1.5 text-base font-extrabold leading-snug text-ink">
                      {secret.newTruth}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                      {secret.explanation}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. REAL APP PREVIEWS + 10 CATEGORY ICON PILLS (#vorschau) */}
        <section
          id="vorschau"
          className="scroll-mt-6 bg-sand px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1 text-[11px] font-extrabold tracking-widest text-emerald-action uppercase ring-1 ring-line">
                <Smartphone className="size-3.5" aria-hidden="true" />
                {CONTENT.previews.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                {CONTENT.previews.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {CONTENT.previews.subtitle}
              </p>
            </div>

            <div className="mt-8">
              <PreviewCarousel screens={CONTENT.previews.screens} />
            </div>

            {/* Compact 10 Categories Icon Grid (high scannability, low scroll height) */}
            <div className="mt-9 rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink sm:text-base">
                  <Layers className="size-4 text-emerald-action" aria-hidden="true" />
                  Alle 10 Fachkategorien + 16 deutsche Videokurse enthalten
                </h3>
                <span className="rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-action">
                  260 Protokolle abrufbar
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {CONTENT.previews.categories.map((cat, idx) => {
                  const cfg = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
                  const Icon = cfg.icon;
                  return (
                    <div
                      key={cat.name}
                      className="flex items-center gap-2.5 rounded-xl border border-line/80 bg-cream px-3 py-2.5"
                    >
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-lg ${cfg.color}`}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-ink">
                          {cat.name}
                        </p>
                        <p className="text-[11px] font-medium text-muted">
                          {cat.count} Abläufe
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. UNIQUE MECHANISM (Compact Dark Contrast Block) */}
        <section className="bg-ink px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <img
                  src="/img/mockup2-800.webp"
                  srcSet="/img/mockup2-400.webp 400w, /img/mockup2-665.webp 665w, /img/mockup2-800.webp 800w"
                  sizes="(max-width: 1024px) 92vw, 560px"
                  alt="MassoPro-App auf Laptop, Tablet und Smartphone"
                  width={800}
                  height={447}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-2xl border border-white/10 shadow-2xl"
                />
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-gold uppercase">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  {CONTENT.mechanism.eyebrow}
                </span>
                <h2 className="mt-2 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  {CONTENT.mechanism.title}
                </h2>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {CONTENT.mechanism.steps.map((step, i) => {
                    const Icon = MECHANISM_ICONS[i];
                    return (
                      <div
                        key={step.num}
                        className="rounded-2xl border border-white/10 bg-ink-soft/85 p-4"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gold text-ink">
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <h3 className="text-sm font-bold leading-snug text-white">
                            {step.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-white/75">
                          {step.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6">
                  <CtaButton label={CONTENT.mechanism.ctaLabel} href="#angebot" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 4 INTEGRATED BONUSES (Crisp, Visual, Scannable) */}
        <section
          id="boni"
          className="bg-cream px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3.5 py-1 text-[11px] font-extrabold tracking-widest text-gold-dark uppercase">
                <Gift className="size-3.5" aria-hidden="true" />
                {CONTENT.bonuses.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                {CONTENT.bonuses.title}
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CONTENT.bonuses.items.map((bonus, i) => {
                const Icon = BONUS_ICONS[i];
                return (
                  <article
                    key={bonus.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="relative aspect-square w-full bg-sand/60">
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
                      <span className="absolute top-3 right-3 rounded-full bg-emerald-action px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-white uppercase shadow-sm">
                        GRATIS DABEI
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 font-extrabold text-gold-dark">
                          <Icon className="size-3.5" aria-hidden="true" />
                          {bonus.number}
                        </span>
                        <span className="font-semibold text-muted line-through">
                          {formatEuro(bonus.valueEur)}
                        </span>
                      </div>
                      <h3 className="mt-2 text-[15px] font-extrabold leading-snug text-ink">
                        {bonus.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {bonus.description}
                      </p>
                      <p className="mt-auto flex items-center gap-1.5 border-t border-line/70 pt-3 text-xs font-bold text-emerald-action">
                        <Check className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>{bonus.practicalGain}</span>
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. SIDE-BY-SIDE VALUE STACK + IRRESISTIBLE OFFER CARD (#angebot) */}
        <section
          id="angebot"
          className="scroll-mt-6 bg-ink px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3.5 py-1 text-[11px] font-extrabold tracking-widest text-gold uppercase">
                <Crown className="size-3.5" aria-hidden="true" />
                {CONTENT.offer.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                {CONTENT.offer.title}
              </h2>
            </div>

            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              {/* Left: Russell Brunson Dashed Value Stack */}
              <div className="rounded-3xl border-2 border-dashed border-gold/55 bg-ink-soft/80 p-5 sm:p-7">
                <p className="text-xs font-extrabold tracking-widest text-gold uppercase">
                  Dein komplettes Paket im Überblick
                </p>
                <ul className="mt-4 divide-y divide-white/10">
                  {CONTENT.offer.stackItems.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                            item.isBonus
                              ? "bg-gold text-ink"
                              : "bg-emerald-bright text-white"
                          }`}
                        >
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-sm font-bold text-white">
                            {item.title}
                          </p>
                          <p className="text-xs text-white/65">{item.detail}</p>
                        </div>
                      </div>
                      <span className="shrink-0 font-display text-sm font-extrabold text-gold">
                        {formatEuro(item.valueEur)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                  <span className="font-display text-sm font-bold text-white/80">
                    Gesamtwert:
                  </span>
                  <span className="font-display text-2xl font-extrabold text-gold line-through">
                    {formatEuro(stackTotal)}
                  </span>
                </div>
              </div>

              {/* Right: High-Contrast White Offer Card */}
              <div className="relative">
                <div className="flex justify-center">
                  <span className="relative z-10 -mb-4 inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 font-display text-[11px] font-extrabold tracking-widest text-ink uppercase shadow-md">
                    <Zap className="size-3.5 fill-ink" aria-hidden="true" />
                    {CONTENT.offer.cardBadge}
                  </span>
                </div>

                <div className="shadow-offer rounded-3xl border-2 border-emerald-bright bg-surface px-6 pt-9 pb-7 text-ink sm:px-7">
                  <div className="mx-auto max-w-[260px]">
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

                  <ul className="mt-5 space-y-2 border-y border-line py-4">
                    {CONTENT.offer.cardHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-semibold text-ink"
                      >
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-tint text-emerald-action">
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 text-center">
                    <p className="text-xs font-bold text-muted">
                      Statt{" "}
                      <span className="line-through">
                        {formatEuro(stackTotal)}
                      </span>{" "}
                      heute einmalig nur:
                    </p>
                    <p className="mt-1 font-display text-5xl font-extrabold tracking-tight text-emerald-action">
                      {COMERCIAL.priceFormatted}
                      <span className="ml-1.5 text-base font-bold text-muted">
                        einmalig*
                      </span>
                    </p>
                    <p className="mt-1.5 text-xs font-semibold text-muted">
                      {COMERCIAL.billingTerms}
                    </p>
                  </div>

                  <div className="mt-5">
                    <CtaButton
                      label={CONTENT.offer.ctaLabel}
                      href={COMERCIAL.checkoutUrl}
                      external={COMERCIAL.checkoutUrl.startsWith("http")}
                      fullWidth
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Lock className="size-3.5 text-emerald-action" aria-hidden="true" />
                      SSL-Checkout
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="size-3.5 text-emerald-action" aria-hidden="true" />
                      7 Tage Garantie
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <InfinityIcon className="size-3.5 text-emerald-action" aria-hidden="true" />
                      Kein Abo
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-center text-[11px] leading-relaxed text-white/65">
                  {CONTENT.offer.currencyNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. GUARANTEE + 3 FAST STEPS + CONCISE FAQ */}
        <section className="bg-cream px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-10">
            {/* Compact Guarantee Banner */}
            <div className="flex flex-col items-center gap-5 rounded-3xl border border-emerald-action/25 bg-surface p-6 text-center shadow-2xs sm:flex-row sm:p-7 sm:text-left">
              <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-emerald-action text-white">
                <ShieldCheck className="size-8" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
                  {CONTENT.guarantee.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {CONTENT.guarantee.description}
                </p>
              </div>
            </div>

            {/* 3 Mini Post-Purchase Steps */}
            <div className="grid gap-3 sm:grid-cols-3">
              {CONTENT.postPurchase.map((step, idx) => {
                const Icon = POST_ICONS[idx];
                return (
                  <div
                    key={step.num}
                    className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-tint text-emerald-action">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-ink">
                        {step.num}. {step.title}
                      </p>
                      <p className="text-xs text-muted">{step.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Concise 5-Question FAQ */}
            <div className="mx-auto max-w-3xl pt-2">
              <h2 className="text-center text-2xl font-extrabold text-ink sm:text-3xl">
                Häufige Fragen
              </h2>
              <div className="mt-6">
                <FaqAccordion items={CONTENT.faq} />
              </div>
            </div>
          </div>
        </section>

        {/* 8. COMPACT FINAL CLOSE */}
        <section className="bg-sand px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl bg-ink px-6 py-10 text-center text-white sm:px-10">
            <h2 className="mx-auto max-w-2xl text-2xl font-extrabold leading-tight sm:text-3xl">
              {CONTENT.finalClose.title}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-white/75 sm:text-base">
              {CONTENT.finalClose.subtitle}
            </p>
            <div className="mt-6 flex justify-center">
              <CtaButton label={CONTENT.finalClose.ctaLabel} href="#angebot" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surface px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-muted sm:flex-row">
          <span className="font-display text-base font-extrabold text-ink">
            Masso<span className="text-emerald-action">Pro</span>
          </span>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <Lock className="size-3.5" aria-hidden="true" />
              Sichere Zahlung
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              SSL-verschlüsselt
            </span>
          </div>
          <p>© {COMERCIAL.year} MassoPro.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
