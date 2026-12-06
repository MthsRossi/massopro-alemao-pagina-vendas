export interface ValueStackItem {
  title: string;
  detail: string;
  valueEur: number;
  isBonus?: boolean;
}

export interface SecretItem {
  number: string;
  beliefType: string;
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
  hero: {
    badge: "MASSOPRO",
    headline: "Über 150 sofort einsetzbare Massageabläufe für professionelle Behandlungen ohne Improvisation",
    subheadline:
      "Öffne die MassoPro-App auf Smartphone, Tablet oder Laptop, wähle Körperregion oder Therapieziel und arbeite Schritt für Schritt nach klaren, praxiserprobten Protokollen.",
    ctaLabel: "Einblick in die App ansehen",
    ctaHref: "#vorschau",
    bullets: [
      "Behandle jeden Kunden souverän, selbst wenn zwischen zwei Terminen nur fünf Minuten bleiben.",
      "Jeder Ablauf bündelt Ziel, benötigte Öle, Minutenangaben pro Zone und exakte Griff-Reihenfolge auf einer Seite.",
      "Erkenne Indikationen und Kontraindikationen vor dem ersten Griff, besonders bei Schwangeren, Senioren und nach Operationen.",
    ],
    trustStrip: [
      "260 Protokolle in 10 Kategorien",
      "16 Technik-Videokurse inklusive",
      "App für Smartphone, Tablet & PC",
      "Einmalzahlung · Lebenslanger Zugriff",
    ],
  },

  pain: {
    title: "Professionelle Massagen vorzubereiten muss kein täglicher Zeitfresser sein.",
    chips: [
      "Immer wieder dieselben Handgriffe",
      "Unsicherheit bei neuen Beschwerden",
      "Langes Suchen nach guten Protokollen",
      "Unklare Grenzen bei Risikokunden",
      "Keine Struktur für Behandlungspakete",
      "Vorbereitung frisst den Feierabend",
    ],
    bridge:
      "Wer Stammkunden gewinnt und Folgepakete verkauft, arbeitet mit einem klaren, praxiserprobten Ablaufsystem statt aus dem Bauch heraus.",
  },

  story: {
    eyebrow: "WARUM MASSOPRO ENTSTAND",
    title: "In der Ausbildung lernt man einzelne Griffe. Auf der Liege braucht man ganze Behandlungen.",
    paragraphs: [
      "Fast jede Massagefachkraft kennt diesen stillen Moment kurz bevor der nächste Klient den Raum betritt: Im Kalender steht ein Läufer mit verhärteter Wade, eine Schwangere im siebten Monat oder ein Büroangestellter mit chronischen Nackenblockaden. Du beherrschst dein Handwerk, aber plötzlich fragst du dich: Welche Reihenfolge bringt hier den besten Effekt in genau 45 Minuten? Und worauf muss ich heute besonders achten?",
      "Die meisten Therapeuten reagieren auf genau zwei Arten: Entweder sie greifen aus Zeitdruck immer wieder auf denselben Standard-Ablauf zurück, oder sie verbringen ganze Abende damit, Skripte, Fachbücher und verstreute Notizen zusammenzusuchen.",
      "Genau aus diesem Alltag entstand MassoPro. Keine theoretische Textwüste, die im Regal verstaubt, sondern eine digitale Praxis-Bibliothek mit über 150 sofort abrufbaren Kern-Protokollen (aktuell bereits 260 vollständige Abläufe in der App), 16 Technik-Videokursen und den wichtigsten Praxistools für Anamnese, Terminplanung und Preisgestaltung. Einmal gesucht, direkt auf der Liege angewendet.",
    ],
    highlightQuote:
      "Du musst nicht noch ein teures Wochenend-Seminar buchen, um dein Behandlungsangebot spürbar zu erweitern. Du brauchst ein verlässliches System in deiner Tasche.",
  },

