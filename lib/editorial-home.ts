import type { Locale } from "@/lib/i18n";

type Program = { name: string; line: string; href: string };
type BuiltItem = { name: string; line: string; href: string };
type ClarityPair = { topic: string; before: string; after: string };
type FaqItem = { question: string; answer: string };

type EditorialHome = {
  metadataTitle: string;
  metadataDescription: string;
  heroTitle: string;
  heroLine: string;
  primaryCta: string;
  secondaryCta: string;
  heroTrust: string;
  credibility: string;
  clarityTitle: string;
  claritySubtitle: string;
  clarityBeforeLabel: string;
  clarityAfterLabel: string;
  clarityPairs: ClarityPair[];
  programsLabel: string;
  programsTitle: string;
  programs: Program[];
  partnershipBridgeTitle: string;
  partnershipBridgeLine: string;
  workLabel: string;
  workTitle: string;
  asc3ndTitle: string;
  asc3ndLine: string;
  reelTitle: string;
  reelLine: string;
  workCta: string;
  storyLabel: string;
  storyTitle: string;
  storyLine: string;
  storyCta: string;
  builtLabel: string;
  builtTitle: string;
  builtLine?: string;
  builtItems: BuiltItem[];
  builtCta: string;
  faqTitle: string;
  faqSubtitle: string;
  faqs: FaqItem[];
  fitLabel: string;
  fitTitle: string;
  fitLine: string;
  fitCta: string;
};

