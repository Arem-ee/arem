/**
 * ==========================================================================
 * Kinetic Portfolio & Zigzag Showcase - Central Content Store
 * Global: window.SITE
 * ==========================================================================
 */

window.SITE = {
  brand: {
    name: "Arem",
    description: "Fullstack developer and AI engineer working remotely. I build products end to end, from architecture to shipped code."
  },

  navigation: [
    { label: "Work", href: "index.html#work" },
    { label: "About", href: "index.html#statement" },
    { label: "Services", href: "index.html#services" },
    { label: "AI Video", href: "https://arem-ai-creator.vercel.app/" },
    { label: "Design", href: "/design.html" },
    { label: "Contact", href: "index.html#contact" }
  ],

  hero: {
    headlineLeft: "AREM",
    headlineRight: "",
    subtextLeft: "I'm Arem (Toromade Abdulrahman), a fullstack developer and AI engineer. I build products end to end, from architecture to shipped code.",
    subtextRight: "Working remotely. Open to freelance and full-time roles."
  },

  remainingBody: {
    statement: "I build things that ship, and keep working after they do.",
    paragraph: "I'm Arem (Toromade Abdulrahman), a fullstack developer and AI engineer working remotely. I work across the entire product lifecycle: architecture, interface, deployment, and iteration, because the best builders stay around after launch. Propeida, my exam-prep platform, served 250+ active users in its first week. I've shipped Web3 hackathon projects, e-commerce storefronts, and full marketing sites, and the same principles hold across all of them: clarity over cleverness, speed over perfection, and the discipline to keep maintaining long after the excitement fades. If you need someone who treats your product like their own, from the first commit to the hundredth fix, I'm open to the right collaboration."
  },

  footer: {
    description: "Working remotely. Open to the right project.",
    pages: [
      { label: "Work", href: "index.html#work" },
      { label: "About", href: "index.html#statement" },
      { label: "Services & pricing", href: "index.html#services" },
      { label: "Design", href: "/design.html" },
      { label: "Contact", href: "index.html#contact" }
    ],
    social: [
      { label: "GitHub", href: "https://github.com/Arem-ee" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/toromadeabdulrahman" },
      { label: "X (@Arem_ee)", href: "https://x.com/Arem_ee" },
      { label: "AI Video", href: "https://arem-ai-creator.vercel.app/" },
      { label: "arem.dehv@gmail.com", href: "mailto:arem.dehv@gmail.com" }
    ],
    copyrightName: "Arem. All rights reserved."
  },

  contact: {
    email: "arem.dehv@gmail.com",
    bookingHref: "mailto:arem.dehv@gmail.com?subject=Booking%20a%20project%20with%20Arem",
    options: [
      { value: "project", label: "A new project" },
      { value: "role", label: "A full-time role" },
      { value: "collaboration", label: "A collaboration" },
      { value: "other", label: "Something else" }
    ],
    successTitle: "Message received.",
    successBody: "Thank you for reaching out. I will get back to you shortly."
  },

  projects: [
    {
      id: 1,
      slug: "project-one",
      title: "Propeida",
      summary: "General entrance exam prep platform, rebranded from PrepIQ. Practice questions, per-exam leaderboards, referral tracking, and admin question management.",
      cardSummary: "Exam-prep platform with practice questions, leaderboards, referral tracking, and no-code admin publishing.",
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
        "Students preparing for university entrance exams had no structured way to practice and measure themselves against other candidates. PrepIQ started as a practice question bank; the move to Propeida added the competitive and administrative layers that make the platform useful to institutions.",
        "The product needed practice questions with explanations, per-exam leaderboards, an admin surface for publishing questions without code, and referral tracking so growth is measurable."
      ],
      process: [
        "Next.js frontend with Supabase for auth and storage, Paystack for payments, and Tailwind for styling. Student and admin dashboards sit over one shared data model: exams, questions, attempts, and leaderboard scores.",
        "Leaderboard scores are computed from recorded attempts, with one representative attempt per exam window per student, and the rules are explicit in the UI. Supabase replaced a custom API to keep a solo build's moving parts minimal."
      ],
      result: "Live at propeida.online. Launched for UNILORIN Post-UTME: 250+ active users in launch week, 87% session retention through exam date, 1,200+ practice attempts in the first 3 weeks, and admin question publishing cut from hours to minutes."
    },
    {
      id: 2,
      slug: "project-two",
      title: "Redact",
      summary: "Non-custodial stablecoin privacy app built on Monad for a hackathon. ZK privacy layer for private balance management, client-side duress mode.",
      cardSummary: "Non-custodial stablecoin privacy app on Monad: ZK balances and client-side duress mode.",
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
        "Wallet balances are public on-chain. Once an address is linked to a person, their holdings and history are readable by anyone. Existing privacy tooling was either custodial or too complex for a normal user.",
        "The build had to keep balances private without taking custody, work with standard EVM wallets, and add a duress mode that shows a fake balance under coercion."
      ],
      process: [
        "A smart contract on Monad stores encrypted balance commitments: deposits commit a hidden amount, withdrawals reveal only what moves. Keys are generated and held client-side in a React app using Wagmi.",
        "Duress mode lives in the client: a PIN change flips the UI to a decoy balance while real funds stay behind the contract. Encrypted commitments were chosen over a full zk-SNARK pipeline to fit the hackathon timeline without custody."
      ],
      result: "Non-custodial privacy contract deployed and verified on Monad testnet, client-side duress mode implemented, 120+ GitHub stars. Did not win: a last-day SDK version mismatch blocked the deposit flow; it was documented in the submission rather than hidden, and judges cited the transparency."
    },
    {
      id: 3,
      slug: "project-three",
      title: "StyleArem",
      summary: "Men's fashion e-commerce landing page. Full storefront layout with collections, a working bag, and social proof built in.",
      cardSummary: "Men's fashion storefront with lifestyle collections, quick view, and a working bag drawer.",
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
        "Men's fashion online is spread across marketplaces where every listing looks the same. StyleArem takes the opposite approach: one curated point of view, with collections by lifestyle, full product detail, and reviews in a single storefront.",
        "The build needed collections by lifestyle, product inspection without leaving the grid, a bag that stays visible with running totals, and answers to common questions on the page."
      ],
      process: [
        "React single-page storefront built with Vite and Tailwind. Catalog, quick-view modal, bag drawer, FAQ, and newsletter sections share one client-side product model: items with sizes, colors, prices, ratings, and reviews.",
        "Category pills keep every product two clicks away, quick view opens over the grid so comparing never loses scroll position, and the bag runs as a slide-over drawer with promo codes and a free-shipping progress bar: all browser state, no backend."
      ],
      result: "Lighthouse 98/100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO. Six lifestyle categories, 40+ products with quick view and reviews, and a component-based design system ready for backend integration."
    },
    {
      id: 4,
      slug: "project-four",
      title: "Oralcare",
      summary: "A dental clinic site. Booking flow, a team directory, a four-step process explainer, and patient testimonials, built as a full marketing site rather than a single landing page.",
      cardSummary: "Dental clinic marketing site: booking flow, team directory, process explainer, and testimonials.",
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
        "A dental clinic wins patients on trust: who will treat them, what happens step by step, and what other patients say. A single landing page with a phone number does not carry that weight.",
        "The site needed a team directory with profiles, a four-step process explainer, trust signals early, and booking one click away from every section."
      ],
      process: [
        "React single-page marketing site with Vite and Tailwind: hero, trust stats, about, team grid, four-step process, testimonials, insights, and booking sections on one page with anchor navigation.",
        "Trust stats sit directly under the hero, where a nervous patient decides whether to keep reading. Each specialist gets a face and a booking link, and four named steps turn an unknown into a sequence."
      ],
      result: "Lighthouse 96/100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO. Four trust stats, four doctor profiles, and the four-step process all above the fold on mobile, with a 12+ component library reusable for future clinic sites."
    },
    {
      id: 5,
      slug: "project-five",
      title: "Buzz Kitchen",
      summary: "Conversion-focused mobile landing page designed and prototyped in Figma: clear hierarchy, persuasive flow, clickable end to end.",
      cardSummary: "Conversion-focused mobile landing page, designed and prototyped end to end in Figma.",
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
        "Most landing pages are designed on desktop canvases and degrade on mobile. This was an exercise in designing mobile-first from the first frame: a landing page where the layout, hierarchy, and interaction are native to the phone, not stretched to fit it.",
        "The work needed a conversion-focused landing page on a mobile canvas, a clear information hierarchy for a small screen, and a prototype where the interactions are testable, not assumed."
      ],
      process: [
        "A Figma design system with components for each section: hero, value proposition, social proof, and call to action, with the primary flow wired end to end, including form states and error handling.",
        "Each section carries one message and one action; anything that did not serve the conversion goal was cut. Auto-layout and variants keep the file ready for developer handoff."
      ],
      result: "A 14-screen clickable prototype covering hero → value → social proof → CTA → form → success, an 8-component design system with prototyped validation states, and a flow settled end to end in Figma."
    },
    {
      id: 6,
      slug: "project-six",
      title: "Aurore",
      summary: "Luxury cosmetics brand site with an editorial hero, collection storytelling, product showcases, and private consultation booking.",
      cardSummary: "Luxury cosmetics brand site: editorial storytelling, product showcases, and consultation booking.",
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
        "A cosmetics brand needs a storefront that feels as considered as its products: the site has to carry the brand's editorial voice, not just a product grid.",
        "The build needed a warm, luxury-first visual language, clear collection navigation, product detail, and a low-friction path to private consultations."
      ],
      process: [
        "A magazine-inspired layout system: oversized serif display type on a warm cream canvas, generous whitespace, and imagery treated as editorial content rather than catalogue thumbnails.",
        "Sections are paced like spreads - hero, brand story, collection, products, and consultation - so each screen carries one message and one action, with booking never more than a click away."
      ],
      result: "A complete cosmetics brand site: editorial hero, collection storytelling, product showcases, and a private consultation flow, fully responsive and live at aurore-make-up-brand.vercel.app."
    }
  ]
};
