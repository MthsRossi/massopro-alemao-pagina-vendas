export const COMERCIAL = {
  productName: "MassoPro",
  officialBadge: "MASSOPRO",
  priceEur: 9.9,
  priceFormatted: "9,90 €",
  priceUsdFormatted: "10,90 USD",
  billingCycleLabel: "einmalig",
  billingTerms: "Einmalzahlung · Lebenslanger Zugriff · Keine laufenden Kosten",
  guaranteeDays: 7,
  /**
   * Zentrale Checkout-URL (Cakto Produktion).
   * Nur der CTA innerhalb der Angebotskarte verlinkt auf diese externe URL.
   */
  checkoutUrl:
    import.meta.env.VITE_CAKTO_CHECKOUT_URL ||
    "https://pay.cakto.com.br/jgumpce",
  appUrl:
    import.meta.env.VITE_APP_URL ||
    "https://massopro-alemao-aplicativo.vercel.app",
  supportEmail: "kontakt@massopro.de",
  year: 2026,
} as const;

export function formatEuro(value: number): string {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
