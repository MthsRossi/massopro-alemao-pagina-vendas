export type FunnelStepId = "upsell-1" | "downsell-1" | "upsell-2" | "downsell-2";

export interface FunnelItemSpec {
  title: string;
  titlePt: string;
  detail: string;
  detailPt: string;
  valueEur: number;
}

export interface FunnelOfferConfig {
  id: FunnelStepId;
  stepNumber: number;
  isDownsell: boolean;
  badgeDe: string;
  badgePt: string;
  preHeadlineDe: string;
  preHeadlinePt: string;
  reliefTitleDe: string;
  reliefTitlePt: string;
  reliefBodyDe: string;
  reliefBodyPt: string;
  headlineDe: string;
  headlinePt: string;
  subheadlineDe: string;
  subheadlinePt: string;
  futureBlockDe: string[];
  futureBlockPt: string[];
  problemTitleDe: string;
  problemTitlePt: string;
  problemParagraphsDe: string[];
  problemParagraphsPt: string[];
  solutionNameDe: string;
  solutionNamePt: string;
  solutionIntroDe: string;
  solutionIntroPt: string;
  coverImage: string;
  coverAltDe: string;
  items: FunnelItemSpec[];
  anchorTotalEur: number;
  priceEur: number;
  priceEurFormatted: string;
  priceUsdFormatted: string;
  scarcityReasonDe: string;
  scarcityReasonPt: string;
  guaranteeDe: string;
  guaranteePt: string;
  acceptLabelDe: string;
  acceptLabelPt: string;
  declineLabelDe: string;
  declineLabelPt: string;
  declineHref: string;
  checkoutUrl: string;
  /** Cakto 1-Click Upsell/Downsell official Web Component configuration */
  caktoOneClick?: {
    offerId: string;
    offerType: "upsell" | "downsell";
    appBaseUrl: string;
    acceptUrl: string;
    rejectUrl: string;
    bgColor: string;
    textColor: string;
  };
}

