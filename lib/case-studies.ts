export type CaseStudy = {
  slug: string;
  lane: "Reset" | "Momentum" | "Scale" | "Launch";
  name: string;
  visibility: "client" | "internal";
  format: "case-study" | "collaboration" | "product";
  formatLabel?: string;
  collaboration?: string;
  industry?: string;
  stage?: string;
  credit?: string;
  headline: string;
  summary: string;
  liveUrl?: string;
  liveAvailable?: boolean;
  access?: "client-gate";
  heroImage?: string;
  beforeAfter: Array<{ topic: string; before: string; after: string }>;
  highlights: string[];
  ownershipNote: string;
  sections: Array<{ title: string; body: string }>;
  evidence?: Array<{ image: string; caption: string }>;
  /** Built Here landing pages: the real problem, in plain words, for a non-technical founder. */
  problem?: string;
  /** Built Here landing pages: three plain steps from the client's side. */
  steps?: string[];
  /**
   * Built Here landing pages: what fills the hero frame.
   * "real" = a captured screen of the actual software (image required).
   * "preview" = a labeled concept of the screen, used until a real capture exists.
   */
  preview?: { kind: "real"; image: string; caption: string } | { kind: "preview"; caption: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "taste-of-nawlins",
    lane: "Launch",
    name: "Taste of Nawlins",
    visibility: "client",
    format: "collaboration",
    collaboration: "Taste of Nawlins × MACS Digital Media",
    industry: "Food / Hospitality",
    stage: "Live Launch",
    headline: "A focused digital launch for a traveling New Orleans kitchen.",
    summary:
      "Taste of Nawlins brings authentic New Orleans food to the Pacific Northwest. MACS worked with the founder to shape a clear public home for the menu, catering inquiries, pop-up drops, and the story behind the kitchen.",
    liveUrl: "https://tasteofnawlins.netlify.app",
    heroImage: "/work/taste-of-nawlins-hero.webp",
    beforeAfter: [
      {
        topic: "Discovery",
        before: "Pop-up locations, menu items, and catering info scattered across social posts.",
        after: "One focused public home where hungry locals and event planners find everything fast.",
      },
      {
        topic: "Brand Voice",
        before: "Generic restaurant templates that erase the personality of a traveling kitchen.",
        after: "An editorial digital home built around the founder, the food, and the New Orleans craft.",
      },
    ],
    highlights: [
      "Custom mobile-first storefront for menu, pop-up drops, and catering",
      "Founder-led storytelling that keeps the brand authentic and distinct",
      "Direct inquiry flow built for catering and event bookings",
    ],
    ownershipNote: "100% client-owned web presence built to evolve as new pop-ups and catering menus launch.",
    sections: [
      {
        title: "The Collaboration",
        body: "Taste of Nawlins already had the food, the voice, and the founder’s story. Our job was to give that identity a clear public home for the menu, catering, and the rhythm of a kitchen that travels.",
      },
      {
        title: "What we built",
        body: "MACS designed and built the public website in collaboration with the founder. The site brings the menu, catering, drops, and the follow-the-kitchen story together in one focused experience.",
      },
      {
        title: "Where it stands",
        body: "The brand now has a live public home that brings its food, catering, and ongoing kitchen story together without turning the experience into a generic restaurant site.",
      },
    ],
  },
  {
    slug: "asc3nd",
    lane: "Launch",
    name: "ASC3ND",
    visibility: "client",
    format: "case-study",
    collaboration: "ASC3ND × MACS Digital Media",
    industry: "Youth / Community",
    formatLabel: "Brand + Digital Platform",
    stage: "Live at asc3nd.org",
    headline: "Turning a community organization into a credible public brand.",
    summary:
      "ASC3ND already had the mission, the founders, and the community trust. MACS helped turn that foundation into a clear public brand at asc3nd.org built around documentary proof and simple ways for families, mentors, volunteers, and partners to connect.",
    liveUrl: "https://asc3nd.org",
    heroImage: "/work/asc3nd-hero.webp",
    beforeAfter: [
      {
        topic: "Public Trust",
        before: "Real community impact happening offline with no clear digital home for partners or donors.",
        after: "A documentary-led public brand at asc3nd.org grounded in real founders and real events.",
      },
      {
        topic: "Participation",
        before: "Families, volunteers, and sponsors unsure how to plug into upcoming community programs.",
        after: "Clear paths to donate, volunteer, and explore flagship initiatives like Community Cuts for Kids.",
      },
    ],
    highlights: [
      "Documentary-led brand platform live on asc3nd.org",
      "Dedicated project storytelling for Community Cuts for Kids",
      "Direct participation paths for families, mentors, volunteers, and donors",
    ],
    ownershipNote: "Built for ASC3ND to own and expand cleanly as new youth programs and community events launch.",
    sections: [
      {
        title: "The Collaboration",
        body: "ASC3ND already had the mission and the big idea. What it needed was a digital presence that made the organization clear, credible, and easy to understand without overstating programs or inventing impact.",
      },
      {
        title: "What we built",
        body: "MACS created a documentary-led brand site centered on ASC3ND’s founders, real community work, and clear ways to participate. Community Cuts for Kids became the first documented project, bringing together event film, approved photography, and the story behind the work.",
      },
      {
        title: "Building forward",
        body: "The site was designed to grow as ASC3ND grows. New programs, projects, and opportunities can be added when confirmed, while families, mentors, volunteers, and community partners already have a clear way to connect.",
      },
    ],
  },
  {
    slug: "buffer-blaster",
    lane: "Momentum",
    name: "Buffer Blaster",
    visibility: "internal",
    format: "product",
    industry: "Creative Infrastructure",
    stage: "In-house for MACS clients",
    headline: "A client-owned content engine for UGC ads and weekly social media.",
    summary:
      "Buffer Blaster is an in-house MACS content system we install for customers who need UGC ads and social media production at scale without stacking expensive monthly subscriptions. We configure it around your brand voice, and you keep control of the system.",
    heroImage: "/work/buffer-blaster-queue.webp",
    access: "client-gate",
    problem:
      "You have good work to show, but no time to turn it into ads and posts every week.",
    steps: [
      "Send a voice note, a job photo or the offer you want to push.",
      "Buffer Blaster drafts posts and ad ideas in your brand's voice.",
      "You approve what goes out. Nothing posts without your OK.",
    ],
    preview: {
      kind: "real",
      image: "/work/buffer-blaster-queue.webp",
      caption: "Real Buffer Blaster screen: posts waiting for approval. Sample brands, not client data.",
    },
    beforeAfter: [
      {
        topic: "Creative Velocity",
        before: "Staring at a blank screen every week, or paying for several content tools that don't talk to each other.",
        after: "Turn a voice note, job photo or offer into draft ads and posts, ready for you to approve.",
      },
      {
        topic: "Ownership",
        before: "Rented SaaS content subscriptions that disappear the moment you stop paying.",
        after: "Installed once inside your own workspace so you own the workflow and every creative asset.",
      },
    ],
    highlights: [
      "Turns your notes and photos into draft ads and social posts",
      "Built-in human approval queue so nothing publishes without your sign-off",
      "No monthly software fee: MACS sets it up around your business",
    ],
    ownershipNote: "Pay once for installation and configuration. Your team owns the system and creative library.",
    sections: [
      {
        title: "Create more without agency bottlenecks",
        body: "Most small businesses do not fail at marketing because they lack good work. They fail because nobody has time to turn daily wins into consistent ads and posts. Buffer Blaster removes that friction.",
      },
      {
        title: "We install it. You keep it.",
        body: "MACS installs Buffer Blaster around your brand tone, offers, and approval rules. Your team makes new posts when it needs them, and you keep ownership of the system.",
      },
    ],
  },
  {
    slug: "pare",
    lane: "Scale",
    name: "PARÉ",
    visibility: "internal",
    format: "product",
    industry: "Design & Quality Systems",
    stage: "In-house for MACS clients",
    headline: "Design high-craft web products without the AI slop problem.",
    summary:
      "PARÉ is MACS Digital Media’s in-house editorial design and review system. We built it so AI-assisted web builds ship with senior art direction, Steve Krug usability discipline, and pre-launch security checks instead of generic templates.",
    liveAvailable: false,
    heroImage: "/work/pare-hero.webp",
    access: "client-gate",
    problem:
      "AI-built websites go up fast, then break on phones or look like every other site, and buyers notice.",
    steps: [
      "We set the look and the rules for your brand once.",
      "Every new page is checked on phone and desktop for clarity, contrast and security.",
      "Only pages that pass go live.",
    ],
    preview: { kind: "preview", caption: "Preview of the PARÉ page review. Not a live screen." },
    beforeAfter: [
      {
        topic: "Visual Quality",
        before: "AI-generated websites that look identical, break on mobile, and ship with invisible contrast bugs.",
        after: "Clear type, readable contrast and a clean layout on phones, in your brand's look.",
      },
      {
        topic: "Pre-Launch Review",
        before: "Shipping fast code with zero usability testing or security audits until a customer complains.",
        after: "A review step before launch that checks layout, wording and the phone view.",
      },
    ],
    highlights: [
      "Clear rules that keep AI-built pages from looking generic",
      "Checks phone and desktop layout, contrast and clarity before a page goes live",
      "No monthly software fee",
    ],
    ownershipNote: "One setup fee, and your team keeps the PARÉ workflow.",
    sections: [
      {
        title: "The problem",
        body: "AI-built websites and apps create code faster than anyone can review it. Work that ships without a real design process breaks quietly on phones or creates generic, low-trust pages that make serious buyers hesitate.",
      },
      {
        title: "What we built",
        body: "PARÉ is one studio for designing high-level products without the AI slop problem. It pairs a visual direction system with a usability review before anything goes live.",
      },
      {
        title: "How it scales",
        body: "No bloated subscription stack. MACS installs PARÉ into your workflow so new pages go through the same review before they go live.",
      },
    ],
  },
  {
    slug: "posta-studio",
    lane: "Scale",
    name: "Posta Studio",
    visibility: "internal",
    format: "product",
    credit: "Developed by Stavarai McSwain",
    industry: "Social Publishing Automation",
    stage: "In-house for MACS clients",
    headline: "Automate your entire social media publishing rhythm.",
    summary:
      "Posta Studio is an in-house MACS social publishing system developed by Stavarai. We install it for founders, local businesses, and eCommerce brands that need repeatable short-form content and scheduled distribution without posting by hand.",
    heroImage: "/work/posta-studios-hero.webp",
    access: "client-gate",
    problem:
      "You post in bursts when you find a spare hour, then go quiet for weeks.",
    steps: [
      "Plan the month's posts on one calendar.",
      "Each post is shaped for every channel in your brand's look.",
      "Posts go out on schedule once you approve them.",
    ],
    preview: { kind: "preview", caption: "Preview of the Posta Studio calendar. Not a live screen." },
    beforeAfter: [
      {
        topic: "Consistency",
        before: "Posting in random bursts whenever the owner finds spare time, then going silent for weeks.",
        after: "A steady weekly posting rhythm across your main social channels, once you approve the posts.",
      },
      {
        topic: "Production Time",
        before: "Spending hours manually reformatting, captioning, and uploading every clip across platforms.",
        after: "Templates and scheduled posting, so one shoot gives you several posts.",
      },
    ],
    highlights: [
      "Built from real eCommerce operator experience running PostaTees",
      "Repeatable brand formats and scheduling across platforms",
      "Keeps human review in charge of brand voice while removing repetitive manual posting",
    ],
    ownershipNote: "Installed around your channels and brand assets so you keep full control of your audience.",
    sections: [
      {
        title: "Why it exists",
        body: "Consistent short-form content depends on repeatable formats and a reliable publishing rhythm, not one-off bursts of inspiration. Without a system, every post starts from zero.",
      },
      {
        title: "What Stavarai developed",
        body: "Stavarai and our team built Posta Studio to turn UGC-style content and social posts into a dependable engine: structured scripts, brand-consistent formats, and a publishing workflow that ships on schedule.",
      },
      {
        title: "How it becomes leverage",
        body: "Reusable formats cut the manual posting work and keep your offers visible across platforms. Built for local service leaders, eCommerce brands, creators, and podcasts.",
      },
    ],
  },
  {
    slug: "foundry-fleet",
    lane: "Scale",
    name: "Foundry",
    visibility: "internal",
    format: "product",
    industry: "AI Business Helper",
    stage: "In development for MACS clients",
    headline: "A digital helper with its own computer to handle your busywork.",
    summary:
      "Foundry is a private AI helper we are building for MACS clients. The plan: it gets its own computer, so it can work in your tools, check your ads, prepare lead replies and update spreadsheets, and it asks your permission before anything important goes out.",
    heroImage: "/work/foundry-fleet-hero.webp",
    access: "client-gate",
    problem:
      "Your nights go to copying leads, checking ads and updating spreadsheets by hand.",
    steps: [
      "Your helper gets its own private computer, separate from every other business.",
      "It gets the busywork ready: lead replies, ad checks and weekly reports.",
      "It waits for your OK before it spends money or messages anyone.",
    ],
    preview: { kind: "preview", caption: "Preview of a Foundry approval. Not a live screen." },
    beforeAfter: [
      {
        topic: "Daily Busywork",
        before: "Spending nights copying leads, checking ad accounts, and updating spreadsheets by hand.",
        after: "A private helper that does the repetitive clicking, checking and follow-up for you.",
      },
      {
        topic: "Trust & Control",
        before: "Worrying that an automated tool will waste ad money or text a customer the wrong thing.",
        after: "Your helper prepares the work and waits for your OK before spending or sending.",
      },
    ],
    highlights: [
      "Prepares replies to new leads so they don't wait while you're busy",
      "Checks your Google and Meta ads and flags spend that isn't working",
      "Waits for your OK before spending money or messaging customers",
    ],
    ownershipNote: "Your helper, its own private computer, your rules. Set up by MACS and owned by your business.",
    sections: [
      {
        title: "Why normal AI isn't enough",
        body: "ChatGPT can write an email, but it cannot log into your calendar, check your Google Ads, update your customer sheet, or follow up on missed calls. You still end up doing all the clicking yourself.",
      },
      {
        title: "What Foundry is being built to do",
        body: "Foundry gives your AI helper its own private computer, so it can check your leads, look at your ads, write plain-English weekly reports and prepare follow-ups.",
      },
      {
        title: "You never lose control",
        body: "You decide which tasks need your OK first. Nothing is spent or sent without it.",
      },
    ],
  },
];

export const clientWork = caseStudies.filter((study) => study.visibility === "client");
export const maxxSuiteWork = caseStudies.filter((study) => study.visibility === "internal");

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
