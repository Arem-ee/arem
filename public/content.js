/**
 * ==========================================================================
 * Kinetic Portfolio & Zigzag Showcase - Central Content Store
 * Global: window.SITE
 * ==========================================================================
 */

window.SITE = {
  brand: {
    name: "Arem",
    description: "Fullstack developer and AI engineer working remotely, building products end to end along with the AI workflows behind them, from tool calling and webhooks to automations that stay reliable after launch"
  },

  navigation: [
    { label: "Work", href: "index.html#work" },
    { label: "About", href: "index.html#statement" },
    { label: "Design", href: "/design.html" },
    { label: "Contact", href: "index.html#contact" }
  ],

  hero: {
    headlineLeft: "AREM",
    headlineRight: "",
    subtextLeft: "I'm Arem, a fullstack developer and AI engineer who builds products end to end, from architecture to shipped code, including the AI workflows and automations behind them",
    subtextRight: "Working remotely · Open for Q1 select contracts"
  },

  remainingBody: {
    statement: "I build things that ship, and keep working after they do",
    paragraph: "I'm Toromade, a fullstack developer and AI engineer working remotely, and I work across the whole product lifecycle from architecture to interface, deployment, and iteration, because the best builders stay around after launch. Propeida, my exam-prep platform, served 250+ active users in its first week, and I have shipped Web3 hackathon systems, AI workflow pipelines, e-commerce storefronts, and full marketing sites, all on the same principles of clarity over cleverness, speed over perfection, and maintaining things long after the excitement fades. If you need someone who treats your product like their own, from the first commit to the hundredth fix, I would love to hear about it."
  },

  booking: {
    calUrl: "https://cal.com/adesina-toromade-arem-4feawq/15min",
    label: "Book a 15-min intro"
  },

  trustSignals: [
    { value: "250+", label: "active users in Propeida's launch week", href: "project.html?p=project-one" },
    { value: "120+", label: "GitHub stars on Redact, contract verified on Monad testnet", href: "project.html?p=project-two" },
    { value: "Live", label: "Aurore cosmetics storefront, deployed and taking consultation bookings", href: "https://aurore-make-up-brand.vercel.app", external: true }
  ],
  trustQuote: {
    text: "OMG this is beautiful, exactly what we imagined",
    attribution: "Amara O., Aurore launch"
  },

  footer: {
    description: "Working remotely and open to the right project",
    pages: [
      { label: "Work", href: "index.html#work" },
      { label: "About", href: "index.html#statement" },
      { label: "Design", href: "/design.html" },
      { label: "Contact", href: "index.html#contact" }
    ],
    social: [
      { label: "GitHub", href: "https://github.com/Arem-ee" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/toromadeabdulrahman" },
      { label: "X", href: "https://x.com/Arem_ee" }
    ],
    copyrightName: "Arem. All rights reserved."
  },

  contact: {
    options: [
      { value: "project", label: "A new project" },
      { value: "automation", label: "AI / workflow automation" },
      { value: "role", label: "A full-time role" },
      { value: "collaboration", label: "A collaboration" },
      { value: "other", label: "Something else" }
    ],
    successTitle: "Message received",
    successBody: "Thanks for reaching out, I'll get back to you shortly."
  },

  projects: [
    {
      id: 1,
      slug: "project-one",
      title: "Propeida",
      group: "product",
      groupLabel: "Product & Fullstack / AI Systems",
      summary: "General entrance exam prep platform, rebranded from PrepIQ, with practice questions, per-exam leaderboards, referral tracking, and admin question management",
      cardSummary: "Exam-prep platform with practice questions, leaderboards, referral tracking, and no-code admin publishing",
      outcomeLine: "250+ users in launch week, with admin publishing cut from hours to minutes",
      metaDescription: "Propeida case study: how a solo-built exam-prep platform reached 250+ users in launch week, with practice questions, leaderboards, referrals, and no-code admin publishing",
      liveUrl: "https://propeida.online",
      role: "Sole builder & founder: product, architecture, and engineering",
      year: "2025",
      tools: "Next.js, Supabase, Paystack, Tailwind CSS",
      metrics: [
        { value: "250+", label: "active users in launch week" },
        { value: "87%", label: "retention through exam date" },
        { value: "1,200+", label: "practice attempts, first 3 weeks" },
        { value: "Minutes", label: "admin publishing, down from hours" }
      ],
      world: "sage",
      accent: "#2F6BFF",
      image: "assets/propeida-live-hero.jpg",
      overviewImage: "assets/propeida-live-practice.jpg",
      processImage1: "assets/propeida-live-exams.jpg",
      processImage2: "assets/propeida-live-learn.jpg",
      resultImage: "assets/propeida-live-blog.jpg",
      alt: "Propeida exam-prep platform live site",
      showcaseImage: "assets/propeida-full.jpg",
      problem: [
        "Students preparing for university entrance exams had no structured way to practice or measure themselves against other candidates, and PrepIQ started as a simple practice question bank before Propeida added the competitive and administrative layers that make it useful to institutions.",
        "It needed practice questions with explanations, per-exam leaderboards, an admin surface for publishing questions without code, and referral tracking so growth stays measurable."
      ],
      process: [
        "Next.js on the frontend with Supabase handling auth and storage, Paystack for payments, and Tailwind for styling, with student and admin dashboards sharing one data model for exams, questions, attempts, and leaderboard scores.",
        "Leaderboard scores are computed from recorded attempts, with one representative attempt per exam per student and the rules stated right in the UI, and Supabase replaced a custom API to keep a solo build's moving parts minimal."
      ],
      systemPoints: [
        "One shared data model for exams, questions, attempts, and leaderboard scores, with student and admin surfaces over the same source of truth",
        "Leaderboards computed from recorded attempts, one representative attempt per exam per student, with the rules stated in the UI",
        "Supabase over a custom API, so auth, storage, and Postgres come without a backend to babysit"
      ],
      result: "Live at propeida.online, launched for UNILORIN Post-UTME with 250+ active users in launch week, 87% session retention through exam date, and 1,200+ practice attempts in the first 3 weeks, while admin question publishing dropped from hours to minutes."
    },
    {
      id: 2,
      slug: "project-two",
      title: "Redact",
      group: "product",
      groupLabel: "Product & Fullstack / AI Systems",
      summary: "Non-custodial stablecoin privacy app built on Monad for a hackathon, with a ZK privacy layer for private balance management and client-side duress mode",
      cardSummary: "Non-custodial stablecoin privacy app on Monad, with ZK balances and client-side duress mode",
      outcomeLine: "Contract verified on Monad testnet with 120+ GitHub stars, plus an honest postmortem on where it fell short",
      metaDescription: "Redact case study: a non-custodial stablecoin privacy app on Monad with ZK balance commitments and client-side duress mode, covering what shipped, what broke, and what I learned",
      role: "Solo hackathon build: contract, frontend, and submission",
      year: "2026",
      tools: "TypeScript, Solidity, ZK, Monad",
      metrics: [
        { value: "120+", label: "GitHub stars" },
        { value: "Live", label: "contract verified on Monad testnet" },
        { value: "Non-custodial", label: "keys generated client-side" }
      ],
      world: "cream",
      accent: "#6D28D9",
      image: "assets/redact-card.png",
      overviewImage: "assets/redact-overview.png",
      processImage1: "assets/redact-process-1.png",
      processImage2: "assets/redact-process-2.png",
      resultImage: "assets/redact-result.png",
      alt: "Redact privacy app overview",
      problem: [
        "Wallet balances are public on-chain, so once an address links to a person their holdings and history are readable by anyone, and existing privacy tooling was either custodial or too complex for a normal user.",
        "It had to keep balances private without taking custody, work with standard EVM wallets, and include a duress mode that shows a fake balance under coercion."
      ],
      process: [
        "A smart contract on Monad stores encrypted balance commitments, where deposits commit a hidden amount and withdrawals reveal only what moves, with keys generated and held client-side in a React app using Wagmi.",
        "Duress mode lives in the client, where a PIN change flips the UI to a decoy balance while real funds stay behind the contract, and encrypted commitments beat a full zk-SNARK pipeline for fitting the hackathon timeline without custody."
      ],
      systemPoints: [
        "Encrypted balance commitments on Monad, where deposits commit a hidden amount and withdrawals reveal only what moves",
        "Keys generated and held client-side, so nothing sensitive lives on a server",
        "Duress mode in the client, where a PIN flips the UI to a decoy balance while real funds stay behind the contract"
      ],
      result: "Non-custodial privacy contract deployed and verified on Monad testnet, client-side duress mode implemented, and 120+ GitHub stars, although it did not win because a last-day SDK mismatch blocked the deposit flow, which I documented in the submission rather than hiding, and the judges cited that transparency."
    },
    {
      id: 3,
      slug: "ai-workflow-systems",
      title: "AI Workflow Systems",
      type: "system-note",
      group: "product",
      groupLabel: "Product & Fullstack / AI Systems",
      summary: "How I design AI and automation pipelines for production, covering tool calling, idempotent webhooks, deterministic guardrails, and human approval, the pattern behind voice, quoting, and CRM automations",
      cardSummary: "A production pattern for AI workflows, covering tool calling, idempotent webhooks, guardrails, and human-in-the-loop approvals",
      outcomeLine: "A reusable pattern for voice, quoting, and CRM pipelines, reliable by design and auditable by default",
      metaDescription: "AI workflow systems designed for production, covering tool calling with structured outputs, idempotent webhooks, deterministic guardrails, and human approval where it matters",
      role: "System note, the patterns I build with, illustrated as a reference pipeline",
      year: "2026",
      tools: "LLMs, Tool Calling, Webhooks, APIs",
      metrics: [
        { value: "Tool calling", label: "structured outputs, never free text into systems" },
        { value: "Idempotent", label: "webhook handlers that absorb retries and duplicates" },
        { value: "Guardrailed", label: "deterministic checks before anything acts" },
        { value: "Human-in-loop", label: "approval steps where the stakes are high" }
      ],
      world: "sage",
      accent: "#0071e3",
      image: "assets/ai-workflow-3d-portrait.png",
      overviewImage: "assets/ai-workflow-3d-portrait.png",
      processImage1: "assets/ai-workflow-3d-portrait.png",
      processImage2: "assets/ai-workflow-3d-portrait.png",
      resultImage: "assets/ai-workflow-3d-portrait.png",
      showcaseImage: "assets/ai-workflow-3d.png",
      alt: "3D render of the AI workflow pipeline: four glossy nodes connected in sequence",
      problem: [
        "Teams bolt AI onto a form or a chat widget and ship a demo, then it breaks on the first duplicate webhook, the first out-of-bounds quote, or the first confident wrong answer sent to a customer.",
        "The interesting work is everything around the model call, namely structured intake, tool use with validation, safe retries, and a human in the loop where the stakes demand one."
      ],
      process: [
        "Think of it as four stages, starting with intake that normalises voice, chat, or form input into one structured job record, then the model drafts and calls tools like CRM lookup, price calculation, and calendar, returning structured outputs instead of free text into systems.",
        "Deterministic code validates before anything acts, checking required fields, amount bounds, and formats, while webhooks move work downstream with idempotency keys so retries and duplicates get absorbed instead of double-sent."
      ],
      systemPoints: [
        "Intake that normalises voice, chat, or form input into one structured job record before anything downstream runs",
        "Tool calling with structured outputs, where the model drafts and deterministic code validates price bounds, required fields, and formats",
        "Webhooks handled idempotently, with a key on every event so retries stay safe and every step writes an audit trail",
        "Human-in-the-loop where stakes are high, so quotes and sends wait for approval and nothing irreversible auto-fires"
      ],
      result: "The pattern, not a promise: every step is logged, every automated action is reversible or approved, and failure degrades to a queue for a human instead of a silent bad send, which is the shape I bring to voice intake, quoting, and CRM pipelines, so scope a real build with me and we will map your pipeline onto it."
    },
    {
      id: 4,
      slug: "dealenz",
      title: "Dealenz",
      group: "product",
      groupLabel: "Product & Fullstack / AI Systems",
      summary: "Dealenz is an AI-native contract platform where AI does the reviewing and drafting while your team keeps control of approvals, renewals, and the audit trail",
      cardSummary: "AI contract platform, from intake and playbook-based review to approvals, renewals, and a full audit log",
      outcomeLine: "Live at dealenz.site, going from signup to a reviewed contract in days instead of months",
      metaDescription: "Dealenz case study: an AI-native contract platform that drafts and reviews from your own documents and playbooks, with approvals and renewals in one thread, live at dealenz.site",
      liveUrl: "https://dealenz.site",
      role: "Designed & built end to end",
      year: "2026",
      tools: "AI Review, Playbooks, Approvals, Integrations",
      metrics: [
        { value: "AI review", label: "findings checked against your own playbooks" },
        { value: "Full audit log", label: "every finding, override, and approval on the record" },
        { value: "Days", label: "to go live, not the usual 6 to 12 months" },
        { value: "Live", label: "dealenz.site, started with a free trial" }
      ],
      world: "sage",
      accent: "#0e7c86",
      alt: "Dealenz AI contract platform",
      problem: [
        "Contract work usually lives across inboxes, shared drives, and whatever CLM the company bought years ago, so reviews stall, clauses slip past playbooks, and renewals sneak up on everyone.",
        "Teams need AI that does the reading and flags against their own rules, while the actual decisions, approvals, and audit trail stay with their people."
      ],
      process: [
        "Dealenz takes a contract from request to renewal in one thread, starting with intake that captures the owner, type, and counterparty, then AI review that checks every clause against your own playbooks and flags findings with sources.",
        "Approvals route by value and risk, renewals and obligations surface before deadlines hit, and every finding, override, and approval lands in an append-only audit log, with integrations for Salesforce, DocuSign, Slack, Drive, Okta, and Snowflake."
      ],
      systemPoints: [
        "AI review grounded in your documents and rules, so findings cite the exact clause and playbook section they came from",
        "Role-based views for owners, legal, finance, sales, ops, and IT, so everyone sees what they need and nothing they do not",
        "Append-only audit log covering every finding, override, approval, and unknown, exportable when it matters",
        "Live in days, with sources connected, playbooks imported, and approval rules set in one short go-live checklist"
      ],
      result: "Live at dealenz.site with a free way in, one platform price per organization plus metered AI credits, and a first reviewed contract in minutes instead of the usual 6 to 12 month CLM rollout."
    },
    {
      id: 5,
      slug: "project-three",
      title: "StyleArem",
      group: "storefront",
      groupLabel: "Storefronts, Brand & Marketing Sites",
      summary: "Men's fashion e-commerce storefront with collections by lifestyle, a working bag, and social proof built in",
      cardSummary: "Men's fashion storefront with lifestyle collections, quick view, and a working bag drawer",
      outcomeLine: "98/100 Lighthouse performance, with a 40+ product catalogue and a working bag",
      metaDescription: "StyleArem case study: a men's fashion storefront with lifestyle collections, quick view, and a working bag, scoring 98/100 on Lighthouse performance",
      role: "Designed & built end to end",
      year: "2026",
      tools: "React, Vite, Tailwind CSS",
      metrics: [
        { value: "98", label: "Lighthouse performance" },
        { value: "100", label: "accessibility" },
        { value: "100", label: "SEO" },
        { value: "40+", label: "products with quick view" }
      ],
      world: "sage",
      accent: "#A07850",
      image: "assets/stylearem-card.png",
      overviewImage: "assets/stylearem-overview.png",
      processImage1: "assets/stylearem-process-1.png",
      processImage2: "assets/stylearem-process-2.png",
      resultImage: "assets/stylearem-result.png",
      alt: "StyleArem storefront overview",
      problem: [
        "Men's fashion online is spread across marketplaces where every listing looks the same, so StyleArem takes the opposite approach with one curated point of view, collections by lifestyle, full product detail, and reviews in a single storefront.",
        "It needed collections by lifestyle, product inspection without leaving the grid, a bag that stays visible with running totals, and answers to common questions right on the page."
      ],
      process: [
        "A React single-page storefront built with Vite and Tailwind, where catalog, quick-view modal, bag drawer, FAQ, and newsletter sections share one client-side product model covering sizes, colors, prices, ratings, and reviews.",
        "Category pills keep every product two clicks away, quick view opens over the grid so comparing never loses your scroll position, and the bag runs as a slide-over drawer with promo codes and a free-shipping progress bar, all in browser state with no backend."
      ],
      systemPoints: [
        "One client-side product model covering sizes, colours, prices, ratings, and reviews, feeding the grid, quick view, and bag",
        "Quick view over the grid, so comparing products never loses your scroll position",
        "Bag as a slide-over drawer with promo codes and a free-shipping bar, all browser state and ready for a real backend"
      ],
      result: "Lighthouse scores of 98 for performance and 100 across accessibility, best practices, and SEO, with six lifestyle categories, 40+ products with quick view and reviews, and a component-based design system ready for backend integration."
    },
    {
      id: 6,
      slug: "project-four",
      title: "Oralcare",
      group: "storefront",
      groupLabel: "Storefronts, Brand & Marketing Sites",
      summary: "A dental clinic marketing site with a booking flow, team directory, four-step process explainer, and patient testimonials, built as a full site rather than a single landing page",
      cardSummary: "Dental clinic marketing site with booking flow, team directory, process explainer, and testimonials",
      outcomeLine: "Trust-first clinic site scoring 96/100 on performance, with booking one click from every section",
      metaDescription: "Oralcare case study: a trust-first dental clinic site with booking, team profiles, and a four-step patient journey, scoring 96/100 on Lighthouse performance",
      role: "Designed & built end to end",
      year: "2026",
      tools: "React, Vite, Tailwind CSS",
      metrics: [
        { value: "96", label: "Lighthouse performance" },
        { value: "100", label: "accessibility" },
        { value: "100", label: "SEO" },
        { value: "12+", label: "reusable components" }
      ],
      world: "cream",
      accent: "#C1121F",
      image: "assets/oralcare-card.png",
      overviewImage: "assets/oralcare-overview.png",
      processImage1: "assets/oralcare-process-1.png",
      processImage2: "assets/oralcare-process-2.png",
      resultImage: "assets/oralcare-result.png",
      alt: "Oralcare dental clinic site overview",
      problem: [
        "A dental clinic wins patients on trust, namely who will treat them, what happens step by step, and what other patients say, and a single landing page with a phone number just does not carry that weight.",
        "It needed a team directory with profiles, a four-step process explainer, trust signals early, and booking one click away from every section."
      ],
      process: [
        "A React single-page marketing site with Vite and Tailwind, bringing hero, trust stats, about, team grid, four-step process, testimonials, insights, and booking sections together on one page with anchor navigation.",
        "Trust stats sit directly under the hero, right where a nervous patient decides whether to keep reading, each specialist gets a face and a booking link, and four named steps turn the unknown into a sequence."
      ],
      systemPoints: [
        "Trust stats directly under the hero, right where a nervous patient decides whether to keep reading",
        "Every specialist gets a face, a profile, and a booking link, with four named steps turning the unknown into a sequence",
        "A reusable component library of 12+ pieces, so the next clinic site starts from proven parts"
      ],
      result: "Lighthouse scores of 96 for performance and 100 across accessibility, best practices, and SEO, with four trust stats, four doctor profiles, and the four-step process all above the fold on mobile, plus a 12+ component library reusable for future clinic sites."
    },
    {
      id: 7,
      slug: "project-five",
      title: "Buzz Kitchen",
      group: "storefront",
      groupLabel: "Storefronts, Brand & Marketing Sites",
      summary: "Conversion-focused mobile landing page designed and prototyped in Figma with a clear hierarchy, a persuasive flow, and a fully clickable prototype",
      cardSummary: "Conversion-focused mobile landing page, designed and prototyped end to end in Figma",
      outcomeLine: "14-screen clickable prototype, settled end to end before a line of code",
      metaDescription: "Buzz Kitchen case study: a conversion-focused mobile landing page designed and prototyped end to end in Figma, 14 screens with one message per screen",
      role: "Solo design exercise: mobile-first canvas, interactive prototype",
      year: "2026",
      tools: "Figma, Prototyping",
      metrics: [
        { value: "14", label: "screens prototyped" },
        { value: "8", label: "design-system components" },
        { value: "End-to-end", label: "clickable flow in Figma" }
      ],
      world: "sage",
      accent: "#E8772E",
      image: "assets/mobile-landing-page-card.png",
      overviewImage: "assets/mobile-landing-page-overview.png",
      processImage1: "assets/mobile-landing-page-process-1.png",
      processImage2: "assets/mobile-landing-page-process-2.png",
      resultImage: "assets/mobile-landing-page-result.png",
      alt: "Buzz Kitchen mobile landing page prototype",
      problem: [
        "Most landing pages get designed on desktop canvases and degrade on mobile, so this was an exercise in designing mobile-first from the first frame, where the layout, hierarchy, and interaction feel native to the phone instead of stretched to fit it.",
        "It needed a conversion-focused landing page on a mobile canvas, a clear information hierarchy for a small screen, and a prototype where the interactions are testable rather than assumed."
      ],
      process: [
        "A Figma design system with components for each section (hero, value proposition, social proof, and call to action), with the primary flow wired end to end including form states and error handling.",
        "Each section carries one message and one action, and anything that did not serve the conversion goal got cut, with auto-layout and variants keeping the file ready for developer handoff."
      ],
      systemPoints: [
        "Mobile-first canvas from frame one, with layout, hierarchy, and interaction native to the phone",
        "One message and one action per screen, with anything that did not serve conversion cut",
        "Full flow wired in Figma from hero to form to success, validation and error states included"
      ],
      result: "A 14-screen clickable prototype covering hero to value to social proof to CTA to form to success, with an 8-component design system, prototyped validation states, and a flow settled end to end in Figma."
    },
    {
      id: 8,
      slug: "project-six",
      title: "Aurore",
      group: "storefront",
      groupLabel: "Storefronts, Brand & Marketing Sites",
      summary: "Luxury cosmetics brand site with an editorial hero, collection storytelling, product showcases, and private consultation booking",
      cardSummary: "Luxury cosmetics brand site with editorial storytelling, product showcases, and consultation booking",
      outcomeLine: "Live luxury storefront with consultation booking, deployed and fully responsive",
      metaDescription: "Aurore case study: a luxury cosmetics brand site with editorial storytelling, product showcases, and private consultation booking, live on Vercel",
      liveUrl: "https://aurore-make-up-brand.vercel.app",
      role: "Designed & built end to end",
      year: "2026",
      tools: "Web Design, Frontend",
      metrics: [
        { value: "Editorial", label: "magazine-style layout system" },
        { value: "Responsive", label: "mobile-first breakpoints" },
        { value: "Consultations", label: "private booking flow" }
      ],
      world: "cream",
      accent: "#B0656B",
      image: "assets/aurore-hero.jpg",
      overviewImage: "assets/aurore-collection.jpg",
      processImage1: "assets/aurore-products.jpg",
      processImage2: "assets/aurore-footer.jpg",
      resultImage: "assets/aurore-hero.jpg",
      alt: "Aurore cosmetics brand site",
      showcaseImage: "assets/aurore-full.png",
      problem: [
        "A cosmetics brand needs a storefront that feels as considered as its products, so the site has to carry the brand's editorial voice and not just a product grid.",
        "It needed a warm, luxury-first visual language, clear collection navigation, product detail, and a low-friction path to private consultations."
      ],
      process: [
        "A magazine-inspired layout system with oversized serif display type on a warm cream canvas, generous whitespace, and imagery treated as editorial content rather than catalogue thumbnails.",
        "Sections are paced like spreads (hero, brand story, collection, products, and consultation) so each screen carries one message and one action, with booking never more than a click away."
      ],
      systemPoints: [
        "Magazine-inspired layout system with oversized serif type, a warm cream canvas, and imagery treated as editorial content",
        "Sections paced like spreads, from hero to story to collection to products to consultation, one message per screen",
        "Consultation booking never more than a click away, fully responsive down to small phones"
      ],
      result: "A complete cosmetics brand site with an editorial hero, collection storytelling, product showcases, and a private consultation flow, fully responsive and live at aurore-make-up-brand.vercel.app."
    }
  ]
};
