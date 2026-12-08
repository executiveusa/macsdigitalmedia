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
        before: "Staring at a blank screen every week or paying $400+ a month across disconnected content tools.",
        after: "Turn one founder voice note, job-site photo, or offer into a full week of ready-to-approve ads and posts.",
      },
      {
        topic: "Ownership",
        before: "Rented SaaS content subscriptions that disappear the moment you stop paying.",
        after: "Installed once inside your own workspace so you own the workflow and every creative asset.",
      },
    ],
    highlights: [
      "Converts raw founder notes and photos into structured UGC ad scripts and social posts",
      "Built-in human approval queue so nothing publishes without your sign-off",
      "Zero recurring SaaS lock-in: MACS installs and configures it around your business",
    ],
    ownershipNote: "Pay once for installation and configuration. Your team owns the system and creative library.",
    sections: [
      {
        title: "Create more without agency bottlenecks",
        body: "Most small businesses do not fail at marketing because they lack good work. They fail because nobody has time to turn daily wins into consistent ads and posts. Buffer Blaster removes that friction.",
      },
      {
        title: "We install it. You keep it.",
        body: "MACS installs Buffer Blaster around your brand tone, offers, and approval rules. Your team generates fresh creative on demand while keeping 100% ownership of the system.",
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
        after: "Editorial typography, verified contrast, clean mobile hierarchy, and distinct brand taste on every page.",
      },
      {
        topic: "Pre-Launch Review",
        before: "Shipping fast code with zero usability testing or security audits until a customer complains.",
        after: "Built-in design critics and automated pre-ship checks that catch layout, copy, and security flaws before launch.",
      },
    ],
    highlights: [
      "Turns AI coding agents into a disciplined design studio with strict anti-slop guardrails",
      "Enforces desktop and mobile usability, contrast, and clean hierarchy before shipping",
      "Includes pre-launch security and bug review with zero recurring design-SaaS tax",
    ],
    ownershipNote: "One installation fee lets your team own the PARÉ design bar and workflow permanently.",
    sections: [
      {
        title: "The problem",
        body: "AI-built websites and apps create code faster than anyone can review it. Work that ships without a real design process breaks quietly on phones or creates generic, low-trust pages that make serious buyers hesitate.",
      },
      {
        title: "What we built",
        body: "PARÉ is one studio for designing high-level products without the AI slop problem. It pairs a visual direction system with strict usability gates and pre-ship security review so every page reads like senior craft.",
      },
      {
        title: "How it scales",
        body: "No bloated subscription stack. MACS installs PARÉ into your workflow so every future landing page, offer, or product update passes the same high quality bar before it ever reaches a client.",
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
        after: "A repeatable weekly publishing cadence across your core social channels on autopilot.",
      },
      {
        topic: "Production Time",
        before: "Spending hours manually reformatting, captioning, and uploading every clip across platforms.",
        after: "Structured creative templates and scheduled distribution that turn one shoot into weeks of presence.",
      },
    ],
    highlights: [
      "Built from real eCommerce operator experience running PostaTees",
      "Automates scripted ads, recurring brand formats, and multi-platform scheduling",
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
        body: "Reusable social production saves hours every week and keeps your offers visible across platforms. Built for local service leaders, eCommerce brands, creators, and podcasts.",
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
      "Normal AI only chats. Foundry gives your business a private AI helper with its own computer so it can actually log into your tools, watch your ads, reply to new leads in 60 seconds, and update spreadsheets while asking your permission before anything important goes out.",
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
        after: "A private digital helper does the repetitive clicking, checking, and follow-up for you every day.",
      },
      {
        topic: "Trust & Control",
        before: "Worrying that an automated tool will waste ad money or text a customer the wrong thing.",
        after: "Your helper prepares everything and pauses for your one-click thumbs-up before spending or sending.",
      },
    ],
    highlights: [
      "Replies to new customer leads in under 60 seconds so you never lose a job while busy",
      "Watches Google and Meta ads daily and flags wasted spend before it drains your budget",
      "Pauses for your one-click approval before spending money or messaging customers",
    ],
    ownershipNote: "Your helper, its own private computer, your rules. Set up by MACS and 100% owned by your business.",
    sections: [
      {
        title: "Why normal AI isn't enough",
        body: "ChatGPT can write an email, but it cannot log into your calendar, check your Google Ads, update your customer sheet, or follow up on missed calls. You still end up doing all the clicking yourself.",
      },
      {
        title: "What Foundry actually does",
        body: "Foundry gives your AI helper its own private computer. It checks your leads, monitors your ads, pulls plain-English weekly reports, and preps follow-ups so your workday feels lighter.",
      },
      {
        title: "You never lose control",
        body: "You can watch the screen live anytime, step in with one click, and decide which tasks run automatically versus which ones require your thumbs-up first.",
      },
    ],
  },
];

export const clientWork = caseStudies.filter((study) => study.visibility === "client");
export const maxxSuiteWork = caseStudies.filter((study) => study.visibility === "internal");

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
