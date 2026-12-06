import { ArrowLeft, CheckCircle2, ExternalLink, Lock, Mail, ShieldCheck } from "lucide-react";
import { COMERCIAL } from "../comercial";

export function ThankYouPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <main className="flex flex-1 items-center justify-center px-4 py-14 sm:px-6">
        <div className="mx-auto w-full max-w-xl text-center">
          <div className="mx-auto grid size-20 place-items-center rounded-full bg-emerald-tint text-emerald-action">
            <CheckCircle2 className="size-10" aria-hidden="true" />
          </div>

          <h1 className="mt-7 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Vielen Dank für dein Vertrauen!
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Deine Bestellung für MassoPro wurde erfolgreich bestätigt. Dein persönlicher Zugang wird jetzt automatisch eingerichtet.
          </p>

          <div className="mt-8 space-y-5 rounded-2xl border border-line bg-surface p-6 text-left shadow-sm sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-tint text-emerald-action">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-ink">1. Prüfe dein E-Mail-Postfach</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  In wenigen Minuten erhältst du deinen Einladungslink an die beim Kauf angegebene E-Mail-Adresse. Schaue bitte auch kurz im Spam- oder Werbeordner nach.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-line/70 pt-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-tint text-emerald-action">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-ink">2. Passwort festlegen und sofort starten</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Über den Link in deiner E-Mail vergibst du dein eigenes Passwort und öffnest direkt alle 260 Massageabläufe, 16 Videokurse, alle 4 Praxis-Boni sowie deine gebuchten Pro-Erweiterungen (Visueller Atlas, DSGVO-Formulare, 120 Vorlagen &amp; Social-Media-Kit).
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={COMERCIAL.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-action px-6 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-emerald-hover sm:w-auto"
            >
              <span>Zur MassoPro-App</span>
              <ExternalLink className="size-4" aria-hidden="true" />
            </a>
            <a
              href="/"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface px-6 py-3 font-display text-sm font-bold text-ink transition-colors hover:bg-sand sm:w-auto"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Zur Startseite</span>
            </a>
          </div>
        </div>
      </main>

      <footer className="border-t border-line bg-surface px-4 py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-xs text-muted sm:flex-row">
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
    </div>
  );
}