  secrets: {
    eyebrow: "DIE 3 DENKFEHLER IN DER MASSAGEPRAXIS",
    title: "Was wirklich den Unterschied zwischen gelegentlichen Terminen und treuen Stammkunden macht",
    subtitle:
      "Drei typische Annahmen, die Therapeuten Zeit und Umsatz kosten, und wie das MassoPro-System sie sofort auflöst.",
    items: [
      {
        number: "01",
        beliefType: "Das System",
        falseBelief: "Für mehr Massagevielfalt braucht man ständig neue, teure Fortbildungen.",
        newTruth: "Strukturierte Protokolle vervielfachen deine Technik schon heute.",
        explanation:
          "Viele hervorragende Techniken kennst du längst, doch ohne klaren Behandlungsbogen nutzt du nur einen Bruchteil davon. Mit 10 klar getrennten Fachkategorien von Entspannung bis Postoperativ erweiterst du dein Angebot sofort und planbar.",
      },
      {
        number: "02",
        beliefType: "Die Zeit",
        falseBelief: "Individuelle Behandlungen erfordern viel Vorbereitung zwischen den Terminen.",
        newTruth: "In 15 Sekunden findest du den passenden Ablauf für jeden Klienten.",
        explanation:
          "Statt Ordner zu wälzen, filterst du in der MassoPro-App nach Körperregion, Beschwerdebild, Dauer (von 15 bis über 60 Minuten) oder Zielgruppe und speicherst deine meistgenutzten Favoriten in deinem persönlichen Konto.",
      },
      {
        number: "03",
        beliefType: "Die Sicherheit",
        falseBelief: "Digitale Anleitungen sind zu theoretisch für die echte Arbeit an der Liege.",
        newTruth: "Jedes Protokoll ist für den schnellen Blick im Praxisalltag gebaut.",
        explanation:
          "Klare Minutenangaben pro Phase, Material- und Öl-Checkliste, Schritt-für-Schritt-Grifftechniken sowie eindeutige Indikationen und Kontraindikationen geben dir Ruhe und Sicherheit bei jedem Termin.",
      },
    ] as SecretItem[],
  },

  previews: {
    eyebrow: "EINBLICK IN DIE APP",
    title: "So klar sieht ein Behandlungsablauf in MassoPro aus",
    subtitle:
      "Kein Suchen in langen PDFs. Jeder Ablauf ist übersichtlich gegliedert, sodass du Dauer, Körperregion und Grifffolge auf einen Blick erfassen kannst.",
    screens: [
      {
        id: "m1",
        src: "/img/material-1.webp",
        title: "Ablauf 12: Entspannende Rückenmassage",
        category: "Entspannung",
        duration: "45 Min.",
        caption: "4 zeitlich getaktete Phasen von den Waden bis zu Rücken und Schultern.",
      },
      {
        id: "m2",
        src: "/img/material-2.webp",
        title: "Ablauf 27: Nacken und Schultern",
        category: "Therapeutisch",
        duration: "30 Min.",
        caption: "Gezielte Entlastung für Trapezmuskel, seitlichen Nacken und Hinterkopf.",
      },
      {
        id: "m3",
        src: "/img/material-3.webp",
        title: "Ablauf 58: Lymphdrainage der Beine",
        category: "Lymphdrainage",
        duration: "40 Min.",
        caption: "Saubere Reihenfolge vom Öffnen der Lymphknoten bis zum sanften Abschluss.",
      },
      {
        id: "m4",
        src: "/img/material-4.webp",
        title: "Ablauf 93: Kopf- und Gesichtsmassage",
        category: "Entspannung",
        duration: "25 Min.",
        caption: "Kompakter Entspannungsablauf für Kopfhaut, Stirn, Schläfen und Gesicht.",
      },
    ] as PreviewScreen[],
  },

  mechanism: {
    eyebrow: "DER MASSOPRO-STANDARD",
    title: "Ein vollständiges Protokoll für jede Behandlungssituation",
    subtitle:
      "Auf jedem Bildschirm übersichtlich lesbar. Jeder einzelne Ablauf in deiner Bibliothek folgt derselben verlässlichen Praxis-Anatomie.",
    steps: [
      {
        num: "1",
        title: "Behandlungsziel und Zeitrahmen",
        description:
          "Du siehst sofort Therapieziel, Körperregion, Zielgruppe, Schwierigkeitsgrad und Gesamtdauer der Sitzung.",
      },
      {
        num: "2",
        title: "Öle und Hilfsmittel auf einen Blick",
        description:
          "Vor dem Eintreffen des Kunden weißt du genau, welche Öle, Lagerungskissen oder Tücher bereitliegen sollten.",
      },
      {
        num: "3",
        title: "Schritt-für-Schritt-Grifftechniken",
        description:
          "Logisch aufgebaute Phasen mit klarem Druck, Tempo und fließenden Übergängen für ein spürbar besseres Ergebnis.",
      },
      {
        num: "4",
        title: "Indikationen und Kontraindikationen",
        description:
          "Klare Sicherheitshinweise helfen dir, Risikofaktoren frühzeitig zu erkennen und Griffe fachgerecht anzupassen.",
      },
    ],
    ctaLabel: "Jetzt Angebot und alle Boni ansehen",
  },

