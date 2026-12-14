// Products built by ACE members. Add a new entry to the array to publish it on /products.
//
// Keep it truthful: every number and fact comes from the product's own store listing or
// site, and figures that can change (ratings) carry the date they were read.

export type ProductStamp = {
  label: string;
  value: string;
  /** Smaller text after the value, e.g. "/ 5". */
  suffix?: string;
  note?: string;
};

export type ProductLink = {
  label: string;
  href: string;
  /** Short qualifier after the label, e.g. "Android". */
  sub?: string;
};

/** [label, value, set the value in mono (dates, numbers)] */
export type ProductFact = [string, string, boolean?];

export type ProductTeamMember = {
  name: string;
  role?: string;
  photo?: string;
};

export type Product = {
  slug: string;
  name: string;
  /** One line, in the product's own words. */
  tagline: string;
  summary: string;
  /** Square icon, when the product has a real one. */
  icon?: string;
  /** Used in the index once there is more than one product, e.g. "Android and iOS app". */
  kind: string;
  /** Hairline proof stamp: two cells. */
  stamps: ProductStamp[];
  /** Where the stamp's figures come from, with the date they were read. */
  stampsSource: { text: string; asOf: string };
  /** First link is the primary (ACE Blue) action. */
  links: ProductLink[];
  features: { title: string; intro: string; items: { name: string; body: string }[] };
  facts: ProductFact[];
  /** People who built this product. */
  team?: ProductTeamMember[];
  /** Preview image slides (paths or URLs) shown in the slideshow. */
  previewImages?: string[];
  /** Optional aspect ratio override for wide banners like 16:4. */
  previewAspect?: "16/4" | "default";
  /** Optional video to embed alongside the product (path or URL). */
  videoSrc?: string;
};

