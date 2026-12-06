export const COMERCIAL = {
  productName: "MassoPro",
  officialBadge: "MASSOPRO",
  priceEur: 9.9,
  priceFormatted: "9,90 €",
  billingCycleLabel: "pro Monat",
  billingTerms: "Monatlich abgerechnet · jederzeit kündbar · keine Mindestlaufzeit",
  guaranteeDays: 7,
  /**
   * Zentrale Checkout-URL (Cakto).
   * Nur der CTA innerhalb der Angebotskarte verlinkt auf diese externe URL.
   * Wird nach Bestätigung des Cakto-Produkts auf den finalen Checkout-Link aktualisiert.
   */
  checkoutUrl:
    import.meta.env.VITE_CAKTO_CHECKOUT_URL ||
    "#cakto-checkout-wird-verbunden",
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
