import { useEffect, useRef } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Languages,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { COMERCIAL, formatEuro } from "../comercial";
import { FUNNEL_OFFERS, type FunnelOfferConfig, type FunnelStepId } from "../funnel";

const CAKTO_UPSELL_SCRIPT_SRC =
  "https://caktoscripts.nyc3.cdn.digitaloceanspaces.com/upsell.js";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function CaktoOneClickButtons({
  offer,
  onAcceptClick,
}: {
  offer: FunnelOfferConfig;
  onAcceptClick: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onAcceptRef = useRef(onAcceptClick);
  onAcceptRef.current = onAcceptClick;
  const cfg = offer.caktoOneClick;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !cfg) return;

    el.innerHTML = `
      <cakto-upsell-buttons>
        <cakto-upsell-accept
          bg-color="${escapeHtml(cfg.bgColor)}"
          text-color="${escapeHtml(cfg.textColor)}"
          upsell-accept-url="${escapeHtml(cfg.acceptUrl)}"
          offer-id="${escapeHtml(cfg.offerId)}"
          app-base-url="${escapeHtml(cfg.appBaseUrl)}"
          offer-type="${escapeHtml(cfg.offerType)}"
          upsell-reject-url="${escapeHtml(cfg.rejectUrl)}"
        >${escapeHtml(offer.acceptLabelDe)}</cakto-upsell-accept>
        <cakto-upsell-reject
          upsell-reject-url="${escapeHtml(cfg.rejectUrl)}"
        >${escapeHtml(offer.declineLabelDe)}</cakto-upsell-reject>
      </cakto-upsell-buttons>
    `;

    const acceptNode = el.querySelector("cakto-upsell-accept");
    const handleClick = () => onAcceptRef.current();
    acceptNode?.addEventListener("click", handleClick);

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${CAKTO_UPSELL_SCRIPT_SRC}"]`
    );
    if (!existing) {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.src = CAKTO_UPSELL_SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }

    return () => {
      acceptNode?.removeEventListener("click", handleClick);
    };
  }, [cfg, offer.acceptLabelDe, offer.declineLabelDe]);

  return <div ref={containerRef} className="cakto-oneclick-slot mt-6" />;
}

interface FunnelPageProps {
  stepId: FunnelStepId;
  adminMode: boolean;
  isPt: boolean;
  onToggleLang: () => void;
}