  categories: {
    title: "10 Fachkategorien und 16 Videokurse an einem Ort",
    subtitle:
      "Vom entspannenden Feierabend-Termin bis zur gezielten Sport- oder Lymphbehandlung: Alle Abläufe sind sauber kategorisiert und sofort durchsuchbar.",
    items: [
      {
        name: "Entspannungsmassage",
        detail: "Ganzheitliche Abläufe gegen Alltagsstress, innere Unruhe und mentale Erschöpfung.",
      },
      {
        name: "Therapeutische Massage",
        detail: "Gezielte Protokolle bei chronischen Rücken-, Nacken- und Muskelverspannungen.",
      },
      {
        name: "Sportmassage",
        detail: "Aktivierung vor dem Wettkampf, Regeneration nach Belastung und Verletzungsprophylaxe.",
      },
      {
        name: "Lymphdrainage",
        detail: "Sanfte Grifffolgen bei Wassereinlagerungen, schweren Beinen und zur Gewebeentlastung.",
      },
      {
        name: "Myofasziale Massage",
        detail: "Tiefgehende Arbeit an Faszienketten und hartnäckigen Triggerpunkten nach Region.",
      },
      {
        name: "Massage für Schwangere",
        detail: "Sichere Seitenlagerung, angepasster Druck und gezielte Entlastung für Rücken und Beine.",
      },
      {
        name: "Massage für Senioren",
        detail: "Behutsame, durchblutungsfördernde Abläufe für Beweglichkeit und Wohlbefinden im Alter.",
      },
      {
        name: "Kurzmassage (Express)",
        detail: "Wirkungsvolle 15- bis 20-Minuten-Einheiten für Büro, Events oder kleine Pausen.",
      },
      {
        name: "Hausbesuch-Protokolle",
        detail: "Praxisnahe Abläufe speziell optimiert für die mobile Massage mit tragbarer Liege.",
      },
      {
        name: "Postoperative Begleitung",
        detail: "Sehr sanfte, strukturierte Nachsorge-Abläufe mit klaren Kontraindikationshinweisen.",
      },
    ],
  },

  audience: {
    title: "Für wen MassoPro entwickelt wurde",
    subtitle:
      "Ob du deine eigene Praxis führst, im Spa arbeitest oder am Anfang deiner Laufbahn stehst: Struktur zahlt sich ab der ersten Sitzung aus.",
    profiles: [
      {
        title: "Selbstständige Massagetherapeuten",
        gain: "Erweitere deine Behandlungskarte ohne endlose Vorbereitungszeit und steigere die Wiederkaufrate.",
      },
      {
        title: "Spa- und Wellness-Fachkräfte",
        gain: "Biete Stammgästen abwechslungsreiche Rituale statt immer derselben Standard-Massage.",
      },
      {
        title: "Physio- und Körpertherapeuten",
        gain: "Nutze schnelle Nachschlage-Protokolle nach Körperregion, Beschwerdebild und Zielgruppe.",
      },
      {
        title: "Mobile Masseure im Hausbesuch",
        gain: "Greife unterwegs direkt auf dem Smartphone auf fertige Abläufe und Material-Checklisten zu.",
      },
      {
        title: "Kosmetiker mit Körperbehandlungen",
        gain: "Integriere hochwertige Entspannungs-, Gesichts- und Lymphabläufe in dein bestehendes Angebot.",
      },
      {
        title: "Massage-Auszubildende & Einsteiger",
        gain: "Gewinne von Beginn an Sicherheit durch klare Schritt-für-Schritt-Strukturen und Videokurse.",
      },
    ],
  },