export const FUNNEL_OFFERS: Record<FunnelStepId, FunnelOfferConfig> = {
  "upsell-1": {
    id: "upsell-1",
    stepNumber: 2,
    isDownsell: false,
    badgeDe: "SCHRITT 2 VON 3 · EINMALIGES PRAXIS-UPGRADE",
    badgePt: "PASSO 2 DE 3 · UPGRADE EXCLUSIVO PÓS-COMPRA (UPSELL 1)",
    preHeadlineDe:
      "WICHTIG: Bitte schließe diese Seite nicht und klicke nicht auf Zurück — dein MassoPro-Zugang wird gerade im Hintergrund eingerichtet.",
    preHeadlinePt:
      "IMPORTANTE: Não feche esta página nem clique em Voltar — seu acesso ao MassoPro já está sendo liberado em segundo plano.",
    reliefTitleDe: "Deine Bestellung für MassoPro wurde erfolgreich bestätigt!",
    reliefTitlePt: "Seu pedido do MassoPro foi confirmado com sucesso!",
    reliefBodyDe:
      "Herzlichen Glückwunsch zu deiner Entscheidung. Deine Zugangsdaten für alle 260 Massageabläufe, 16 Videokurse und 4 Praxis-Boni sind bereits unterwegs in dein Postfach. Bevor du direkt in die App startest, lies bitte diese kurze Einmal-Information — sie erscheint nur auf dieser Seite.",
    reliefBodyPt:
      "Parabéns pela decisão! Seu acesso aos 260 protocolos, 16 videoaulas e 4 bônus já está sendo enviado ao seu e-mail. Antes de entrar no app, leia esta mensagem única que aparece apenas nesta página.",
    headlineDe:
      "Ergänze deine 260 Abläufe um visuelle Anatomie-Sicherheit & 10 DSGVO-Praxisformulare",
    headlinePt:
      "Complete seus 260 protocolos com o Atlas Visual de Anatomia (56 Mapas) + Kit de 10 Formulários DSGVO",
    subheadlineDe:
      "Das komplette Klinik- & Praxis-Upgrade: 56 illustrierte Anatomie- & Red-Flag-Karten plus 10 rechtssichere, druckfertige Formulare für Deutschland, Österreich & die Schweiz — direkt in deiner MassoPro-App freigeschaltet.",
    subheadlinePt:
      "O upgrade clínico completo: 56 mapas ilustrados de anatomia, pressão e Red Flags + 10 formulários profissionais prontos para imprimir adaptados à legislação europeia (EU-DSGVO, § 615 BGB e HPG).",
    futureBlockDe: [
      "Mit MassoPro hast du ab heute für jede Behandlung einen klaren Schritt-für-Schritt-Ablauf — kein Improvisieren mehr, keine Hektik vor neuen Klienten.",
      "Stell dir vor, wie souverän deine nächsten Termine laufen: Du öffnest die App, wählst die Region und führst deine Klienten sicher durch 30, 45 oder 60 entspannte Minuten."
    ],
    futureBlockPt: [
      "Com o MassoPro você já tem protocolos passo a passo claros para qualquer atendimento — sem improvisar e sem perder tempo.",
      "Imagine atender com segurança total: abrir o app, escolher a região e conduzir sessões impecáveis de 30, 45 ou 60 minutos."
    ],
    problemTitleDe: "Doch an der Liege gibt es zwei Situationen, die selbst erfahrene Fachkräfte unnötig Zeit & Nerven kosten:",
    problemTitlePt: "Mas no dia a dia existem dois gargalos que custam tempo, segurança e dinheiro até para profissionais experientes:",
    problemParagraphsDe: [
      "Erstens: Im direkten Kontakt am Körper brauchst du in Sekunden einen klaren visuellen Blick auf sensible Ausschlusszonen (Karotis, Kniekehle, Femoraldreieck, 12. Rippe, Red Flags bei Thrombose-Verdacht) — ohne erst lange Textabsätze zu wälzen.",
      "Zweitens: Im deutschsprachigen Raum erwarten Klienten (und Behörden) saubere, professionelle Dokumentation: EU-DSGVO-Einwilligung für Gesundheitsdaten (Art. 9), klares Red-Flag-Screening, HPG-Abgrenzung und eine faire 24h-Ausfallhonorar-Vereinbarung (§ 615 BGB), damit kurzfristige Absagen dich nicht mehr 60–90 € pro Termin kosten."
    ],
    problemParagraphsPt: [
      "Primeiro: na hora do atendimento você precisa visualizar em segundos os limites anatômicos exatos, zonas de exclusão (carótidas, fossa poplítea, triângulo femoral, 12ª costela) e sinais de alerta (Red Flags como suspeita de TVP) — sem ler textos longos.",
      "Segundo: na Alemanha, Áustria e Suíça, documentação profissional não é opcional: consentimento EU-DSGVO Art. 9 para dados de saúde, triagem de segurança, delimitação Wellness/HPG e termo de cancelamento 24h (§ 615 BGB) para proteger você contra faltas (No-Shows)."
    ],
    solutionNameDe: "MassoPro Klinik- & Praxis-Upgrade (Visueller 56-Karten-Atlas + 10 DSGVO-Formulare)",
    solutionNamePt: "Upgrade Clínico & Prático MassoPro (Atlas Visual 56 Mapas + Kit 10 Formulários DSGVO)",
    solutionIntroDe:
      "Genau aus den häufigsten Rückmeldungen unserer Nutzer haben wir dieses schlüsselfertige Komplett-Paket entwickelt — komplett fertig gestaltet, 100 % auf Deutsch und sofort sowohl interaktiv in deiner MassoPro-App als auch als hochauflösende Druck-PDFs verfügbar:",
    solutionIntroPt:
      "Criamos este pacote completo pronto para usar — 100% em alemão, liberado tanto de forma interativa dentro do seu app MassoPro quanto em PDFs A4 prontos para impressão:",
    coverImage: "/img/upsell-1-klinik-paket.jpg",
    coverAltDe: "MassoPro Klinik- & Praxis-Upgrade: Visueller Behandlungs-Atlas + DSGVO Praxis-Formulare",
    items: [
      {
        title: "Visueller Behandlungs-Atlas (56 illustrierte Anatomie- & Sicherheitskarten)",
        titlePt: "Atlas Visual de Atendimento (56 mapas ilustrados de anatomia e segurança)",
        detail: "72-Seiten-PDF + interaktive App-Ansicht: 9 Kapitel von Kopf bis Fuß, Lagerung, subjektive Druckskala 1–5, 6-Schritte-Ablauf, Red-Flag-Filter & Ergonomie.",
        detailPt: "PDF de 72 páginas + módulo interativo no app: 9 capítulos da cabeça aos pés, posição, escala de pressão 1–5, 6 passos, filtro Red Flags e ergonomia.",
        valueEur: 29.9
      },
      {
        title: "4 Druckvorlagen für die tägliche Liegen-Routine",
        titlePt: "4 folhas imprimíveis para a rotina diária de atendimento",
        detail: "Vor- & Nach-Behandlungs-Checkliste, Körperkarte (Vorder-/Rückansicht) für Notizen, Sitzungsplan & 56-Karten-Schnellindex.",
        detailPt: "Checklists pré/pós-sessão, mapa corporal (frente/verso) para anotações, ficha de planejamento e índice rápido 01–56.",
        valueEur: 9.9
      },
      {
        title: "DSGVO Praxis-Formular-Kit (10 druckfertige Profi-Vorlagen DE/AT/CH)",
        titlePt: "Kit de 10 Formulários Profissionais DSGVO (DE/AT/CH)",
        detail: "Kundenstammblatt, Anamnesebogen, Red-Flag-Screening, Behandlungsplan, Aufklärung/Einwilligung, EU-DSGVO (Art. 6 & 9), Verlaufsdoku & 5er-/10er-Karten-Pass.",
        detailPt: "Cadastro, anamnese, triagem de segurança, plano de sessão, termo de consentimento, privacidade EU-DSGVO Art. 6 & 9, evolução e controle de pacotes.",
        valueEur: 24.9
      },
      {
        title: "BONUS-UPGRADE: 24h-Storno-/Ausfallhonorar-Vorlage (§ 615 BGB) + HPG-Abgrenzung",
        titlePt: "UPGRADE BÔNUS: Termo Anti-No-Show 24h (§ 615 BGB) + Delimitação Wellness/HPG",
        detail: "Schützt deinen Umsatz vor kurzfristigen Absagen und grenzt deine Wellness-/Präventionsarbeit sauber & seriös ab.",
        detailPt: "Protege seu faturamento contra faltas de última hora e delimita sua atuação conforme as normas alemãs.",
        valueEur: 14.9
      }
    ],
    anchorTotalEur: 79.6,
    priceEur: 19.9,
    priceEurFormatted: "19,90 €",
    priceUsdFormatted: "21,90 USD",
    scarcityReasonDe:
      "Dieses Kombi-Upgrade kostet regulär 79,60 €. Da du gerade MassoPro erworben hast und dein Konto bereits eingerichtet wird, bieten wir dir beide Profi-Kits einmalig auf dieser Seite für 19,90 € (75 % Ersparnis) an. Sobald du diese Seite verlässt, ist dieses Neukunden-Bundle nicht mehr zu diesem Preis verfügbar.",
    scarcityReasonPt:
      "Este pacote combinado custaria 79,60 €. Como você acabou de comprar o MassoPro e sua conta já está sendo criada, liberamos os dois kits juntos por apenas 19,90 € (75% OFF) somente nesta página.",
    guaranteeDe:
      "Volle 7 Tage Geld-zurück-Garantie — genau wie bei MassoPro. Teste alle 56 Karten und alle 10 Formulare eine komplette Arbeitswoche lang völlig risikofrei.",
    guaranteePt:
      "Garantia total de 7 dias — igual ao MassoPro. Teste os 56 mapas e os 10 formulários por uma semana inteira sem risco.",
    acceptLabelDe: "Ja! Klinik- & Praxis-Upgrade für einmalig 19,90 € hinzufügen",
    acceptLabelPt: "Sim! Adicionar Upgrade Clínico & DSGVO por 19,90 € (pagamento único)",
    declineLabelDe: "Nein danke, ich möchte auf den 56-Karten-Atlas & die 10 DSGVO-Formulare verzichten",
    declineLabelPt: "Não obrigado, quero dispensar o Atlas 56 Mapas e os 10 Formulários DSGVO",
    declineHref: "/downsell-1",
    checkoutUrl: import.meta.env.VITE_CAKTO_UPSELL1_URL || "https://pay.cakto.com.br/38w9ba8",
    caktoOneClick: {
      offerId: "38w9ba8",
      offerType: "upsell",
      appBaseUrl: "https://app.cakto.com.br",
      acceptUrl: "https://massopro-massageablaeufe.vercel.app/upsell-2",
      rejectUrl: "https://massopro-massageablaeufe.vercel.app/downsell-1",
      bgColor: "#0D4A38",
      textColor: "#ffffff"
    }
  },

  "downsell-1": {
    id: "downsell-1",
    stepNumber: 2,
    isDownsell: true,
    badgeDe: "EINMALIGE LIGHT-OPTION · 40 % GÜNSTIGER",
    badgePt: "OPÇÃO LEVE EXCLUSIVA · 40% MAIS BARATO (DOWNSELL 1)",
    preHeadlineDe:
      "WARTE KURZ: Falls dir das Komplett-Paket gerade zu groß war, haben wir eine faire Einzel-Option für dich.",
    preHeadlinePt:
      "ESPERE UM SEGUNDO: Se o pacote completo pareceu grande agora, liberamos uma opção individual mais leve.",
    reliefTitleDe: "Kein Problem — vielleicht hast du bereits eigene Praxisformulare.",
    reliefTitlePt: "Sem problemas — talvez você já tenha suas próprias fichas de atendimento.",
    reliefBodyDe:
      "Deshalb nehmen wir das DSGVO-Formular-Kit heraus und geben dir einmalig die Chance, dir ausschließlich den visuellen 56-Karten-Behandlungs-Atlas zum kleinsten Einmalpreis zu sichern.",
    reliefBodyPt:
      "Por isso removemos o Kit de Formulários DSGVO e liberamos apenas o Atlas Visual de 56 Mapas com um desconto único para você não ficar sem essa ferramenta visual.",
    headlineDe:
      "Hol dir nur den Visuellen Behandlungs-Atlas (56 Anatomie- & Sicherheitskarten) für 11,90 €",
    headlinePt:
      "Leve apenas o Atlas Visual de Atendimento (56 Mapas de Anatomia & Segurança) por 11,90 €",
    subheadlineDe:
      "Alle 56 illustrierten Karten, Red-Flag-Filter, Druckskala 1–5, Ergonomie & 4 Druckvorlagen (72-Seiten-PDF + interaktiver App-Zugang) — einmalig statt 19,90 €.",
    subheadlinePt:
      "Todos os 56 mapas ilustrados, filtro Red Flags, escala de pressão 1–5, ergonomia e 4 folhas imprimíveis (PDF 72 páginas + módulo no app) por apenas 11,90 €.",
    futureBlockDe: [
      "Mit einem kurzen Blick auf die visuelle Karte siehst du vor jedem Termin sofort Muskelverlauf, ideale Lagerung, empfohlene Druckstufe und verbotene Risikozonen.",
      "Ein einziges Mal ausgedruckt oder direkt am Tablet neben der Liege — lebenslang griffbereit."
    ],
    futureBlockPt: [
      "Com um olhar rápido você enxerga trajeto muscular, posição ideal, nível de pressão e zonas de risco proibidas antes de cada sessão.",
      "Imprima quantas vezes quiser ou consulte direto no tablet ao lado da maca."
    ],
    problemTitleDe: "Warum du den Atlas nicht erst später suchen solltest:",
    problemTitlePt: "Por que garantir o Atlas agora:",
    problemParagraphsDe: [
      "Die 260 MassoPro-Protokolle sagen dir exakt WAS du tust — der Visuelle Behandlungs-Atlas zeigt dir auf einen Blick WO die anatomischen Grenzen und Red Flags liegen. Zusammen bilden sie das sicherste Praxis-Duo im deutschsprachigen Raum."
    ],
    problemParagraphsPt: [
      "Os 260 protocolos do MassoPro dizem O QUE fazer — o Atlas Visual mostra num relance ONDE estão os limites anatômicos e sinais de alerta. Juntos são o par mais seguro do mercado."
    ],
    solutionNameDe: "MassoPro Visueller Behandlungs-Atlas (Einzel-Edition · 56 Karten)",
    solutionNamePt: "Atlas Visual de Atendimento MassoPro (Edição Individual · 56 Mapas)",
    solutionIntroDe: "Sofort in deiner MassoPro-App freigeschaltet plus 72-Seiten-PDF zum Ausdrucken:",
    solutionIntroPt: "Liberado imediatamente no seu app MassoPro + PDF de 72 páginas pronto para imprimir:",
    coverImage: "/img/downsell-1-atlas.jpg",
    coverAltDe: "MassoPro Visueller Behandlungs-Atlas mit 56 Anatomie- & Sicherheitskarten",
    items: [
      {
        title: "56 illustrierte Anatomie-, Lagerungs- & Sicherheitskarten (9 Kapitel)",
        titlePt: "56 mapas ilustrados de anatomia, posição e segurança (9 capítulos)",
        detail: "Vorbereitung, Kopf & Nacken, Schultern, Rücken, Arme & Hände, Hüfte & Gesäß, Beine, Füße & 30/60-Min.-Gesamtabläufe.",
        detailPt: "Preparação, cabeça/cervical, ombros, costas, braços/mãos, quadril/glúteos, pernas, pés e sequências integradas de 30/60 min.",
        valueEur: 29.9
      },
      {
        title: "Red-Flag-Sicherheitsfilter, Druckskala 1–5 & Ergonomie-Karte",
        titlePt: "Filtro Red Flags, Escala de Pressão 1–5 e Mapa de Ergonomia",
        detail: "Sofortige Sicherheit bei Warnsignalen (TVT, Cauda-Equina, sensible Zonen) und Schutz deiner eigenen Gelenke.",
        detailPt: "Segurança imediata para sinais de alerta e proteção das suas articulações.",
        valueEur: 9.9
      },
      {
        title: "4 Druckvorlagen + 56-Karten-Schnellindex",
        titlePt: "4 folhas imprimíveis + Índice Rápido 01–56",
        detail: "Vor-/Nach-Checklisten, Körperkarte zum Einzeichnen & Sitzungs-Planungsbogen.",
        detailPt: "Checklists pré/pós, mapa corporal para anotações e ficha de planejamento.",
        valueEur: 9.9
      }
    ],
    anchorTotalEur: 49.7,
    priceEur: 11.9,
    priceEurFormatted: "11,90 €",
    priceUsdFormatted: "12,90 USD",
    scarcityReasonDe:
      "Dies ist das letzte und günstigste Angebot für den 56-Karten-Atlas (einmalig 11,90 € statt 49,70 € Einzelwert). Nach dem Verlassen dieser Seite kehrt der Preis zum regulären Einzeltarif zurück.",
    scarcityReasonPt:
      "Esta é a oferta única e mais baixa para o Atlas de 56 Mapas (11,90 € em vez de 49,70 €).",
    guaranteeDe: "Inklusive voller 7 Tage Geld-zurück-Garantie ohne Wenn und Aber.",
    guaranteePt: "Inclui garantia incondicional de 7 dias.",
    acceptLabelDe: "Ja! Visuellen Behandlungs-Atlas für einmalig 11,90 € hinzufügen",
    acceptLabelPt: "Sim! Adicionar Atlas Visual (56 Mapas) por apenas 11,90 €",
    declineLabelDe: "Nein danke, weiter zum nächsten Schritt ohne den Atlas",
    declineLabelPt: "Não obrigado, seguir para a próxima etapa sem o Atlas",
    declineHref: "/upsell-2",
    checkoutUrl: import.meta.env.VITE_CAKTO_DOWNSELL1_URL || "https://pay.cakto.com.br/ejta842",
    caktoOneClick: {
      offerId: "ejta842",
      offerType: "downsell",
      appBaseUrl: "https://app.cakto.com.br",
      acceptUrl: "https://massopro-massageablaeufe.vercel.app/upsell-2",
      rejectUrl: "https://massopro-massageablaeufe.vercel.app/upsell-2",
      bgColor: "#0D4A38",
      textColor: "#ffffff"
    }
  },

  "upsell-2": {
    id: "upsell-2",
    stepNumber: 3,
    isDownsell: false,
    badgeDe: "LETZTER SCHRITT · PRAXIS-WACHSTUMS-UPGRADE",
    badgePt: "ÚLTIMO PASSO · UPGRADE DE CRESCIMENTO & AGENDA CHEIA (UPSELL 2)",
    preHeadlineDe:
      "LETZTE ETAPPE VOR DEINEM ZUGANG: Dein Konto ist fast fertig — lies noch kurz diese Einladung für einen dauerhaft vollen Kalender.",
    preHeadlinePt:
      "ÚLTIMA ETAPA ANTES DO SEU ACESSO: Sua conta está quase pronta — veja este último upgrade para lotar sua agenda.",
    reliefTitleDe: "Deine fachliche Ausstattung steht — jetzt fehlt nur noch ein voller Terminkalender!",
    reliefTitlePt: "Sua base técnica está pronta — agora falta manter a agenda sempre cheia!",
    reliefBodyDe:
      "Mit MassoPro lieferst du ab sofort Behandlungen auf Top-Niveau. Doch selbst die besten Hände verdienen weniger als möglich, wenn nach Feierabend die Zeit fehlt, professionell auf WhatsApp zu antworten, Stammkunden zu reaktivieren oder seriöse Instagram-Beiträge zu posten.",
    reliefBodyPt:
      "Com o MassoPro seus atendimentos já estarão em nível máximo. Mas até as melhores mãos faturam menos quando falta tempo para responder clientes no WhatsApp, reativar antigos clientes ou postar com constância no Instagram.",
    headlineDe:
      "120 fertige Kunden-Vorlagen (Sie & Du) + komplettes HWG-konformes Social-Media-Praxis-Kit",
    headlinePt:
      "120 Mensagens Prontas (Sie & Du) + Kit Completo de Social Media (HWG-konform) com 20 Artes Prontas",
    subheadlineDe:
      "Kopieren, absenden, Kalender füllen: 120 WhatsApp-, SMS- & E-Mail-Vorlagen in Sie- und Du-Form plus 60 fertige Beiträge, 30 Reels-/Story-Skripte, 90-Tage-Plan & 20 deutsche 1080×1350 Beitragsgrafiken.",
    subheadlinePt:
      "Copiar, enviar e lotar a agenda: 120 modelos de WhatsApp/SMS/E-mail (Sie e Du) + 60 posts prontos, 30 roteiros de Reels/Stories, calendário de 90 dias e 20 artes 1080×1350 em alemão.",
    futureBlockDe: [
      "Stell dir vor: Jede Terminanfrage beantwortest du in 10 Sekunden souverän und herzlich, Terminerinnerungen senken Ausfälle drastisch und zufriedene Klienten hinterlassen regelmäßig 5-Sterne-Google-Bewertungen.",
      "Und dein Instagram-Profil zieht Woche für Woche lokale Wunschklienten aus deiner Stadt an — ganz ohne Designer, ohne stundenlanges Grübeln und 100 % ohne riskante Heilversprechen."
    ],
    futureBlockPt: [
      "Imagine responder qualquer orçamento em 10 segundos, eliminar faltas com lembretes prontos e gerar avaliações 5 estrelas no Google toda semana.",
      "E ainda manter um Instagram elegante que atrai clientes locais sem contratar designer e 100% dentro das regras alemãs (HWG)."
    ],
    problemTitleDe: "Warum so viele tolle Massage-Praxen unnötig Lücken im Kalender haben:",
    problemTitlePt: "Por que tantas ótimas massoterapeutas ficam com horários vazios:",
    problemParagraphsDe: [
      "Nach 5 oder 6 Behandlungen am Tag hat niemand mehr Energie, perfekte Antworten für Absagen, Preisanpassungen, Gutschein-Aktionen oder Social-Media-Texte zu formulieren.",
      "Und fertige Gratis-Texte aus dem Internet klingen oft steif, unpersönlich oder verstoßen in Deutschland sogar gegen das Heilmittelwerbegesetz (HWG). Mit diesem Done-for-You-Kit ist deine komplette Kommunikation in Minuten einsatzbereit."
    ],
    problemParagraphsPt: [
      "Depois de 5 ou 6 atendimentos no dia ninguém tem energia para escrever respostas perfeitas, cobrar taxa de cancelamento com elegância ou criar posts.",
      "Com este Kit Done-for-You você resolve 90 dias de comunicação e marketing em minutos, com textos 100% adaptados à cultura e leis alemãs."
    ],
    solutionNameDe: "MassoPro Praxis-Wachstums-Kit (120 Kunden-Vorlagen + Social-Media-Praxis-Pack)",
    solutionNamePt: "Kit Crescimento de Consultório MassoPro (120 Mensagens + Pack Social Media DE)",
    solutionIntroDe:
      "Beide Wachstums-Kits sind sofort interaktiv in deiner MassoPro-App freigeschaltet (inkl. 1-Klick-Kopieren & WhatsApp-Direktstart) sowie als druckfertige PDFs + PNG-ZIP zum Download:",
    solutionIntroPt:
      "Liberado imediatamente no app MassoPro (com botão 1-clique Copiar & WhatsApp) + PDFs prontos e ZIP com as 20 artes em PNG:",
    coverImage: "/img/upsell-2-wachstums-kit.jpg",
    coverAltDe: "MassoPro Praxis-Wachstums-Kit: 120 Kunden-Vorlagen + Social-Media-Pack",
    items: [
      {
        title: "120 Kunden-Vorlagen für WhatsApp, SMS & E-Mail (12 Kategorien)",
        titlePt: "120 Mensagens Prontas para WhatsApp, SMS e E-mail (12 categorias)",
        detail: "Jede einzelne Nachricht in Sie-Form UND Du-Form: Erstkontakt, Anti-No-Show, Google-Bewertungen, Reaktivierung, 5er-/10er-Karten, Gutschein-Aktionen & souveräne Preisanpassung.",
        detailPt: "Todas as 120 mensagens em Sie-Form E Du-Form: primeiro contato, lembretes, avaliações Google, reativação, pacotes, campanhas de vale-presente e reajuste de preço.",
        valueEur: 24.9
      },
      {
        title: "60 HWG-konforme Instagram- & Facebook-Beiträge + 30 Reels-/Story-Skripte",
        titlePt: "60 Posts Prontos (HWG-konform) + 30 Roteiros de Reels & Stories",
        detail: "Komplette Texte mit Hook, Hauptteil & Buchungs-CTA — seriös, vertrauensbildend und 100 % auf den DACH-Markt zugeschnitten.",
        detailPt: "Legendas completas com gancho, corpo e CTA de agendamento — zero promessas ilegais, 100% mercado DACH.",
        valueEur: 29.9
      },
      {
        title: "20 fertige deutsche Beitragsgrafiken (1080×1350 PNG) + 90-Tage-Plan, 5 Bios & 150 DACH-Hashtags",
        titlePt: "20 Artes Prontas 1080×1350 em Alemão (PNG/ZIP) + Plano 90 Dias + Bios & Hashtags",
        detail: "Sofort hochladbare Grafiken im edlen Praxis-Design plus 12-Wochen-Redaktionsplan zum Abhaken.",
        detailPt: "Artes prontas para postar hoje + calendário editorial de 12 semanas.",
        valueEur: 19.9
      }
    ],
    anchorTotalEur: 74.7,
    priceEur: 14.9,
    priceEurFormatted: "14,90 €",
    priceUsdFormatted: "16,90 USD",
    scarcityReasonDe:
      "Ein einziger geretteter Termin oder 1 verkaufter Massage-Gutschein über deine neuen Vorlagen holt die einmaligen 14,90 € sofort 4- bis 5-fach wieder herein. Dieser Kombi-Preis gilt nur einmalig im Anschluss an deine Bestellung.",
    scarcityReasonPt:
      "Apenas 1 único atendimento recuperado ou 1 vale-presente vendido já paga esse kit de 14,90 € de 4 a 5 vezes! Valor único exclusivo pós-compra.",
    guaranteeDe: "Volle 7 Tage Geld-zurück-Garantie — teste die Vorlagen direkt bei deinen nächsten Anfragen.",
    guaranteePt: "Garantia total de 7 dias — teste nos seus próximos atendimentos.",
    acceptLabelDe: "Ja! Praxis-Wachstums-Kit für einmalig 14,90 € hinzufügen",
    acceptLabelPt: "Sim! Adicionar Kit Crescimento (120 Mensagens + Social Media) por 14,90 €",
    declineLabelDe: "Nein danke, ich möchte auf die 120 Vorlagen & das Social-Media-Kit verzichten",
    declineLabelPt: "Não obrigado, dispensar as 120 Mensagens e o Kit Social Media",
    declineHref: "/downsell-2",
    checkoutUrl: import.meta.env.VITE_CAKTO_UPSELL2_URL || "https://pay.cakto.com.br/bihd3eh",
    caktoOneClick: {
      offerId: "bihd3eh",
      offerType: "upsell",
      appBaseUrl: "https://app.cakto.com.br",
      acceptUrl: "https://massopro-massageablaeufe.vercel.app/danke",
      rejectUrl: "https://massopro-massageablaeufe.vercel.app/downsell-2",
      bgColor: "#0D4A38",
      textColor: "#ffffff"
    }
  },

  "downsell-2": {
    id: "downsell-2",
    stepNumber: 3,
    isDownsell: true,
    badgeDe: "ALLERLETZTE EINZEL-OPTION · 8,90 € EINMALIG",
    badgePt: "ÚLTIMA OPÇÃO INDIVIDUAL · 8,90 € PAGAMENTO ÚNICO (DOWNSELL 2)",
    preHeadlineDe:
      "KURZ BEVOR DU STARTEST: Falls Social Media gerade keine Priorität für dich ist, nimm wenigstens die 120 fertigen Kunden-Nachrichten mit.",
    preHeadlinePt:
      "ANTES DE ENTRAR NO APP: Se Social Media não é prioridade agora, leve apenas as 120 mensagens prontas com desconto único.",
    reliefTitleDe: "Verstanden — nicht jede Praxis möchte aktiv auf Instagram posten.",
    reliefTitlePt: "Entendido — nem todo profissional quer postar no Instagram agora.",
    reliefBodyDe:
      "Aber JEDE Praxis schreibt täglich Nachrichten mit Klienten über WhatsApp, SMS oder E-Mail. Deshalb bieten wir dir die kompletten 120 Vorlagen (Sie- & Du-Form) einmalig separat für nur 8,90 € an.",
    reliefBodyPt:
      "Mas TODO profissional responde clientes diariamente por WhatsApp, SMS ou E-mail. Por isso liberamos separadamente as 120 Mensagens Prontas (Sie & Du) por apenas 8,90 €.",
    headlineDe:
      "120 sofort kopierbare Kunden-Vorlagen (Sie & Du) für einmalig nur 8,90 €",
    headlinePt:
      "120 Mensagens Prontas (Sie & Du) com 1-Clique Copiar & WhatsApp por apenas 8,90 €",
    subheadlineDe:
      "240 fertige Textvarianten in 12 Praxis-Kategorien + 1-Klick-Kopieren & WhatsApp-Start direkt in deiner MassoPro-App + druckfertiges 27-Seiten-PDF.",
    subheadlinePt:
      "240 variantes prontas (Sie e Du) em 12 categorias + copiar com 1 clique no app MassoPro + PDF de 27 páginas.",
    futureBlockDe: [
      "Nie wieder überlegen, wie du höflich an Termine erinnerst, freundlich nach Google-Bewertungen fragst, Stammkunden reaktivierst oder eine Preisanpassung souverän kommunizierst."
    ],
    futureBlockPt: [
      "Nunca mais trave na hora de confirmar horários, pedir avaliações no Google, reativar clientes antigos ou comunicar um reajuste de preço."
    ],
    problemTitleDe: "Kleiner Preis — riesige Zeitersparnis jede einzelne Woche:",
    problemTitlePt: "Preço simbólico — economia de horas toda semana:",
    problemParagraphsDe: [
      "Für weniger als den Preis von zwei Kaffees sparst du dir das ganze Jahr über nervige Tipparbeit am Smartphone und wirkst in jeder einzelnen Nachricht wie eine etablierte Premium-Praxis."
    ],
    problemParagraphsPt: [
      "Por menos que o preço de dois cafés na Alemanha, você economiza horas o ano todo e transmite postura de consultório premium em cada mensagem."
    ],
    solutionNameDe: "MassoPro 120 Kunden-Vorlagen (WhatsApp, SMS & E-Mail · Sie & Du)",
    solutionNamePt: "120 Mensagens Prontas MassoPro (WhatsApp, SMS & E-Mail · Sie & Du)",
    solutionIntroDe: "Sofort in deiner MassoPro-App + als 27-Seiten-PDF verfügbar:",
    solutionIntroPt: "Liberado imediatamente no app MassoPro + PDF de 27 páginas:",
    coverImage: "/img/downsell-2-nachrichten.jpg",
    coverAltDe: "MassoPro 120 Kunden-Vorlagen für WhatsApp, SMS und E-Mail in Sie- und Du-Form",
    items: [
      {
        title: "120 fertige Praxis-Nachrichten in 12 Kategorien (Sie-Form + Du-Form = 240 Texte)",
        titlePt: "120 mensagens prontas em 12 categorias (Sie-Form + Du-Form = 240 textos)",
        detail: "Erstkontakt, Buchung, Anti-No-Show-Erinnerung, Storno, Vorbereitung, Nachsorge, Google-Bewertungen, Reaktivierung, 5er-/10er-Karten, Grenzen, Gutscheine & Preisanpassung.",
        detailPt: "Do primeiro contato ao pós-atendimento, lembretes anti-falta, Google reviews, reativação, pacotes, vales-presente e reajustes.",
        valueEur: 24.9
      },
      {
        title: "Interaktiver 1-Klick-Kopier-Modus in der MassoPro-App + DSGVO-Leitfaden",
        titlePt: "Modo Interativo no App MassoPro (Copiar 1-Clique + WhatsApp) + Guia DSGVO",
        detail: "Sekundenschnell per Suchfeld finden, zwischen Sie/Du umschalten und direkt in WhatsApp öffnen.",
        detailPt: "Busque em segundos, alterne Sie/Du e abra direto no WhatsApp.",
        valueEur: 9.9
      }
    ],
    anchorTotalEur: 34.8,
    priceEur: 8.9,
    priceEurFormatted: "8,90 €",
    priceUsdFormatted: "9,90 USD",
    scarcityReasonDe:
      "Absolut letzte Chance auf dieses Einzel-Upgrade für einmalig 8,90 € (74 % Rabatt). Danach geht es direkt weiter zu deiner Bestellbestätigung & deinem MassoPro-Zugang.",
    scarcityReasonPt:
      "Última chance para levar as 120 mensagens por apenas 8,90 € (74% OFF). Depois disso você vai direto para sua página de acesso.",
    guaranteeDe: "Volle 7 Tage Geld-zurück-Garantie — 100 % risikofrei.",
    guaranteePt: "Garantia total de 7 dias — 100% sem risco.",
    acceptLabelDe: "Ja! 120 Kunden-Vorlagen für einmalig 8,90 € hinzufügen",
    acceptLabelPt: "Sim! Adicionar as 120 Mensagens (Sie & Du) por apenas 8,90 €",
    declineLabelDe: "Nein danke, ich möchte direkt zu meinem MassoPro-Zugang weitergehen",
    declineLabelPt: "Não obrigado, ir direto para o meu acesso do MassoPro",
    declineHref: "/danke",
    checkoutUrl: import.meta.env.VITE_CAKTO_DOWNSELL2_URL || "https://pay.cakto.com.br/tkx27rk",
    caktoOneClick: {
      offerId: "tkx27rk",
      offerType: "downsell",
      appBaseUrl: "https://app.cakto.com.br",
      acceptUrl: "https://massopro-massageablaeufe.vercel.app/danke",
      rejectUrl: "https://massopro-massageablaeufe.vercel.app/danke",
      bgColor: "#0D4A38",
      textColor: "#ffffff"
    }
  }
};
