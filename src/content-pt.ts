import type {
  BonusItem,
  FaqItem,
  PreviewScreen,
  SecretItem,
  ValueStackItem,
} from "./content";

export const CONTENT_PT = {
  topBar: "PAGAMENTO ÚNICO · ACESSO VITALÍCIO · TODOS OS 4 BÔNUS INCLUSOS",

  hero: {
    badge: "MASSOPRO · BIBLIOTECA DIGITAL PARA PROFISSIONAIS",
    headlineStart: "Mais de 150",
    headlineHighlight: "Sequências de Massagem",
    headlineEnd: "prontas para aplicar com segurança e sem improviso",
    subheadline:
      "Escolha a região do corpo ou o objetivo terapêutico no aplicativo MassoPro e siga passo a passo um protocolo validado no celular, tablet ou computador.",
    ctaLabel: "Ver prévia do aplicativo",
    ctaHref: "#vorschau",
    quickPills: [
      { label: "260 protocolos em 10 categorias", key: "protocols" },
      { label: "16 videoaulas em alemão", key: "videos" },
      { label: "4 bônus interativos inclusos", key: "bonuses" },
      { label: "Pagamento único · sem mensalidade", key: "lifetime" },
    ],
    bullets: [
      "Encontre em 15 segundos o protocolo certo para cada atendimento.",
      "Cada sequência traz objetivo, óleos, minutos por zona e manobras exatas.",
      "Indicações e contraindicações claras protegem você de erros na maca.",
    ],
  },

  secrets: {
    eyebrow: "POR QUE O MASSOPRO FUNCIONA TÃO RÁPIDO",
    title: "Chega de improviso, manobras repetidas e preparação demorada",
    items: [
      {
        number: "01",
        tag: "Mais variedade",
        falseBelief: "Para ampliar seu atendimento é preciso pagar cursos caros.",
        newTruth: "10 categorias ampliam seu cardápio de serviços hoje mesmo.",
        explanation:
          "De relaxante e esportiva até drenagem linfática, gestantes e pós-operatório: tudo pronto para aplicar.",
      },
      {
        number: "02",
        tag: "Zero perda de tempo",
        falseBelief: "Sessões personalizadas exigem muito preparo antes.",
        newTruth: "Filtro instantâneo por região, objetivo, duração e público.",
        explanation:
          "Encontre em segundos o protocolo ideal e salve seus favoritos sincronizados em todos os dispositivos.",
      },
      {
        number: "03",
        tag: "Segurança total",
        falseBelief: "Materiais digitais não ajudam na prática da maca.",
        newTruth: "Estrutura passo a passo feita para o dia a dia da clínica.",
        explanation:
          "Cada protocolo lista materiais, ordem das manobras, pressão ideal e contraindicações objetivas.",
      },
    ] as SecretItem[],
  },

  previews: {
    eyebrow: "PRÉVIA REAL DO APLICATIVO",
    title: "Veja como cada sequência aparece organizada na tela",
    subtitle:
      "Clique em qualquer prévia para ampliar. Sem procurar em PDFs longos: fases claras direto na tela.",
    screens: [
      {
        id: "m1",
        src: "/img/material-1.webp",
        title: "Sequência 12: Massagem Relaxante nas Costas",
        category: "Relaxante",
        duration: "45 Min.",
        caption: "4 fases cronometradas das panturrilhas até costas e ombros.",
      },
      {
        id: "m2",
        src: "/img/material-2.webp",
        title: "Sequência 27: Pescoço e Ombros",
        category: "Terapêutica",
        duration: "30 Min.",
        caption: "Alívio direcionado para trapézio, lateral do pescoço e nuca.",
      },
      {
        id: "m3",
        src: "/img/material-3.webp",
        title: "Sequência 58: Drenagem Linfática nas Pernas",
        category: "Drenagem Linfática",
        duration: "40 Min.",
        caption: "Sequência completa da abertura dos linfonodos ao fechamento suave.",
      },
      {
        id: "m4",
        src: "/img/material-4.webp",
        title: "Sequência 93: Massagem Craniana e Facial",
        category: "Relaxante",
        duration: "25 Min.",
        caption: "Protocolo compacto para couro cabeludo, testa, têmporas e rosto.",
      },
    ] as PreviewScreen[],
    categories: [
      { name: "Relaxante", count: "24+" },
      { name: "Terapêutica", count: "24+" },
      { name: "Esportiva", count: "24+" },
      { name: "Drenagem", count: "24+" },
      { name: "Miofascial", count: "24+" },
      { name: "Gestantes", count: "24+" },
      { name: "Idosos", count: "24+" },
      { name: "Expressa", count: "24+" },
      { name: "Domicílio", count: "24+" },
      { name: "Pós-operatório", count: "24+" },
    ],
  },

  mechanism: {
    eyebrow: "TUDO EM UM ÚNICO APLICATIVO",
    title: "Um sistema confiável para qualquer situação de atendimento",
    steps: [
      {
        num: "1",
        title: "Objetivo, duração e nível",
        description: "Veja na hora o foco terapêutico, região, público e tempo da sessão.",
      },
      {
        num: "2",
        title: "Óleos e materiais à mão",
        description: "Checklist claro antes do atendimento sem esquecer apoios ou toalhas.",
      },
      {
        num: "3",
        title: "Passo a passo + 16 vídeos em alemão",
        description: "Sequência lógica de manobras + 16 videoaulas práticas em alemão.",
      },
      {
        num: "4",
        title: "Indicações e contraindicações",
        description: "Segurança extra com gestantes, idosos e pós-operatório.",
      },
    ],
    ctaLabel: "Ver oferta completa e os 4 bônus",
  },

  bonuses: {
    eyebrow: "4 BÔNUS INTERATIVOS INCLUSOS",
    title: "Já liberados dentro do seu aplicativo MassoPro",
    items: [
      {
        id: "anamnese",
        number: "BÔNUS 1",
        title: "Ficha de Anamnese Digital",
        valueEur: 9.9,
        description: "Salve histórico, nível de dor e contraindicações do cliente direto no app.",
        practicalGain: "Primeiro atendimento com padrão clínico",
        imgBase: "bonus-anamnesis",
      },
      {
        id: "planer",
        number: "BÔNUS 2",
        title: "Planejador Interativo de Sessões",
        valueEur: 12.9,
        description: "Organize agendamentos, protocolos escolhidos e retornos na sua conta.",
        practicalGain: "Mais recorrência e clientes fidelizados",
        imgBase: "bonus-organizador",
      },
      {
        id: "extra-ablaeufe",
        number: "BÔNUS 3",
        title: "+20 Sequências Bônus",
        valueEur: 14.9,
        description: "Protocolos especiais para domicílio e massagem rápida (40 bônus no app).",
        practicalGain: "Pronto para pedidos especiais na hora",
        imgBase: "bonus-bono",
      },
      {
        id: "pakete-preise",
        number: "BÔNUS 4",
        title: "Guia de Pacotes + Calculadora de Preços",
        valueEur: 19.9,
        description: "Calculadora interativa de margem para pacotes de 4, 8 e 12 sessões.",
        practicalGain: "Mais faturamento por cliente",
        imgBase: "bonus-guia",
      },
    ] as BonusItem[],
  },

  offer: {
    eyebrow: "SEU PACOTE COMPLETO HOJE",
    title: "Tudo liberado imediatamente por um único pagamento",
    stackItems: [
      {
        title: "Biblioteca MassoPro (+150 sequências base, 220 atuais)",
        detail: "10 categorias com manobras, tempos, óleos e contraindicações",
        valueEur: 39.0,
      },
      {
        title: "Aplicativo Web MassoPro + Favoritos na Nuvem",
        detail: "Celular, tablet e computador com atualizações incluídas",
        valueEur: 19.0,
      },
      {
        title: "16 videoaulas práticas de técnicas em alemão",
        detail: "Filtráveis por categoria e duração direto no aplicativo",
        valueEur: 29.0,
      },
      {
        title: "Bônus 1: Ficha de Anamnese Digital",
        detail: "Salva na nuvem e pronta para imprimir",
        valueEur: 9.9,
        isBonus: true,
      },
      {
        title: "Bônus 2: Planejador Interativo de Sessões",
        detail: "Agenda, protocolos vinculados e anotações em um só lugar",
        valueEur: 12.9,
        isBonus: true,
      },
      {
        title: "Bônus 3: +20 Sequências Bônus",
        detail: "Protocolos para atendimento domiciliar e express",
        valueEur: 14.9,
        isBonus: true,
      },
      {
        title: "Bônus 4: Guia de Pacotes + Calculadora de Margem",
        detail: "Estrutura pronta para vender pacotes mais lucrativos",
        valueEur: 19.9,
        isBonus: true,
      },
    ] as ValueStackItem[],
    cardBadge: "ACESSO TOTAL · PAGAMENTO ÚNICO",
    cardHighlights: [
      "260 sequências de massagem em 10 categorias",
      "16 videoaulas técnicas em alemão",
      "Todos os 4 bônus interativos inclusos",
      "Acesso vitalício · sem mensalidade · atualizações",
    ],
    ctaLabel: "Garantir acesso vitalício agora",
    currencyNote:
      "* Cobrança internacional via Cakto em USD (10,90 USD, equivalente a aprox. 9,90 €). Pagamento único, sem assinatura.",
  },

  guarantee: {
    title: "Garantia incondicional de 7 dias",
    description:
      "Teste o MassoPro por uma semana inteira na sua prática sem risco. Se não gostar, devolvemos 100% do valor sem perguntas.",
  },

  postPurchase: [
    { num: "1", title: "Pagamento seguro", detail: "Checkout SSL com cartão ou PayPal" },
    { num: "2", title: "Abra o e-mail", detail: "Link automático de acesso em 2 min." },
    { num: "3", title: "Comece na hora", detail: "Crie sua senha e abra o 1º protocolo" },
  ],

  faq: [
    {
      question: "É realmente pagamento único, sem mensalidade?",
      answer:
        "Sim. Você paga uma única vez 10,90 USD (aprox. 9,90 €) e recebe acesso vitalício a todos os 260 protocolos, 16 videoaulas em alemão e aos 4 bônus sem custos recorrentes.",
    },
    {
      question: "Como recebo meu acesso ao aplicativo?",
      answer:
        "Logo após a confirmação do pagamento, sua conta é criada automaticamente e você recebe por e-mail o link para definir sua senha e entrar no aplicativo.",
    },
    {
      question: "O MassoPro funciona no celular, tablet e computador?",
      answer:
        "Sim. É um aplicativo web responsivo que sincroniza automaticamente seus favoritos, anamneses e agendamentos na sua conta.",
    },
    {
      question: "O material também serve para iniciantes?",
      answer:
        "Sim. Cada sequência tem nível de dificuldade indicado e guia você passo a passo na postura, manobras, tempos e contraindicações.",
    },
    {
      question: "E se eu não gostar do MassoPro?",
      answer:
        "Você tem 7 dias de garantia total. Basta enviar uma mensagem e devolvemos 100% do seu dinheiro.",
    },
  ] as FaqItem[],

  finalClose: {
    title: "Mais variedade. Zero improviso. Mais clientes fidelizados.",
    subtitle: "Garanta agora seu acesso vitalício ao MassoPro com todos os 4 bônus inclusos.",
    ctaLabel: "Garantir acesso agora",
  },
};