export const editorialHome: Record<Locale, EditorialHome> = {
  en: {
    metadataTitle: "MACS Digital Media | Websites, ads and follow-up for non-technical founders",
    metadataDescription:
      "MACS Digital Media is a Seattle father-and-son digital partner building AI-ready websites, profitable Google and Meta ads, and 60-second lead capture for owner-led businesses.",
    heroTitle: "Websites, ads and follow-up for non-technical founders.",
    heroLine:
      "We do it for you, or with you. You own every tool we build. No software subscriptions. No tech skills needed.",
    primaryCta: "Get my plain-English plan",
    secondaryCta: "See the 4 ways to start",
    heroTrust: "We reply within one business day. No long-term contract.",
    credibility:
      "Father-and-son team · Seattle, WA · Websites · Google and Facebook ads · Lead follow-up · You own it all",
    clarityTitle: "Stop paying three vendors who never talk to each other.",
    claritySubtitle:
      "Most owners already pay for a website, social media or ads. Money leaks in the gaps between them.",
    clarityBeforeLabel: "Before MACS",
    clarityAfterLabel: "With MACS",
    clarityPairs: [
      {
        topic: "Website",
        before: "Your site looks old or confusing, so good customers don't call.",
        after: "A clear, fast site that works on phones and gets people to reach out.",
      },
      {
        topic: "Paid Ads",
        before: "You pay for ads and can't tell if they work.",
        after: "Ads with a set budget. We pause what isn't working and report in plain English.",
      },
      {
        topic: "Lead Follow-Up",
        before: "New leads go cold while you're busy with customers.",
        after: "Every new lead gets a fast reply, even when you're on a job.",
      },
      {
        topic: "Ownership",
        before: "An agency holds your domain, site or ad accounts.",
        after: "You own your website, domain, ad accounts and tools. For good.",
      },
    ],
    programsLabel: "Programs",
    programsTitle: "Four ways to start. Pick the one that sounds like you.",
    programs: [
      {
        name: "Reset",
        line: "Your site is a mess or leads get lost. We fix it in 14 to 30 days.",
        href: "/programs#reset",
      },
      {
        name: "Momentum",
        line: "You live on word of mouth. We keep you posting and following up every week.",
        href: "/programs#momentum",
      },
      {
        name: "Scale",
        line: "Your offer already sells. We bring steadier leads with Google and Facebook ads.",
        href: "/programs#scale",
      },
      {
        name: "Launch",
        line: "You're starting something new. We take it from idea to live in 30 to 60 days.",
        href: "/programs#launch",
      },
    ],
    partnershipBridgeTitle: "Not sure where to start?",
    partnershipBridgeLine:
      "Try a 14-day proof sprint. We fix the one thing that matters most and show you what changed. Then you decide if we keep going.",
    workLabel: "Proof before promise.",
    workTitle: "See the work.",
    asc3ndTitle: "ASC3ND",
    asc3ndLine: "We built the website and the behind-the-scenes systems for a growing community brand.",
    reelTitle: "What we make, in 30 seconds.",
    reelLine: "Websites · Online stores · Ads · Customer videos · Animation",
    workCta: "View selected work",
    storyLabel: "Father + son",
    storyTitle: "A father and son. You get the long view and what's working right now.",
    storyLine: "One has the owner's long view. One stays close to what gets attention today.",
    storyCta: "Our story",
    builtLabel: "Built Here",
    builtTitle: "Tools you keep.",
    builtLine: "We built these for our clients. Use them yourself, or let us run them for you.",
    builtItems: [
      {
        name: "Buffer Blaster",
        line: "Turns one voice note or job photo into a week of posts for you to approve.",
        href: "/work/buffer-blaster",
      },
      {
        name: "PARÉ",
        line: "Our review checklist that keeps every client site fast, clear and free of filler.",
        href: "/work/pare",
      },
      {
        name: "Posta Studio",
        line: "Posts to your social accounts on schedule, in your brand's look.",
        href: "/work/posta-studio",
      },
      {
        name: "Foundry",
        line: "Private AI helpers, owned by you, that follow up with leads and handle busywork.",
        href: "/work/foundry-fleet",
      },
    ],
    builtCta: "View Built Here",
    faqTitle: "Straight answers before we talk.",
    faqSubtitle: "No mystery pricing, no jargon, no lock-in.",
    faqs: [
      {
        question: "Who is MACS Digital Media best suited for?",
        answer:
          "Owners who are great at their work but don't want to manage the tech. Local service businesses, clinics, online stores and community groups.",
      },
      {
        question: "Do I own my website, ad accounts, and systems?",
        answer:
          "Yes. Your domain, website, ad accounts and tools are in your name. You stay because the work pays off, not because we hold your accounts.",
      },
      {
        question: "Do I have to pay for software every month?",
        answer: "No. The tools we set up are yours.",
      },
      {
        question: "How fast can we start and see real progress?",
        answer:
          "After a 15-minute call, we pick the one fix that matters most. Most first projects go live in 14 days, so you see real work before you commit.",
      },
      {
        question: "What if we already have a website or ad account that just underperforms?",
        answer:
          "We look at what already works first. If your site or ads have good bones, we fix them instead of charging you to start over.",
      },
      {
        question: "Do you require a 12-month agency contract?",
        answer:
          "No. You start with one short project. After that, you choose: run it yourself, or keep us on to help.",
      },
    ],
    fitLabel: "Partnership",
    fitTitle: "Tell us what's slowing you down.",
    fitLine:
      "Send a short note. We reply within one business day with a plain-English plan. No hard pitch.",
    fitCta: "Get my plain-English plan",
  },
  "es-MX": {
    metadataTitle: "MACS Digital Media | Socio digital para dueños de negocio",
    metadataDescription:
      "MACS Digital Media es un equipo de padre e hijo en Seattle que construye sitios web claros, anuncios en Google y Meta, y seguimiento automatizado para negocios dirigidos por sus dueños.",
    heroTitle: "Tu socio digital para hacer crecer el negocio sin ruido técnico.",
    heroLine:
      "Sitio web, anuncios en Google y Meta, y captura de clientes con IA bajo un mismo techo. Un solo equipo responsable en Seattle para que dejes de coordinar proveedores sueltos.",
    primaryCta: "Cuéntanos qué es importante",
    secondaryCta: "Ver cómo funcionan los 4 programas",
    heroTrust: "Sin contratos forzosos. Tu dominio, sitio web, cuentas de anuncios y sistemas siempre son tuyos.",
    credibility:
      "Padre + hijo · Seattle, WA · Sitios web · Anuncios Google y Meta · Captura de leads con IA · Sistemas propios",
    clarityTitle: "Deja de pagar tres proveedores que no se hablan entre sí.",
    claritySubtitle:
      "La mayoría de los negocios ya invierten en sitio, redes o anuncios. El dinero se pierde en las desconexiones.",
    clarityBeforeLabel: "Antes de MACS · Donde se escapa el crecimiento",
    clarityAfterLabel: "Con MACS · Un solo sistema conectado",
    clarityPairs: [
      {
        topic: "Sitio web",
        before: "Un sitio lento o confuso que hace dudar a clientes listos para comprar.",
        after: "Un hogar digital claro y rápido en móvil diseñado para convertir visitas en llamadas.",
      },
      {
        topic: "Anuncios",
        before: "Presupuesto desperdiciado en Google y Meta con reportes vagos y sin retorno claro.",
        after: "Campañas disciplinadas con segmentación precisa, reglas de freno rápido y reportes claros.",
      },
      {
        topic: "Seguimiento",
        before: "Prospectos que se enfrían cuando estás atendiendo clientes o en operación.",
        after: "Respuesta automática en 60 segundos y seguimiento constante para no perder ventas.",
      },
      {
        topic: "Propiedad",
        before: "Agencias que retienen tu dominio, sitio web o cuentas publicitarias.",
        after: "100% propiedad del cliente en sitios, cuentas de anuncios y sistemas de IA instalados.",
      },
    ],
    programsLabel: "Cómo colaboramos",
    programsTitle: "Cuatro formas de empezar.",
    programs: [
      {
        name: "Reset",
        line: "Ordena un sitio confuso, herramientas sueltas y seguimiento roto en un sprint enfocado.",
        href: "/programs#reset",
      },
      {
        name: "Momentum",
        line: "Mantén visibilidad semanal con contenido constante, prueba real y seguimiento confiable.",
        href: "/programs#momentum",
      },
      {
        name: "Scale",
        line: "Convierte ofertas probadas en demanda constante con anuncios en Google y Meta más automatización.",
        href: "/programs#scale",
      },
      {
        name: "Launch",
        line: "Lleva una nueva marca, oferta o plataforma de idea a mercado sin coordinar cinco proveedores.",
        href: "/programs#launch",
      },
    ],
    partnershipBridgeTitle: "Empieza con lo más importante.",
    partnershipBridgeLine: "Primero demostramos resultados reales y después crecemos contigo.",
    workLabel: "Prueba antes que promesas.",
    workTitle: "Ve el trabajo.",
    asc3ndTitle: "ASC3ND",
    asc3ndLine: "Presencia pública y base operativa para una organización comunitaria en crecimiento.",
    reelTitle: "Lo que hacemos, en 30 segundos.",
    reelLine: "Sitios web · Tiendas · Anuncios · UGC · Motion",
    workCta: "Ver el trabajo",
    storyLabel: "Padre + hijo",
    storyTitle: "Dos perspectivas ayudan a que tu negocio siga vigente y se adapte a lo que cambia.",
    storyLine: "Uno cuida lo que tiene que durar. El otro se mantiene cerca de lo que funciona hoy.",
    storyCta: "Nuestra historia",
    builtLabel: "Hecho aquí",
    builtTitle: "Hecho aquí",
    builtItems: [
      {
        name: "Buffer Blaster",
        line: "Convierte una nota de voz o foto de tu negocio en una semana de contenido listo para aprobar.",
        href: "/work/buffer-blaster",
      },
      {
        name: "PARÉ",
        line: "Nuestro sistema editorial de diseño y revisión para sitios rápidos, claros y sin plantillas genéricas.",
        href: "/work/pare",
      },
      {
        name: "Posta Studio",
        line: "Publicación social automatizada y flujos creativos consistentes instalados para tu equipo.",
        href: "/work/posta-studio",
      },
      {
        name: "Foundry",
        line: "Infraestructura privada de agentes de IA propiedad del cliente para seguimiento y operación.",
        href: "/work/foundry-fleet",
      },
    ],
    builtCta: "Ver lo que construimos",
    faqTitle: "Respuestas directas antes de hablar.",
    faqSubtitle: "Sin letras pequeñas, sin jerga innecesaria y sin candados de software.",
    faqs: [
      {
        question: "¿Para quién funciona mejor MACS Digital Media?",
        answer:
          "Negocios locales de servicios, clínicas, tiendas en línea y organizaciones que buscan un solo socio responsable de sitio web, anuncios, contenido y seguimiento.",
      },
      {
        question: "¿Soy dueño de mi sitio web, cuentas de anuncios y sistemas?",
        answer:
          "Sí, al 100%. Tu dominio, código, cuentas de Google y Meta y automatizaciones quedan bajo tu control. Sigues con MACS por resultados, nunca por candados.",
      },
      {
        question: "¿Qué tan rápido empezamos y vemos avances?",
        answer:
          "Después de una llamada breve de 15 minutos, atacamos primero el cambio de mayor impacto. La mayoría de los sprints iniciales salen en vivo en 14 días.",
      },
      {
        question: "¿Qué pasa si ya tengo sitio web o campañas que no rinden?",
        answer:
          "Revisamos primero lo que ya sirve. Si la base es rescatable, la limpiamos y mejoramos en lugar de cobrarte una reconstrucción innecesaria.",
      },
      {
        question: "¿Piden contrato anual?",
        answer:
          "No. Empezamos con un sprint o prueba de alcance claro y después trabajamos mes a mes con resultados visibles.",
      },
    ],
    fitLabel: "Alianza",
    fitTitle: "Cuéntanos qué es importante.",
    fitLine:
      "Compártenos qué está frenando tu crecimiento. Respondemos en menos de un día hábil con un plan claro y sin presión.",
    fitCta: "Cuéntanos qué es importante",
  },
};