export const products: Product[] = [
  // ─── UniFy ───────────────────────────────────────────────────────────────────
  {
    slug: "unify",
    name: "UniFy",
    tagline: "One SASTRA, one app.",
    summary:
      "A student dashboard for SASTRA. UniFy pulls your campus data into one place, so attendance, timetable, dues and study material are a tap away instead of a dozen portal tabs.",
    icon: "/images/products/unify/icon.webp",
    kind: "Android and iOS app",
    stamps: [
      { label: "Google Play", value: "4.8", suffix: "/ 5", note: "38 ratings" },
      { label: "App Store", value: "4.7", suffix: "/ 5", note: "16 ratings" },
    ],
    stampsSource: { text: "Store ratings as of", asOf: "2026-11-20" },
    links: [
      { label: "Get it on Google Play", sub: "Android", href: "https://play.google.com/store/apps/details?id=com.sastra.sastrax" },
      { label: "Download on the App Store", sub: "iOS", href: "https://apps.apple.com/in/app/unify-sastra/id6762518214" },
    ],
    features: {
      title: "What it does",
      intro: "Everything a SASTRA student checks in a week, without opening the university portal.",
      items: [
        { name: "Attendance", body: "Overall and subject-by-subject attendance, with a monthly trend." },
        { name: "Timetable", body: "Your schedule, redesigned for a phone screen." },
        { name: "Dues", body: "SASTRA and hostel dues tracked in one place." },
        { name: "PYQ Bot", body: "Ask for a subject and get its previous-year question papers." },
        { name: "GATE prep", body: "Preparation material sorted by branch." },
        { name: "Placements", body: "A preparation hub for aptitude, core subjects and interviews." },
      ],
    },
    facts: [
      ["Category", "Education"],
      ["Platforms", "Android, iOS"],
      ["Built by", "Team UniFy"],
      ["Android publisher", "Ashwin Narayanan S"],
      ["iOS publisher", "Yemireddy Amulya"],
      ["Price", "Free"],
      ["iOS version", "14 or later", true],
      ["Last updated", "4 Nov 2026", true],
    ],
    previewAspect: "16/4",
    previewImages: [
      "/images/products/unify/slide-1-dashboard.png",
      "/images/products/unify/slide-2-professors.png",
      "/images/products/unify/slide-3-exams.png",
      "/images/products/unify/slide-4-bot.png",
    ],
    videoSrc: "/images/products/unify/promo.mp4",
  },

  // ─── Carpediem 2026 (26th edition) ───────────────────────────────────────────
  {
    slug: "carpediem",
    name: "Carpediem",
    icon: "/images/products/carpediem/icon.png",
    tagline: "Make today count.",
    summary:
      "The website for Carpediem, SASTRA\u2019s flagship cultural fest. Its 26th edition, Aranya \u2013 Enter the Unexplored, gets a site of its own: the story of the fest, its events, sponsors and merch, and who to call.",
    kind: "Website \u00b7 Cultural fest",
    stamps: [
      { label: "Edition", value: "26th" },
      { label: "Fest dates", value: "4\u20135", suffix: "Oct", note: "Two days" },
    ],
    stampsSource: { text: "From the fest site, read", asOf: "2026-11-20" },
    links: [{ label: "Visit the site", sub: "carpediem.kuruksastra.in", href: "https://carpediem.kuruksastra.in" }],
    features: {
      title: "What\u2019s on the site",
      intro: "Not just a fest website. A fully responsive, scroll-driven experience \u2014 open it on your phone and feel it.",
      items: [
        { name: "The maze", body: "A ball rolls through a 3D maze as you scroll. Navigate the labyrinth to enter the fest \u2014 every pixel of scroll moves it further in. It\u2019s not a gimmick; it sets the mood for Aranya." },
        { name: "The story", body: "Carpediem and this year\u2019s theme, Aranya \u2013 Enter the Unexplored, told as you scroll. Immersive, full-bleed, built for the fest\u2019s energy." },
        { name: "Countdown", body: "Days to go, live on the home page. Events and sponsors all in one glance." },
        { name: "Events", body: "Every event on its own page, led by the flagship Mr./Ms. Freshers. Filter by category, find your stage." },
        { name: "Merch", body: "The Aranya fest tee \u2014 front and back \u2014 \u20b9300. Designed by 300dpi, sold by KS Merchandise." },
        { name: "Sponsors", body: "The brands backing this year\u2019s fest, all in one place." },
      ],
    },
    facts: [
      ["Type", "Website"],
      ["Built for", "Carpediem, SASTRA"],
      ["Edition", "26th", true],
      ["Theme", "Aranya"],
      ["Fest dates", "4\u20135 Oct", true],
      ["Built with", "Next.js"],
      ["Address", "carpediem.kuruksastra.in"],
    ],
    team: [
      { name: "Prajeeth" },
      { name: "Rupam Paul" },
      { name: "Vinothini Kotha" },
      { name: "Praneeth" },
      { name: "Sreya Anil" },
      { name: "Writabrata Dey" },
    ],
    previewImages: [
      "/images/products/carpediem/slide-1.png",
      "/images/products/carpediem/slide-2.jpg",
      "/images/products/carpediem/slide-3.jpg",
      "/images/products/carpediem/merch-back.jpg",
      "/images/products/carpediem/merch-front.jpg",
      "/images/products/carpediem/slide-5.jpg",
    ],
  },

  // ─── Kuruksastra 2026 ────────────────────────────────────────────────────────
  {
    slug: "ks-2026",
    name: "Kuruksastra 2026",
    tagline: "Suzhal — Feel the vortex.",
    summary:
      "The official website for Kuruksastra 2026, SASTRA’s flagship cultural fest. Built around Suzhal (சுழல்) — the Tamil word for vortex — the site pulls you straight into the spiral: three days of music, dance, stage lights, and campus energy.",
    icon: "/images/products/ks-2026/icon.png",
    kind: "Website · Cultural fest",
    stamps: [
      { label: "Edition", value: "2026" },
      { label: "Fest dates", value: "3–5", suffix: "Apr", note: "Three days" },
    ],
    stampsSource: { text: "Details as of", asOf: "2026-11-20" },
    links: [{ label: "Visit the site", sub: "kuruksastra.in", href: "https://kstesting.vercel.app/" }],
    features: {
      title: "What’s on the site",
      intro: "Designed around Suzhal (சுழல்) — a vortex of sound, motion, and three unforgettable days at SASTRA.",
      items: [
        { name: "Suzhal — The Vortex", body: "From the spinning gallery loader to the illustrated vortex centerpiece, motion and depth pull visitors straight into the heart of the fest." },
        { name: "Events & Stages", body: "Cultural, Tamil, music, dance, literary and flagship competitions across three days — complete with schedule, venue, and direct registration." },
        { name: "Pro-Show Tickets", body: "Dedicated auditorium pass booking for headliner nights like Indo Soul Music and Theatre Genie, including combo passes." },
        { name: "Sponsors & Co-Sponsors", body: "Full showcase of the brands and partners powering Kuruksastra 2026." },
        { name: "Contact", body: "Reach the core committee and event coordinators in one place." },
      ],
    },
    facts: [
      ["Type", "Website"],
      ["Built for", "Kuruksastra, SASTRA"],
      ["Edition", "2026", true],
      ["Theme", "Suzhal (சுழல்) · Vortex"],
      ["Fest dates", "3–5 Apr", true],
      ["Built with", "Next.js"],
      ["Address", "kuruksastra.in"],
    ],
    team: [
      { name: "Mohamed Rizvi" },
      { name: "Mohan Raj" },
      { name: "Achudan" },
      { name: "Susheeth Venkantraman" },
      { name: "Balasaradha" },
      { name: "Swathi" },
      { name: "Anoushka" },
      { name: "Kaviya" },
      { name: "Sanjay" },
    ],
    previewImages: [
      "/images/products/ks-2026/suzhal-vortex.jpg",
      "/images/products/ks-2026/loader.jpg",
      "/images/products/ks-2026/demo.mp4",
      "/images/products/ks-2026/events.jpg",
      "/images/products/ks-2026/sponsors.jpg",
      "/images/products/ks-2026/tickets.png",
    ],
  },

  // ─── Nexus 2026 ──────────────────────────────────────────────────────────────
  {
    slug: "nexus-2026",
    name: "Nexus (2026)",
    tagline: "Where ideas connect and coders converge.",
    summary:
      "The classic technical fest of the School of Computing (SoC), organized by the Association of Computing Engineers (ACE) at SASTRA. Held on September 5, 2026, Nexus ’26 brings every cluster of ACE together for hands-on workshops, technical contests, and flagship events.",
    icon: "/images/products/nexus-2026/icon.png",
    kind: "Website · Technical fest",
    stamps: [
      { label: "Edition", value: "2026" },
      { label: "Fest date", value: "5", suffix: "Sep", note: "SoC · ACE SASTRA" },
    ],
    stampsSource: { text: "Details as of", asOf: "2026-11-20" },
    links: [{ label: "Visit the site", sub: "nexus.in", href: "https://acenexus.vercel.app/" }],
    features: {
      title: "What’s on the site",
      intro: "Held on September 5, 2026 — every cluster of ACE uniting for hands-on workshops, technical contests, and flagship events.",
      items: [
        { name: "Cluster Workshops", body: "Hands-on technical workshops and learning sessions conducted by every cluster of ACE — built to spark ideas and sharpen practical skills." },
        { name: "Murder Mystery", body: "A campus-wide deduction contest where teams crack clues, connect evidence, and solve the case under pressure." },
        { name: "SHIP-IT", body: "A fast-paced build-and-deploy sprint — take an idea from scratch to a working, shippable product." },
        { name: "AI Arena", body: "An artificial intelligence showdown testing prompting, modeling, and creative problem-solving." },
        { name: "App Wars", body: "Head-to-head app development where builders design, engineer, and pitch standout products." },
        { name: "Survival", body: "An elimination-style technical gauntlet — outthink and outlast every round to stay in the game." },
      ],
    },
    facts: [
      ["Type", "Website"],
      ["Organised by", "ACE · SoC, SASTRA"],
      ["Built by", "Web Development Team"],
      ["Fest date", "5 Sep 2026", true],
      ["Built with", "Next.js"],
      ["Address", "nexus.in"],
    ],
    previewImages: [
      "/images/products/nexus-2026/hero.png",
      "/images/products/nexus-2026/about-events.png",
      "/images/products/nexus-2026/gallery.jpg",
    ],
  },

  // ─── Carpediem 2025 (25th edition) ───────────────────────────────────────────
  {
    slug: "carpe-2",
    name: "Carpediem 2025",
    tagline: "Pravaah — The Flow of Expressions.",
    summary:
      "The website for the 25th edition of Carpediem, SASTRA’s cultural fest. Built around Pravaah — The Flow of Expressions — an ocean-wave theme celebrating the rhythm of creativity, fiery beats, and two days of festivity on 4th and 5th October.",
    icon: "/images/products/carpediem-2025/icon.png",
    kind: "Website · Cultural fest",
    stamps: [
      { label: "Edition", value: "25th" },
      { label: "Fest dates", value: "4–5", suffix: "Oct", note: "Two days" },
    ],
    stampsSource: { text: "From the fest site, read", asOf: "2026-11-20" },
    links: [{ label: "Visit the site", sub: "carpediem.kuruksastra.in", href: "https://carpedium25old.vercel.app/" }],
    features: {
      title: "What’s on the site",
      intro: "A wave-driven celebration for the 25th edition — flowing from illustrated swells on the landing screen into events, sponsors, and stage energy.",
      items: [
        { name: "Pravaah — The Wave", body: "Inspired by rolling ocean crests and rhythmic wave motifs, the site carries visitors smoothly from the 2025 reveal into the fest." },
        { name: "About Carpediem", body: "The story of the 25th edition — celebrating creativity, talent, and campus moments across deep indigo wave backdrops." },
        { name: "Events", body: "Every competition and stage showcase framed by flowing wave banners, led by the flagship Mr./Ms. Freshers." },
        { name: "Sponsors", body: "The brands and partners backing the 25th edition." },
        { name: "Contact", body: "Reach the core committee and coordinators for the two-day extravaganza." },
      ],
    },
    facts: [
      ["Type", "Website"],
      ["Built for", "Carpediem, SASTRA"],
      ["Edition", "25th", true],
      ["Theme", "Pravaah · The Wave"],
      ["Fest dates", "4–5 Oct", true],
      ["Built with", "React + Vite, Firebase"],
      ["Address", "carpedium25old.vercel.app"],
    ],
    team: [
      { name: "Pranav Ram" },
      { name: "Sarvesh" },
      { name: "Mohamed Rizvi" },
      { name: "Balasaradha" },
      { name: "Kaviya" },
      { name: "Anoushka" },
      { name: "Susheeth Venkantraman" },
      { name: "Sanjay" },
      { name: "Swetha" },
      { name: "Harish Siddartha" },
      { name: "Swathi" },
      { name: "Mohan Raj" },
      { name: "Achudan" },
    ],
    previewImages: [
      "/images/products/carpediem-2025/hero.jpg",
      "/images/products/carpediem-2025/about.jpg",
      "/images/products/carpediem-2025/events.jpg",
    ],
  },
];