  bonuses: {
    eyebrow: "4 PRAXIS-BONI INKLUSIVE",
    title: "Direkt in deiner MassoPro-App freigeschaltet",
    subtitle:
      "Zusätzlich zur kompletten Ablauf- und Videobibliothek erhältst du vier Werkzeuge, mit denen du professioneller auftrittst und höhere Paketpreise durchsetzt.",
    items: [
      {
        id: "anamnese",
        number: "BONUS 1",
        title: "Digitale Anamnese-Checkliste",
        valueEur: 9.9,
        description:
          "Strukturierter Erfassungsbogen für Vorgeschichte, Schmerzpunkte, Medikamente und Kontraindikationen direkt in der App speicherbar.",
        practicalGain: "Professioneller Ersttermin ohne vergessene Sicherheitsfragen.",
        imgBase: "bonus-anamnesis",
      },
      {
        id: "planer",
        number: "BONUS 2",
        title: "Interaktiver Behandlungsplaner",
        valueEur: 12.9,
        description:
          "Organisiere Kundentermine, gewählte Massageabläufe, Folgesitzungen und Paket-Fortschritte übersichtlich in deinem Konto.",
        practicalGain: "Mehr Struktur im Kalender und deutlich mehr Folgebuchungen.",
        imgBase: "bonus-organizador",
      },
      {
        id: "extra-ablaeufe",
        number: "BONUS 3",
        title: "+20 Bonus-Massageabläufe",
        valueEur: 14.9,
        description:
          "Zusätzliche Spezialprotokolle für Hausbesuche, Express-Massagen und anspruchsvolle Alltagssituationen (insgesamt 40 Bonus-Abläufe im System).",
        practicalGain: "Sofort einsatzbereit, wenn ein Kunde eine besondere Sitzung wünscht.",
        imgBase: "bonus-bono",
      },
      {
        id: "pakete-preise",
        number: "BONUS 4",
        title: "Leitfaden für Pakete und Preise",
        valueEur: 19.9,
        description:
          "Praxiserprobte Kalkulations-Struktur mit integriertem Margen-Rechner für 4er-, 8er- und 12er-Behandlungspakete.",
        practicalGain: "Schluss mit zu günstigen Einzelsitzungen und unsicherer Preisgestaltung.",
        imgBase: "bonus-guia",
      },
    ] as BonusItem[],
  },

  offer: {
    title: "Alles, was heute sofort für dich freigeschaltet wird",
    subtitle:
      "Ein vollständiges Praxis-System mit lebenslangem Zugriff für eine einzige Zahlung ohne Abo und ohne Folgekosten.",
    stackItems: [
      {
        title: "MassoPro-Bibliothek (+150 Kern-Massageabläufe, aktuell 220 im Katalog)",
        detail: "10 Fachkategorien mit Schritt-für-Schritt-Griffen, Zeiten, Ölen und Kontraindikationen",
        valueEur: 39.0,
      },
      {
        title: "Exklusive MassoPro Web-App mit Cloud-Favoriten & Sofort-Suche",
        detail: "Zugriff auf Smartphone, Tablet und Laptop inklusive aller zukünftigen Updates",
        valueEur: 19.0,
      },
      {
        title: "16 praxisnahe Technik-Videokurse auf Abruf",
        detail: "Sortiert nach Kategorie und Dauer zur direkten Verfeinerung deiner Grifftechnik",
        valueEur: 29.0,
      },
      {
        title: "Bonus 1: Digitale Anamnese-Checkliste",
        detail: "Interaktive Kunden-Anamnese direkt in deinem MassoPro-Konto gespeichert",
        valueEur: 9.9,
        isBonus: true,
      },
      {
        title: "Bonus 2: Interaktiver Behandlungsplaner",
        detail: "Termine, zugeordnete Protokolle und Sitzungsnotizen zentral verwalten",
        valueEur: 12.9,
        isBonus: true,
      },
      {
        title: "Bonus 3: +20 Bonus-Massageabläufe",
        detail: "Spezialprotokolle für Hausbesuche und Kurzmassagen direkt im Katalog",
        valueEur: 14.9,
        isBonus: true,
      },
      {
        title: "Bonus 4: Leitfaden für Pakete und Preise + Margen-Rechner",
        detail: "Klare Vorlagen für 4er-, 8er- und 12er-Pakete mit gesunder Gewinnmarge",
        valueEur: 19.9,
        isBonus: true,
      },
    ] as ValueStackItem[],
    cardBadge: "VOLLER ZUGRIFF · EINMALZAHLUNG",
    cardBullets: [
      "Über 150 sofort einsetzbare Massageabläufe (aktuell 260 Protokolle in der App)",
      "10 Fachkategorien nach Körperregion, Ziel, Dauer und Zielgruppe filterbar",
      "16 Technik-Videokurse direkt in der App abspielbar",
      "Persönliche Favoriten, die automatisch auf allen Geräten synchronisiert bleiben",
      "Alle zukünftigen Updates und neuen Abläufe ohne Aufpreis enthalten",
      "Bonus 1: Digitale Anamnese-Checkliste",
      "Bonus 2: Interaktiver Behandlungsplaner",
      "Bonus 3: +20 Bonus-Massageabläufe",
      "Bonus 4: Leitfaden für Pakete und Preise mit Margen-Rechner",
    ],
    ctaLabel: "Jetzt MassoPro einmalig freischalten",
    currencyNote:
      "* Abrechnung über den internationalen Cakto-Checkout in USD (10,90 USD, entspricht ca. 9,90 € je nach Tageskurs). Einmalzahlung, kein Abo.",
  },

