import { useEffect, useState } from "react";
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
  Languages,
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
  X,
  Zap,
} from "lucide-react";
import { COMERCIAL, formatEuro } from "./comercial";
import { CONTENT } from "./content";
import { CONTENT_PT } from "./content-pt";
import { CtaButton } from "./components/CtaButton";
import { PreviewCarousel } from "./components/PreviewCarousel";
import { FaqAccordion } from "./components/FaqAccordion";
import { FunnelPage } from "./components/FunnelPage";
import { ThankYouPage } from "./components/ThankYouPage";
import type { FunnelStepId } from "./funnel";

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
  const [adminMode, setAdminMode] = useState(false);
  const [lang, setLang] = useState<"de" | "pt">("de");
  const [legalDoc, setLegalDoc] = useState<null | "datenschutz" | "agb" | "kontakt">(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const adminParam = params.get("admin");
    if (adminParam === "pt" || adminParam === "1" || adminParam === "true") {
      localStorage.setItem("massopro_sales_admin", "1");
      setAdminMode(true);
      if (adminParam === "pt") setLang("pt");
    } else if (adminParam === "0" || adminParam === "off") {
      localStorage.removeItem("massopro_sales_admin");
      setAdminMode(false);
      setLang("de");
    } else if (localStorage.getItem("massopro_sales_admin") === "1") {
      setAdminMode(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    const target = document.getElementById("angebot");
    if (!target) return;
    let sent = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (sent) return;
        if (entries.some((e) => e.isIntersecting)) {
          sent = true;
          const nt = (window as unknown as { NexusTrack?: { track?: (ev: string) => void } })
            .NexusTrack;
          nt?.track?.("ViewContent");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const path =
    typeof window !== "undefined" ? window.location.pathname.toLowerCase().replace(/\/+$/, "") || "/" : "/";

  const copy = adminMode && lang === "pt" ? CONTENT_PT : CONTENT;
  const isPt = adminMode && lang === "pt";

  const funnelSteps: FunnelStepId[] = ["upsell-1", "downsell-1", "upsell-2", "downsell-2"];
  const matchedFunnel = funnelSteps.find((s) => path === `/${s}`);
  if (matchedFunnel) {
    return (
      <FunnelPage
        stepId={matchedFunnel}
        adminMode={adminMode}
        isPt={isPt}
        onToggleLang={() => setLang((prev) => (prev === "de" ? "pt" : "de"))}
      />
    );
  }

  if (path === "/danke" || path === "/gracias" || path === "/obrigado") {
    return <ThankYouPage />;
  }

  const stackTotal = copy.offer.stackItems.reduce(
    (sum, item) => sum + item.valueEur,
    0,
  );

  return (
    <div className="min-h-screen bg-cream text-ink antialiased">
      {/* Slim energetic top bar */}
      <div className="bg-gradient-to-r from-ink via-ink-soft to-ink px-4 py-2 text-center text-[11px] font-bold tracking-wider text-white uppercase sm:text-xs">
        <span className="inline-flex items-center justify-center gap-1.5">
          <Zap className="size-3.5 shrink-0 fill-gold text-gold" aria-hidden="true" />
          <span>{copy.topBar}</span>
        </span>
      </div>

      <main>
        {/* 1. HERO: Compact, High-Energy Hook + Visual Proof */}
        <section className="relative overflow-hidden bg-cream px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8">
          <div className="pointer-events-none absolute top-24 left-1/2 -z-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-bright/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-action/25 bg-emerald-tint px-3.5 py-1 text-[11px] font-extrabold tracking-widest text-emerald-action uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {copy.hero.badge}
            </span>

            <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              {copy.hero.headlineStart}{" "}
              <span className="bg-gradient-to-r from-emerald-action to-emerald-bright bg-clip-text text-transparent">
                {copy.hero.headlineHighlight}
              </span>{" "}
              {copy.hero.headlineEnd}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {copy.hero.subheadline}
            </p>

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

            {/* Quick Doppler Metric Pills (below mockup) */}
            <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-2">
              {copy.hero.quickPills.map((pill) => {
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

            <div className="mt-7 flex flex-col items-center gap-3">
              <CtaButton
                label={copy.hero.ctaLabel}
                href={copy.hero.ctaHref}
              />
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                <ShieldCheck className="size-4 text-emerald-action" aria-hidden="true" />
                {isPt
                  ? "Acesso imediato · Garantia de 7 dias"
                  : "Sofortiger Zugriff · 7 Tage Geld-zurück-Garantie"}
              </span>
            </div>

            {/* 3 Sharp Benefit Chips */}
            <div className="mx-auto mt-7 grid max-w-4xl gap-3 text-left sm:grid-cols-3">
              {copy.hero.bullets.map((bullet, i) => {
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
                {copy.secrets.eyebrow}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                {copy.secrets.title}
              </h2>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {copy.secrets.items.map((secret, idx) => {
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
                {copy.previews.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                {copy.previews.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {copy.previews.subtitle}
              </p>
            </div>

            <div className="mt-8">
              <PreviewCarousel screens={copy.previews.screens} />
            </div>

            {/* Compact 10 Categories Icon Grid (high scannability, low scroll height) */}
            <div className="mt-9 rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink sm:text-base">
                  <Layers className="size-4 text-emerald-action" aria-hidden="true" />
                  {isPt
                    ? "Todas as 10 categorias + 16 videoaulas em alemão inclusas"
                    : "Alle 10 Fachkategorien + 16 deutsche Videokurse enthalten"}
                </h3>
                <span className="rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-action">
                  {isPt ? "260 protocolos liberados" : "260 Protokolle abrufbar"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {copy.previews.categories.map((cat, idx) => {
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
                          {cat.count} {isPt ? "sequências" : "Abläufe"}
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
                  {copy.mechanism.eyebrow}
                </span>
                <h2 className="mt-2 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  {copy.mechanism.title}
                </h2>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {copy.mechanism.steps.map((step, i) => {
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
                  <CtaButton label={copy.mechanism.ctaLabel} href="#angebot" />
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
                {copy.bonuses.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                {copy.bonuses.title}
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {copy.bonuses.items.map((bonus, i) => {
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
                        {isPt ? "GRÁTIS INCLUSO" : "GRATIS DABEI"}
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
                {copy.offer.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                {copy.offer.title}
              </h2>
            </div>

            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              {/* Left: Russell Brunson Dashed Value Stack */}
              <div className="rounded-3xl border-2 border-dashed border-gold/55 bg-ink-soft/80 p-5 sm:p-7">
                <p className="text-xs font-extrabold tracking-widest text-gold uppercase">
                  {isPt ? "Tudo o que você recebe hoje" : "Dein komplettes Paket im Überblick"}
                </p>
                <ul className="mt-4 divide-y divide-white/10">
                  {copy.offer.stackItems.map((item) => (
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
                    {isPt ? "Valor total:" : "Gesamtwert:"}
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
                    {copy.offer.cardBadge}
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
                    {copy.offer.cardHighlights.map((item) => (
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
                      {isPt ? "De" : "Statt"}{" "}
                      <span className="line-through">
                        {formatEuro(stackTotal)}
                      </span>{" "}
                      {isPt ? "hoje por apenas:" : "heute einmalig nur:"}
                    </p>
                    <p className="mt-1 font-display text-5xl font-extrabold tracking-tight text-emerald-action">
                      {COMERCIAL.priceFormatted}
                      <span className="ml-1.5 text-base font-bold text-muted">
                        {isPt ? "pagamento único*" : "einmalig*"}
                      </span>
                    </p>
                    <p className="mt-1.5 text-xs font-semibold text-muted">
                      {isPt
                        ? "Pagamento único · Acesso vitalício · Sem custos recorrentes"
                        : COMERCIAL.billingTerms}
                    </p>
                  </div>

                  <div className="mt-5">
                    <CtaButton
                      label={copy.offer.ctaLabel}
                      href={COMERCIAL.checkoutUrl}
                      external={COMERCIAL.checkoutUrl.startsWith("http")}
                      fullWidth
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Lock className="size-3.5 text-emerald-action" aria-hidden="true" />
                      {isPt ? "Checkout SSL" : "SSL-Checkout"}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="size-3.5 text-emerald-action" aria-hidden="true" />
                      {isPt ? "Garantia 7 dias" : "7 Tage Garantie"}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <InfinityIcon className="size-3.5 text-emerald-action" aria-hidden="true" />
                      {isPt ? "Sem assinatura" : "Kein Abo"}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-center text-[11px] leading-relaxed text-white/65">
                  {copy.offer.currencyNote}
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
                  {copy.guarantee.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {copy.guarantee.description}
                </p>
              </div>
            </div>

            {/* 3 Mini Post-Purchase Steps */}
            <div className="grid gap-3 sm:grid-cols-3">
              {copy.postPurchase.map((step, idx) => {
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
                {isPt ? "Perguntas Frequentes" : "Häufige Fragen"}
              </h2>
              <div className="mt-6">
                <FaqAccordion items={copy.faq} />
              </div>
            </div>
          </div>
        </section>

        {/* 8. COMPACT FINAL CLOSE */}
        <section className="bg-sand px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl bg-ink px-6 py-10 text-center text-white sm:px-10">
            <h2 className="mx-auto max-w-2xl text-2xl font-extrabold leading-tight sm:text-3xl">
              {copy.finalClose.title}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-white/75 sm:text-base">
              {copy.finalClose.subtitle}
            </p>
            <div className="mt-6 flex justify-center">
              <CtaButton label={copy.finalClose.ctaLabel} href="#angebot" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surface px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-5 text-xs text-muted">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <span className="font-display text-base font-extrabold text-ink">
              Masso<span className="text-emerald-action">Pro</span>
            </span>

            <nav
              aria-label="Rechtliche Informationen"
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-medium"
            >
              <button
                type="button"
                onClick={() => setLegalDoc("datenschutz")}
                className="cursor-pointer transition-colors hover:text-ink hover:underline"
              >
                Datenschutz (DSGVO)
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc("agb")}
                className="cursor-pointer transition-colors hover:text-ink hover:underline"
              >
                AGB &amp; Widerrufsrecht
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc("kontakt")}
                className="cursor-pointer transition-colors hover:text-ink hover:underline"
              >
                Kontakt &amp; Rechtliche Hinweise
              </button>
            </nav>

            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1">
                <Lock className="size-3.5" aria-hidden="true" />
                {isPt ? "Pagamento seguro" : "Sichere Zahlung"}
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                {isPt ? "Criptografia SSL" : "SSL-verschlüsselt"}
              </span>
            </div>
          </div>

          <div className="space-y-1.5 border-t border-line/70 pt-4 text-center text-[11px] leading-relaxed text-muted/85">
            <p>
              Hinweis: Diese Website ist nicht Teil der Facebook-Website oder von Meta Platforms, Inc.
              Zudem wird diese Website in keiner Weise von Facebook oder Meta unterstützt. FACEBOOK ist eine
              eingetragene Marke von Meta Platforms, Inc.
            </p>
            <p>
              Fachlicher Hinweis (HWG/HPG): Alle Inhalte von MassoPro dienen der fachlichen Weiterbildung
              und Strukturierung von Wellness- und Massageanwendungen und stellen keine ärztliche,
              medizinische oder heilkundliche Diagnose, Beratung oder Heilzusage dar. © {COMERCIAL.year} MassoPro · Kontakt:{" "}
              <a
                href={`mailto:${COMERCIAL.supportEmail}`}
                className="underline hover:text-ink"
              >
                {COMERCIAL.supportEmail}
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* DACH Legal Modal (Datenschutz / AGB & Widerruf / Kontakt) */}
      {legalDoc ? (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalDoc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-display text-lg font-extrabold text-ink">
                {legalDoc === "datenschutz"
                  ? "Datenschutzerklärung (EU-DSGVO)"
                  : legalDoc === "agb"
                    ? "AGB & 7-Tage-Widerrufsrecht"
                    : "Kontakt & Rechtliche Hinweise"}
              </h2>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Schließen"
                className="grid size-8 cursor-pointer place-items-center rounded-lg border border-line bg-cream text-ink hover:bg-sand"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3.5 overflow-y-auto px-5 py-4 text-xs leading-relaxed text-ink/90 sm:text-sm">
              {legalDoc === "datenschutz" ? (
                <>
                  <p>
                    <strong>1. Verantwortliche Stelle &amp; Kontakt:</strong> MassoPro Digital Media ·
                    E-Mail:{" "}
                    <a href={`mailto:${COMERCIAL.supportEmail}`} className="underline">
                      {COMERCIAL.supportEmail}
                    </a>
                    . Wir verarbeiten personenbezogene Daten ausschließlich gemäß der EU-Datenschutz-Grundverordnung (DSGVO).
                  </p>
                  <p>
                    <strong>2. Zwecke der Verarbeitung (Art. 6 Abs. 1 lit. b &amp; f DSGVO):</strong>{" "}
                    Beim Kauf und der Nutzung der MassoPro Web-App verarbeiten wir Name, E-Mail-Adresse und
                    Zahlungsinformationen zur Vertragsabwicklung, Kontoeinrichtung und Bereitstellung des digitalen Zugangs.
                  </p>
                  <p>
                    <strong>3. Zahlungsabwicklung &amp; Hosting:</strong> Die Zahlungsabwicklung erfolgt
                    über unseren SSL-verschlüsselten Zahlungsdienstleister Cakto. Hosting und Authentifizierung
                    erfolgen über Vercel und Supabase (EU-Serverregion Frankfurt / eu-central-1).
                  </p>
                  <p>
                    <strong>4. Reichweitenmessung &amp; Conversion-Tracking:</strong> Zur Messung der
                    Kampagnenwirksamkeit (Meta Ads / Conversion-API) werden pseudonymisierte Ereignisse
                    (Seitenaufruf, Checkout-Start, Kauf) verarbeitet.
                  </p>
                  <p>
                    <strong>5. Ihre Rechte (Art. 15–20 DSGVO):</strong> Sie haben jederzeit das Recht auf
                    Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung sowie Datenübertragbarkeit.
                    Wenden Sie sich dazu einfach per E-Mail an{" "}
                    <a href={`mailto:${COMERCIAL.supportEmail}`} className="underline">
                      {COMERCIAL.supportEmail}
                    </a>
                    .
                  </p>
                </>
              ) : null}

              {legalDoc === "agb" ? (
                <>
                  <p>
                    <strong>1. Leistungsgegenstand:</strong> MassoPro ist eine rein digitale Praxis-Bibliothek
                    (Web-App &amp; digitale PDF-/Grafik-Downloads) mit Massageabläufen, Technik-Videos und
                    Praxis-Werkzeugen. Es erfolgt kein physischer Versand.
                  </p>
                  <p>
                    <strong>2. Einmalzahlung &amp; Sofortzugang:</strong> Alle auf dieser Seite angegebenen
                    Preise sind einmalige Endpreise ohne Abonnement und ohne automatische Verlängerung.
                    Die Zugangsdaten werden unmittelbar nach Zahlungsbestätigung per E-Mail zugestellt.
                  </p>
                  <p>
                    <strong>3. 7-Tage-Zufriedenheitsgarantie &amp; Erstattung:</strong> Sie können MassoPro
                    7 Tage lang vollständig testen. Sollten Sie nicht zufrieden sein, senden Sie innerhalb von
                    7 Tagen ab Kaufdatum eine kurze E-Mail an{" "}
                    <a href={`mailto:${COMERCIAL.supportEmail}`} className="underline">
                      {COMERCIAL.supportEmail}
                    </a>{" "}
                    (oder nutzen die Erstattungsfunktion in Ihrer Kaufbestätigung) und erhalten 100 % des
                    Kaufbetrags zurück.
                  </p>
                  <p>
                    <strong>4. Nutzungsrechte:</strong> Der Zugang ist personenbezogen für Ihre eigene
                    berufliche Praxis bestimmt. Eine gewerbliche Weiterverbreitung oder der Weiterverkauf der
                    Inhalte ist nicht gestattet.
                  </p>
                </>
              ) : null}

              {legalDoc === "kontakt" ? (
                <>
                  <p>
                    <strong>Kundenservice &amp; Support:</strong> Bei Fragen zu Ihrer Bestellung, Ihrem
                    Zugang oder zur Erstattung erreichen Sie unser Support-Team direkt unter{" "}
                    <a href={`mailto:${COMERCIAL.supportEmail}`} className="font-semibold underline">
                      {COMERCIAL.supportEmail}
                    </a>
                    . Antwortzeit in der Regel innerhalb von 24 Stunden (Mo.–Fr.).
                  </p>
                  <p>
                    <strong>Plattform &amp; Zugang:</strong> Nach Abschluss der Bestellung erhalten Sie
                    sofort Ihren persönlichen Zugangslink zu{" "}
                    <span className="font-semibold">{COMERCIAL.appUrl}</span>.
                  </p>
                  <p>
                    <strong>Fachliche &amp; rechtliche Abgrenzung (HWG / HPG):</strong> MassoPro richtet
                    sich an Wellness-Masseure, Massagefachkräfte, Körpertherapeuten und Lernende. Alle Abläufe
                    und Materialien dienen der strukturierten Wellness- und Präventionspraxis und geben keinerlei
                    medizinische Heilversprechen ab. Bei gesundheitlichen Beschwerden oder Kontraindikationen
                    ist stets ärztlicher Rat einzuholen.
                  </p>
                </>
              ) : null}
            </div>

            <div className="flex justify-end border-t border-line bg-cream/60 px-5 py-3">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="cursor-pointer rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white hover:bg-ink-soft"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Admin-only floating language switcher (never shown to regular German visitors) */}
      {adminMode ? (
        <div className="fixed right-4 bottom-4 z-50 flex items-center gap-1.5 rounded-full border border-gold/60 bg-ink px-3 py-2 text-xs font-bold text-white shadow-2xl">
          <button
            type="button"
            onClick={() => setLang((l) => (l === "de" ? "pt" : "de"))}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-ink transition-opacity hover:opacity-90"
          >
            <Languages className="size-3.5" />
            <span>{lang === "pt" ? "Admin: PT → Ver DE" : "Admin: DE → Traduzir PT"}</span>
          </button>
          <button
            type="button"
            title="Ocultar modo admin"
            onClick={() => {
              localStorage.removeItem("massopro_sales_admin");
              setAdminMode(false);
              setLang("de");
            }}
            className="grid size-6 cursor-pointer place-items-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default App;
