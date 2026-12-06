export interface ValueStackItem {
  title: string;
  detail: string;
  valueEur: number;
  isBonus?: boolean;
}

export interface SecretItem {
  number: string;
  tag: string;
  falseBelief: string;
  newTruth: string;
  explanation: string;
}

export interface PreviewScreen {
  id: string;
  src: string;
  title: string;
  category: string;
  duration: string;
  caption: string;
}

export interface BonusItem {
  id: string;
  number: string;
  title: string;
  valueEur: number;
  description: string;
  practicalGain: string;
  imgBase: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CONTENT = {
  topBar: "EINMALZAHLUNG · LEBENSLANGER ZUGRIFF · ALLE 4 PRAXIS-BONI INKLUSIVE",

  hero: {
    badge: "MASSOPRO · DIGITALE PRAXIS-BIBLIOTHEK",
    headlineStart: "Über 150 sofort einsetzbare",
    headlineHighlight: "Massageabläufe",
    headlineEnd: "für sichere Behandlungen ohne Improvisation",
    subheadline:
      "Wähle Körperregion oder Therapieziel in der MassoPro-App und folge Schritt für Schritt einem geprüften Protokoll auf Smartphone, Tablet oder Laptop.",
    ctaLabel: "Einblick in die App ansehen",
    ctaHref: "#vorschau",
    quickPills: [
      { label: "260 Protokolle in 10 Kategorien", key: "protocols" },
      { label: "16 deutsche Videokurse", key: "videos" },
      { label: "4 interaktive Praxis-Boni", key: "bonuses" },
      { label: "Einmalzahlung · kein Abo", key: "lifetime" },
    ],
    bullets: [
      "In 15 Sekunden den passenden Ablauf für jeden Termin finden.",
      "Jeder Ablauf enthält Ziel, Öle, Minuten pro Zone und exakte Griffe.",
      "Klare Indikationen und Kontraindikationen schützen dich vor Fehlern.",
    ],
  },

  secrets: {
    eyebrow: "WARUM MASSOPRO SO SCHNELL WIRKT",
    title: "Schluss mit Rätselraten, Standardgriffen und langer Vorbereitung",
    items: [
      {
        number: "01",
        tag: "Mehr Vielfalt",
        falseBelief: "Für neue Behandlungen braucht man teure Seminare.",
        newTruth: "10 Fachkategorien erweitern dein Angebot noch heute.",
        explanation:
          "Von Entspannung und Sport bis Lymphdrainage, Schwangerschaft und Postoperativ: Alles sofort abrufbar.",
      },
      {
        number: "02",
        tag: "Null Zeitverlust",
        falseBelief: "Individuelle Sitzungen kosten viel Vorbereitung.",
        newTruth: "Sofort-Filter nach Region, Ziel, Dauer & Zielgruppe.",
        explanation:
          "Finde in Sekunden den optimalen Ablauf und speichere deine Favoriten synchron auf allen Geräten.",
      },
      {
        number: "03",
        tag: "Volle Sicherheit",
        falseBelief: "Digitale Vorlagen helfen nicht direkt an der Liege.",
        newTruth: "Klare Schritt-für-Schritt-Struktur für den Praxisalltag.",
        explanation:
          "Jedes Protokoll listet Hilfsmittel, Grifffolge, Druckhinweise sowie klare Kontraindikationen.",
      },
    ] as SecretItem[],
  },

  previews: {
    eyebrow: "ECHTER EINBLICK IN DIE APP",
    title: "So übersichtlich arbeitest du mit jedem Ablauf",
    subtitle:
      "Klicke auf eine Vorschau zum Vergrößern. Kein Suchen in langen PDFs, sondern klare Phasen direkt auf dem Bildschirm.",
    screens: [
      {
        id: "m1",
        src: "/img/material-1.webp",
        title: "Ablauf 12: Entspannende Rückenmassage",
        category: "Entspannung",
        duration: "45 Min.",
        caption: "4 getaktete Phasen von Waden bis Rücken und Schultern.",
      },
      {
        id: "m2",
        src: "/img/material-2.webp",
        title: "Ablauf 27: Nacken und Schultern",
        category: "Therapeutisch",
        duration: "30 Min.",
        caption: "Gezielte Lösung für Trapezmuskel, Nacken und Hinterkopf.",
      },
      {
        id: "m3",
        src: "/img/material-3.webp",
        title: "Ablauf 58: Lymphdrainage der Beine",
        category: "Lymphdrainage",
        duration: "40 Min.",
        caption: "Strukturierte Drainage vom Öffnen der Lymphknoten bis zum Abschluss.",
      },
      {
        id: "m4",
        src: "/img/material-4.webp",
        title: "Ablauf 93: Kopf- und Gesichtsmassage",
        category: "Entspannung",
        duration: "25 Min.",
        caption: "Kompakter Entspannungsablauf für Kopfhaut, Stirn und Schläfen.",
      },
    ] as PreviewScreen[],
    categories: [
      { name: "Entspannung", count: "24+" },
      { name: "Therapeutisch", count: "24+" },
      { name: "Sportmassage", count: "24+" },
      { name: "Lymphdrainage", count: "24+" },
      { name: "Myofaszial", count: "24+" },
      { name: "Schwangere", count: "24+" },
      { name: "Senioren", count: "24+" },
      { name: "Kurzmassage", count: "24+" },
      { name: "Hausbesuch", count: "24+" },
      { name: "Postoperativ", count: "24+" },
    ],
  },

  mechanism: {
    eyebrow: "ALLES IN EINER APP",
    title: "Ein verlässliches System für jede Behandlungssituation",
    steps: [
      {
        num: "1",
        title: "Ziel, Dauer & Schwierigkeitsgrad",
        description: "Auf einen Blick siehst du Fokus, Region, Zielgruppe und Zeitrahmen.",
      },
      {
        num: "2",
        title: "Öle & Hilfsmittel griffbereit",
        description: "Klare Checkliste vor dem Termin ohne vergessene Lagerungskissen.",
      },
      {
        num: "3",
        title: "Schritt-für-Schritt-Griffe + 16 deutsche Videos",
        description: "Logische Griff-Reihenfolge plus 16 Praxis-Videokurse auf Deutsch.",
      },
      {
        num: "4",
        title: "Indikationen & Kontraindikationen",
        description: "Sicheres Arbeiten bei Schwangeren, Senioren und nach Operationen.",
      },
    ],
    ctaLabel: "Jetzt Angebot & alle 4 Boni ansehen",
  },

  bonuses: {
    eyebrow: "4 INTERAKTIVE PRAXIS-BONI INKLUSIVE",
    title: "Direkt in deiner MassoPro-App freigeschaltet",
    items: [
      {
        id: "anamnese",
        number: "BONUS 1",
        title: "Digitale Anamnese-Checkliste",
        valueEur: 9.9,
        description: "Kunden-Vorgeschichte, Schmerzlevel & Kontraindikationen direkt in der App speichern.",
        practicalGain: "Sicherer Ersttermin auf Profi-Niveau",
        imgBase: "bonus-anamnesis",
      },
      {
        id: "planer",
        number: "BONUS 2",
        title: "Interaktiver Behandlungsplaner",
        valueEur: 12.9,
        description: "Termine, zugeordnete Abläufe und Folgesitzungen übersichtlich verwalten.",
        practicalGain: "Mehr Stammkunden & Folgebuchungen",
        imgBase: "bonus-organizador",
      },
      {
        id: "extra-ablaeufe",
        number: "BONUS 3",
        title: "+20 Bonus-Massageabläufe",
        valueEur: 14.9,
        description: "Spezialprotokolle für Hausbesuche und Kurzmassagen (40 Bonus-Abläufe im System).",
        practicalGain: "Sofort bereit für Sonderwünsche",
        imgBase: "bonus-bono",
      },
      {
        id: "pakete-preise",
        number: "BONUS 4",
        title: "Leitfaden Pakete & Preis-Rechner",
        valueEur: 19.9,
        description: "Interaktiver Margen-Rechner für 4er-, 8er- und 12er-Behandlungspakete.",
        practicalGain: "Höherer Umsatz pro Klient",
        imgBase: "bonus-guia",
      },
    ] as BonusItem[],
  },

  offer: {
    eyebrow: "DEIN KOMPLETTPAKET HEUTE",
    title: "Alles sofort freigeschaltet für eine einzige Einmalzahlung",
    stackItems: [
      {
        title: "MassoPro-Bibliothek (+150 Kern-Abläufe, aktuell 220)",
        detail: "10 Fachkategorien mit Griffen, Zeiten, Ölen & Kontraindikationen",
        valueEur: 39.0,
      },
      {
        title: "Exklusive MassoPro Web-App + Cloud-Favoriten",
        detail: "Smartphone, Tablet & PC inklusive zukünftiger Updates",
        valueEur: 19.0,
      },
      {
        title: "16 praxisnahe Technik-Videokurse auf Deutsch",
        detail: "Filterbar nach Kategorie und Länge direkt in der App",
        valueEur: 29.0,
      },
      {
        title: "Bonus 1: Digitale Anamnese-Checkliste",
        detail: "Speicherbar & druckbar direkt im Konto",
        valueEur: 9.9,
        isBonus: true,
      },
      {
        title: "Bonus 2: Interaktiver Behandlungsplaner",
        detail: "Termine, Protokolle & Notizen an einem Ort",
        valueEur: 12.9,
        isBonus: true,
      },
      {
        title: "Bonus 3: +20 Bonus-Massageabläufe",
        detail: "Hausbesuch & Express-Protokolle inklusive",
        valueEur: 14.9,
        isBonus: true,
      },
      {
        title: "Bonus 4: Pakete & Preise + Margen-Rechner",
        detail: "Fertige Struktur für lukrative Paketpreise",
        valueEur: 19.9,
        isBonus: true,
      },
    ] as ValueStackItem[],
    cardBadge: "VOLLER ZUGRIFF · EINMALZAHLUNG",
    cardHighlights: [
      "260 Massageabläufe in 10 Fachkategorien",
      "16 deutsche Technik-Videokurse",
      "Alle 4 interaktiven Praxis-Boni inklusive",
      "Lebenslanger Zugriff · kein Abo · alle Updates",
    ],
    ctaLabel: "Jetzt lebenslangen Zugang sichern",
    currencyNote:
      "* Internationale Abrechnung über Cakto in USD (10,90 USD, entspricht ca. 9,90 €). Einmalzahlung, kein Abo.",
  },

  guarantee: {
    title: "7 Tage Geld-zurück-Garantie ohne Wenn und Aber",
    description:
      "Teste MassoPro eine volle Woche risikofrei in deiner Praxis. Wenn du nicht begeistert bist, erstatten wir dir den vollen Betrag ohne Rückfragen.",
  },

  postPurchase: [
    { num: "1", title: "Sicher bezahlen", detail: "SSL-Checkout mit Karte oder PayPal" },
    { num: "2", title: "E-Mail öffnen", detail: "Automatischer Zugangslink in 2 Min." },
    { num: "3", title: "Sofort starten", detail: "Passwort setzen & ersten Ablauf nutzen" },
  ],

  faq: [
    {
      question: "Ist das wirklich eine Einmalzahlung ohne Abo?",
      answer:
        "Ja. Du zahlst einmalig 10,90 USD (ca. 9,90 €) und erhältst dauerhaften Zugriff auf alle 260 Abläufe, 16 deutschen Videokurse und alle 4 Boni ohne laufende Kosten.",
    },
    {
      question: "Wie erhalte ich meinen Zugang zur App?",
      answer:
        "Direkt nach Bestätigung deiner Zahlung wird dein Konto automatisch erstellt und du bekommst deinen Zugangslink per E-Mail, um dein Passwort festzulegen.",
    },
    {
      question: "Funktioniert MassoPro auf Smartphone, Tablet und PC?",
      answer:
        "Ja. Die Web-App passt sich jedem Bildschirm an und synchronisiert deine Favoriten, Anamnesen und Terminplanungen automatisch in deinem Konto.",
    },
    {
      question: "Ist das Material auch für Einsteiger geeignet?",
      answer:
        "Ja. Jeder Ablauf ist nach Schwierigkeitsgrad markiert und führt dich Schritt für Schritt durch Lagerung, Griffe, Zeiten und Kontraindikationen.",
    },
    {
      question: "Was passiert, wenn mir MassoPro doch nicht gefällt?",
      answer:
        "Du bist 7 Tage lang vollständig abgesichert. Eine kurze Nachricht genügt und du erhältst 100 % deines Geldes zurück.",
    },
  ] as FaqItem[],

  finalClose: {
    title: "Mehr Vielfalt. Null Improvisation. Zufriedenere Stammkunden.",
    subtitle: "Hol dir jetzt lebenslangen Zugriff auf MassoPro inklusive aller 4 Praxis-Boni.",
    ctaLabel: "Jetzt Zugang sichern",
  },
};