  guarantee: {
    eyebrow: "NULL RISIKO FÜR DICH",
    title: "7 Tage Geld-zurück-Garantie ohne Wenn und Aber",
    description:
      "Teste MassoPro eine volle Woche in deinem echten Praxisalltag. Öffne die Abläufe, probiere den Behandlungsplaner aus und schaue dir die Videokurse an. Wenn du nicht spürbar ruhiger, schneller und vielseitiger arbeitest, schreibst du uns eine kurze Nachricht und erhältst dein Geld vollständig zurück.",
  },

  postPurchase: {
    title: "So einfach startest du in unter 2 Minuten",
    steps: [
      {
        num: "1",
        title: "Zugang sicher aktivieren",
        description:
          "Klicke auf den Button in der Angebotskarte und schließe deine Bestellung über den SSL-geschützten Checkout ab.",
      },
      {
        num: "2",
        title: "Zugangslink per E-Mail erhalten",
        description:
          "Wenige Augenblicke nach Zahlungsbestätigung erhältst du automatisch deinen persönlichen Zugangslink zur MassoPro-App.",
      },
      {
        num: "3",
        title: "Ersten Ablauf sofort anwenden",
        description:
          "Lege dein Passwort fest, filtere nach deinem nächsten Kundentermin und arbeite direkt mit deiner neuen Bibliothek.",
      },
    ],
  },

  faq: [
    {
      question: "Wie erhalte ich meinen Zugang zur MassoPro-App?",
      answer:
        "Direkt nach Bestätigung deiner Zahlung wird dein Konto automatisch erstellt und du erhältst deinen persönlichen Einladungslink per E-Mail. Dort vergibst du dein Passwort und hast sofort vollen Zugriff auf alle Abläufe, Videos und Boni.",
    },
    {
      question: "Ist das ein Abo oder eine Einmalzahlung?",
      answer:
        "MassoPro ist eine einmalige Zahlung von 10,90 USD (entspricht ca. 9,90 €). Es gibt kein Abo, keine automatische Verlängerung und keine versteckten Folgekosten. Dein Zugang bleibt dauerhaft aktiv.",
    },
    {
      question: "Funktioniert die App auf meinem Smartphone, Tablet und Laptop?",
      answer:
        "Ja. MassoPro ist als moderne Web-App entwickelt, die sich perfekt an Smartphone, Tablet und Computer anpasst. Deine gespeicherten Favoriten, Anamnesen und Terminplanungen werden automatisch über dein Konto synchronisiert.",
    },
    {
      question: "Ist MassoPro auch für Einsteiger oder Auszubildende geeignet?",
      answer:
        "Absolut. Jeder Ablauf ist klar nach Schwierigkeitsgrad (Anfänger, Mittelstufe, Fortgeschritten) gekennzeichnet und beschreibt jeden einzelnen Schritt samt Hilfsmitteln und Kontraindikationen verständlich.",
    },
    {
      question: "Bekomme ich ein gedrucktes Buch per Post?",
      answer:
        "Nein. MassoPro ist ein vollständig digitales System ohne Versandkosten und Wartezeit. Dadurch kannst du in Sekunden suchen, Videos abspielen und erhältst alle künftigen Updates automatisch kostenlos.",
    },
    {
      question: "Sind die 4 Boni wirklich im einmaligen Preis enthalten?",
      answer:
        "Ja. Die digitale Anamnese-Checkliste, der interaktive Behandlungsplaner, die Bonus-Massageabläufe und der Leitfaden für Pakete und Preise mit Rechner sind bereits fest in deiner App integriert.",
    },
    {
      question: "Was passiert, wenn mir das System doch nicht gefällt?",
      answer:
        "Du bist vollständig durch unsere 7-Tage-Geld-zurück-Garantie geschützt. Melde dich innerhalb von 7 Tagen nach dem Kauf und wir erstatten dir den vollen Betrag ohne komplizierte Rückfragen.",
    },
  ] as FaqItem[],

  finalClose: {
    title: "Weniger improvisieren. Mehr Sicherheit, Vielfalt und Stammkunden bei jeder Behandlung.",
    subtitle:
      "Starte heute mit einmaligem Zugang für ca. 9,90 € (10,90 USD) zu allen Massageabläufen, 16 Videokursen und allen 4 Praxis-Boni.",
    ctaLabel: "Zur Angebotsübersicht",
    microcopy: "Sofortiger Zugriff · Einmalzahlung · 7 Tage Geld-zurück-Garantie",
  },
};
