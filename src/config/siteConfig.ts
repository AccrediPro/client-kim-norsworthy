// src/config/siteConfig.ts
// Centralized configuration for Kim Norsworthy's functional medicine coaching site.
// ALL content sourced from client intake form — zero fabrication.

export const siteConfig = {
  // ─── Coach Identity ───────────────────────────────────────────────────────
  coach: {
    name: "Kim Norsworthy",
    firstName: "Kim",
    title: "Certified Functional Medicine Coach",
    email: "knorsworthy14@gmail.com",
    phone: "+19792030646",
    location: "",
  },

  // ─── Site Metadata ────────────────────────────────────────────────────────
  site: {
    name: "Kim Norsworthy — Certified Functional Medicine Coach",
    description:
      "I am a Certified Functional Medicine Coach helping women in their 40s and 50s who feel they have tried everything and nothing seems to work. My program, 3 Months to a Better You, offers a personalized path to lasting wellness.",
    ogImage: "/images/og-default.jpg",
  },

  // ─── Brand Colors ─────────────────────────────────────────────────────────
  brand: {
    primary: "#6B9E8A",
    accent: "#7BA7C2",
    mint: "#A8D5BA",
    cream: "#FDF8F0",
  },

  // ─── Images ───────────────────────────────────────────────────────────────
  images: {
    portrait: "/images/generated/section-bg-wellness.jpg",
    hero: "/images/generated/hero-variant-1.jpg",
    ogDefault: "/images/og-default.jpg",
  },

  // ─── Social Media ─────────────────────────────────────────────────────────
  social: [] as Array<{ name: string; url: string; iconPath: string; iconSvg: string }>,

  // ─── Stats & Credentials ──────────────────────────────────────────────────
  stats: {
    yearsExperience: "",
    certifications: 2,
    processSteps: 0,
  },

  statsBar: [] as Array<{ number: string; label: string; icon: string }>,

  credentialBadges: [
    { abbr: "FM-FC\u2122", full: "Functional Medicine Foundations Certified" },
    { abbr: "NASM CPT", full: "NASM Certified Personal Trainer" },
  ],

  // ─── Certifications (used in AboutPreview & about.astro) ─────────────────
  certifications: [
    {
      title: "Functional Medicine Foundations Certified (FM-FC\u2122)",
      label: "FM-FC\u2122",
      description: "Functional Medicine Foundations Certified — focused on root-cause healing and personalized wellness protocols",
      variant: "default" as const,
    },
    {
      title: "NASM Certified Personal Trainer",
      label: "NASM CPT",
      description: "NASM Certified Personal Trainer with expertise in fitness programming and exercise science",
      variant: "outline" as const,
    },
  ],

  // ─── Bio / Story ──────────────────────────────────────────────────────────
  bio: {
    pullquote:
      "I found what used to work was no longer working. My labs were coming back as normal and my doctor was pretty much saying this is how it is going to be.",
    storyPreview:
      "After being diagnosed with Type 2 diabetes, I needed to make changes because I did not want to live a life where I depended on medication. Since that diagnosis, I had a total hysterectomy which sent me into medical menopause immediately. I found what used to work was no longer working.",
    storyParagraphs: [
      "After being diagnosed with Type 2 diabetes, I needed to make changes because I did not want to live a life where I depended on medication. Since that diagnosis, I had a total hysterectomy which sent me into medical menopause immediately. I found what used to work was no longer working.",
      "My labs were coming back as normal and my doctor was pretty much saying this is how it is going to be. This led me into further research to dig down deeper because I knew life had to be more enjoyable than where I was.",
      "This is why I wanted to be a coach in this area to help others who feel the same way I did.",
    ],
    differentiator:
      "I partner with you along your journey and make adjustments to your plan along the way.",
    holisticAspects: ["Functional Medicine", "Personal Training", "Nutrition", "Hormonal Health", "Menopause Support", "Diabetes Management"],
    holisticQuote:
      "I knew life had to be more enjoyable than where I was.",
  },

  // ─── Services ─────────────────────────────────────────────────────────────
  servicesPreview: [
    {
      title: "Free Discovery Call",
      description:
        "Book a free call with me first to discuss your health concerns, your goals, and whether working together is the right fit. No pressure, no commitment — just a real conversation.",
      icon: `<svg class="w-10 h-10" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" /></svg>`,
      price: "FREE",
      priceNote: "No commitment required",
      popular: false,
      href: "/contact",
    },
    {
      title: "3 Months to a Better You",
      description:
        "A comprehensive 3-month coaching program with 12 weekly video calls, email support, and a workbook to help you achieve lasting wellness results.",
      icon: `<svg class="w-10 h-10" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>`,
      price: "$1,000",
      priceNote: "Or 3 monthly payments of $350",
      popular: true,
      href: "/contact",
    },
  ],

  servicesDetail: [
    {
      id: "discovery-call",
      title: "Free Discovery Call",
      subtitle: "Your First Step to a Better You",
      price: "FREE",
      duration: "",
      description:
        "Book a free call with me first to discuss your health concerns, your goals, and whether working together is the right fit. I want to understand where you are and how I can help.",
      features: [
        "Discuss your health goals and challenges",
        "Understand whether we're a good fit",
        "Learn about 3 Months to a Better You",
        "No commitment required",
      ],
      idealFor:
        "Women in their 40s and 50s who feel they have tried everything and nothing seems to work — and want to explore a new approach.",
      icon: `<svg class="w-12 h-12" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" /></svg>`,
    },
    {
      id: "3-months-better-you",
      title: "3 Months to a Better You",
      subtitle: "A Comprehensive Transformation Program",
      price: "$1,000",
      duration: "3 months (12 weekly video calls)",
      description:
        "A personalized 3-month coaching program designed to help you reclaim your health and feel like yourself again. I partner with you along your journey and make adjustments to your plan along the way.",
      features: [
        "12 weekly video calls",
        "Email support throughout your journey",
        "Comprehensive workbook",
        "Personalized wellness plan",
        "Ongoing adjustments based on your progress",
        "Payment plan: 3 monthly payments of $350",
      ],
      idealFor:
        "Women with a career in their 40s and 50s and beyond who feel they have tried everything and nothing seems to work for them.",
      icon: `<svg class="w-12 h-12" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>`,
    },
  ],

  // ─── Services CTA ─────────────────────────────────────────────────────────
  servicesCta: "",

  // ─── Testimonials ─────────────────────────────────────────────────────────
  testimonials: [] as Array<{ name: string; role: string; outcome: string; content: string }>,

  // ─── Who I Work With ──────────────────────────────────────────────────────
  whoIWorkWithTraits: [
    "Women who have a career in their 40s and 50s and beyond",
    "Those who feel they have tried everything and nothing seems to work",
    "Women navigating menopause or medical menopause",
    "Anyone managing Type 2 diabetes or pre-diabetes",
    "Women who want a partner on their wellness journey, not a one-size-fits-all approach",
    "Those looking for adjustments and support along the way, not just a generic plan",
  ],

  // ─── Process Steps ────────────────────────────────────────────────────────
  processSteps: [] as Array<{ number: string; title: string; description: string; icon: string }>,

  approachItems: [] as Array<{ icon: string; title: string; description: string }>,

  // ─── FAQ ──────────────────────────────────────────────────────────────────
  faq: [
    {
      question: "I can't afford it — is there a payment plan?",
      answer:
        "I understand that investing in your health is a big decision. The 3 Months to a Better You program is $1,000, and I offer a payment plan of 3 monthly payments of $350 to make it more manageable. Your health is worth the investment, and I'm here to make sure you get real results.",
    },
    {
      question: "I don't have time — can I still do this?",
      answer:
        "I designed this program specifically for busy women with careers. The weekly video calls are flexible and can be scheduled around your life. Plus, with email support, you can reach out whenever questions come up — on your own time.",
    },
    {
      question: "I've tried everything already — how is this different?",
      answer:
        "I hear this a lot, and I understand because I felt the same way. What makes my approach different is that I partner with you along your journey and make adjustments to your plan along the way. This isn't a cookie-cutter program — it's personalized to you, and I adapt as we go based on how your body responds.",
    },
  ],

  // ─── Booking / Scheduling ─────────────────────────────────────────────────
  booking: {} as Record<string, string>,

  // ─── SchemaOrg defaults ───────────────────────────────────────────────────
  schema: {
    name: "Kim Norsworthy — Certified Functional Medicine Coach",
    description:
      "Certified Functional Medicine Coach helping women in their 40s and 50s who feel they have tried everything and nothing seems to work. FM-FC\u2122 and NASM Certified Personal Trainer.",
    jobTitle: "Certified Functional Medicine Coach",
    priceRange: "$$",
    fallbackUrl: "https://kim-norsworthy.accredipro-sites.com",
    knowsAbout: [
      "Functional Medicine",
      "Personal Training",
      "Type 2 Diabetes",
      "Menopause Support",
      "Medical Menopause",
      "Women's Health",
      "Nutrition",
      "Hormonal Health",
      "Wellness Coaching",
    ],
  },
} as const;