export function FunnelPage({
  stepId,
  adminMode,
  isPt,
  onToggleLang,
}: FunnelPageProps) {
  const offer = FUNNEL_OFFERS[stepId];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const nt = (window as unknown as {
      NexusTrack?: { track?: (ev: string, data?: Record<string, unknown>) => void };
    }).NexusTrack;
    nt?.track?.("ViewContent", {
      funnel_step: stepId,
      content_name: offer.solutionNameDe,
      value: offer.priceEur,
      currency: "EUR",
    });
  }, [stepId, offer.solutionNameDe, offer.priceEur]);

  function handleAcceptClick() {
    const nt = (window as unknown as {
      NexusTrack?: { track?: (ev: string, data?: Record<string, unknown>) => void };
    }).NexusTrack;
    nt?.track?.("InitiateCheckout", {
      funnel_step: stepId,
      content_name: offer.solutionNameDe,
      value: offer.priceEur,
      currency: "EUR",
    });
  }

  const savings = Math.max(0, offer.anchorTotalEur - offer.priceEur);
  const discountPct = Math.round((savings / offer.anchorTotalEur) * 100);

  return (
    <div className="min-h-screen bg-cream text-ink antialiased">
      {/* Pre-Headline Anxiety Relief Warning Bar */}
      <div className="bg-amber-950 px-4 py-2.5 text-center text-xs font-bold tracking-wide text-amber-100">
        <span className="inline-flex items-center justify-center gap-2">
          <AlertTriangle className="size-4 shrink-0 text-amber-400" aria-hidden="true" />
          <span>{isPt ? offer.preHeadlinePt : offer.preHeadlineDe}</span>
        </span>
      </div>

      {/* Progress Stepper */}
      <div className="border-b border-line bg-surface px-4 py-3">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 text-[11px] font-bold sm:text-xs">
          <span className="inline-flex items-center gap-1.5 text-emerald-action">
            <CheckCircle2 className="size-4" />
            <span>{isPt ? "1. MassoPro Confirmado" : "1. MassoPro bestätigt"}</span>
          </span>
          <span className="h-px flex-1 bg-line" />
          <span
            className={`inline-flex items-center gap-1.5 ${
              offer.stepNumber === 2 ? "text-ink" : "text-emerald-action"
            }`}
          >
            <span
              className={`grid size-5 place-items-center rounded-full text-[10px] font-extrabold ${
                offer.stepNumber === 2
                  ? "bg-emerald-action text-white"
                  : "bg-emerald-tint text-emerald-action"
              }`}
            >
              2
            </span>
            <span>{isPt ? "2. Upgrade Clínico" : "2. Praxis-Upgrade"}</span>
          </span>
          <span className="h-px flex-1 bg-line" />
          <span
            className={`inline-flex items-center gap-1.5 ${
              offer.stepNumber === 3 ? "text-ink" : "text-muted"
            }`}
          >
            <span
              className={`grid size-5 place-items-center rounded-full text-[10px] font-extrabold ${
                offer.stepNumber === 3
                  ? "bg-emerald-action text-white"
                  : "bg-sand text-muted"
              }`}
            >
              3
            </span>
            <span>{isPt ? "3. Crescimento & Acesso" : "3. Wachstum & Zugang"}</span>
          </span>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        {/* BLOCK 1: ANXIETY RELIEF */}
        <section className="rounded-2xl border border-emerald-action/25 bg-emerald-tint/60 p-5 sm:p-6">
          <div className="flex items-start gap-3.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-emerald-action text-white">
              <CheckCircle2 className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-extrabold tracking-widest text-emerald-action uppercase">
                {isPt ? offer.badgePt : offer.badgeDe}
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-ink sm:text-xl">
                {isPt ? offer.reliefTitlePt : offer.reliefTitleDe}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {isPt ? offer.reliefBodyPt : offer.reliefBodyDe}
              </p>
            </div>
          </div>
        </section>

        {/* HEADLINE + PRODUCT MOCKUP */}
        <section className="mt-8 text-center">
          <h1 className="text-2xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl">
            {isPt ? offer.headlinePt : offer.headlineDe}
          </h1>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {isPt ? offer.subheadlinePt : offer.subheadlineDe}
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-sm">
            <img
              src={offer.coverImage}
              alt={offer.coverAltDe}
              className="aspect-4/3 w-full rounded-xl object-cover"
              loading="eager"
            />
          </div>
        </section>

        {/* BLOCK 2 & 3: BRIGHT FUTURE + DIMENSIONALIZED PROBLEM */}
        <section className="mt-8 space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="space-y-3 text-sm leading-relaxed text-ink/90 sm:text-base">
            {(isPt ? offer.futureBlockPt : offer.futureBlockDe).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="border-t border-line pt-5">
            <h2 className="text-lg font-extrabold text-ink sm:text-xl">
              {isPt ? offer.problemTitlePt : offer.problemTitleDe}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
              {(isPt ? offer.problemParagraphsPt : offer.problemParagraphsDe).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* BLOCK 4: SOLUTION + VALUE STACK */}
        <section className="mt-8 rounded-2xl border-2 border-emerald-action/30 bg-surface p-6 shadow-md sm:p-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-tint px-3.5 py-1 text-[11px] font-extrabold tracking-widest text-emerald-action uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {isPt ? "O QUE VOCÊ RECEBE IMEDIATAMENTE" : "SOFORT IN DEINER MASSOPRO-APP + ALS PDF"}
            </span>
            <h2 className="mt-3 text-xl font-extrabold text-ink sm:text-2xl">
              {isPt ? offer.solutionNamePt : offer.solutionNameDe}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {isPt ? offer.solutionIntroPt : offer.solutionIntroDe}
            </p>
          </div>

          <div className="mt-6 divide-y divide-line/80 rounded-xl border border-line bg-cream/60">
            {offer.items.map((item) => (
              <div
                key={item.title}
                className="flex items-start justify-between gap-4 p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-emerald-action text-white">
                    <Check className="size-3.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink sm:text-base">
                      {isPt ? item.titlePt : item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted sm:text-sm">
                      {isPt ? item.detailPt : item.detail}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-bold text-muted line-through sm:text-sm">
                  {formatEuro(item.valueEur)}
                </span>
              </div>
            ))}
          </div>

          {/* BLOCK 5: CLOSING / PRICE ANCHOR / CTA / DECLINE */}
          <div className="mt-7 rounded-2xl bg-gradient-to-b from-emerald-tint/70 to-cream p-6 text-center border border-emerald-action/20">
            <p className="text-xs font-bold tracking-wider text-muted uppercase">
              {isPt ? "Valor individual somado:" : "Regulärer Einzelwert:"}{" "}
              <span className="line-through">{formatEuro(offer.anchorTotalEur)}</span>
            </p>
            <div className="mt-2 flex items-baseline justify-center gap-2">
              <span className="font-display text-4xl font-extrabold tracking-tight text-emerald-action sm:text-5xl">
                {offer.priceEurFormatted}
              </span>
              <span className="text-sm font-bold text-muted">
                {isPt ? "pagamento único" : "einmalig"}
              </span>
            </div>
            <p className="mt-1 text-xs font-semibold text-emerald-action">
              {isPt
                ? `Economia imediata de ${formatEuro(savings)} (${discountPct}% OFF · cobrança internacional ${offer.priceUsdFormatted})`
                : `Du sparst sofort ${formatEuro(savings)} (${discountPct} % Rabatt · Abrechnung ${offer.priceUsdFormatted})`}
            </p>

            {/* Cakto 1-Click Official Web Components OR Direct Cakto Checkout Fallback */}
            {offer.caktoOneClick ? (
              <CaktoOneClickButtons
                key={offer.id}
                offer={offer}
                onAcceptClick={handleAcceptClick}
              />
            ) : (
              <div className="mt-6 space-y-3">
                <a
                  href={offer.checkoutUrl}
                  onClick={handleAcceptClick}
                  className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-action px-6 py-4 font-display text-base font-extrabold text-white shadow-lg shadow-emerald-action/25 transition-all hover:bg-emerald-hover sm:text-lg"
                >
                  <span>{isPt ? offer.acceptLabelPt : offer.acceptLabelDe}</span>
                  <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={offer.declineHref + (adminMode && isPt ? "?admin=pt" : "")}
                  className="inline-block py-2 text-xs font-medium text-muted underline decoration-muted/50 underline-offset-4 transition-colors hover:text-ink sm:text-sm"
                >
                  {isPt ? offer.declineLabelPt : offer.declineLabelDe}
                </a>
              </div>
            )}

            <p className="mx-auto mt-5 max-w-lg text-xs leading-relaxed text-muted">
              {isPt ? offer.scarcityReasonPt : offer.scarcityReasonDe}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-line/70 pt-4 text-xs font-semibold text-ink/80">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-emerald-action" />
                {isPt ? offer.guaranteePt : offer.guaranteeDe}
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surface px-4 py-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-3 text-xs text-muted sm:flex-row">
          <span className="font-display text-base font-extrabold text-ink">
            Masso<span className="text-emerald-action">Pro</span>
          </span>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="size-3.5" aria-hidden="true" />
              SSL-verschlüsselt
            </span>
            <span>© {COMERCIAL.year} MassoPro</span>
          </div>
        </div>
      </footer>

      {adminMode ? (
        <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2">
          <div className="flex flex-wrap justify-end gap-1 rounded-xl border border-line bg-surface/95 p-1.5 shadow-lg backdrop-blur">
            {(["upsell-1", "downsell-1", "upsell-2", "downsell-2"] as FunnelStepId[]).map((s) => (
              <a
                key={s}
                href={`/${s}?admin=pt`}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                  s === stepId
                    ? "bg-emerald-action text-white"
                    : "text-muted hover:bg-sand hover:text-ink"
                }`}
              >
                {s}
              </a>
            ))}
            <a
              href="/danke?admin=pt"
              className="rounded-lg px-2.5 py-1 text-[11px] font-bold text-muted hover:bg-sand hover:text-ink"
            >
              danke
            </a>
          </div>
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-bold text-white shadow-lg"
          >
            <Languages className="size-3.5" />
            <span>{isPt ? "PT (Admin) → DE" : "DE → PT (Admin)"}</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
