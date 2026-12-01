export interface ProjectLink {
  label: string;
  href: string;
}

export type PreviewVariant = 'pwa' | 'corner' | 'uk-web' | 'elevate';

export interface ProjectSlide {
  type?: 'image' | 'video' | 'crossfade';
  image: string;
  alt?: string;
  imageFit?: 'contain' | 'cover-top';
  video?: string;
  swapImage?: string;
  caption: string;
  badge: string;
  focusTitle: string;
  focusSub: string;
}

export interface ProjectCaseStudy {
  id: string;
  category: string;
  frameHeader: string;
  viewportAspect?: string;
  title: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
  previewVariant: PreviewVariant;
  slides: ProjectSlide[];
}

export interface CapabilityItem {
  id: string;
  index: string;
  heading: string;
  description: string;
  icon: 'prototype' | 'cro' | 'automation';
}

export interface CollaborationTrack {
  id: string;
  badge: string;
  badgeTone: 'emerald' | 'sky';
  title: string;
  description: string;
  bullets: string[];
}

export interface HeroMetric {
  value: string;
  label: string;
  tone: 'neutral' | 'emerald' | 'sky';
}

export interface ProductionIndexItem {
  id: string;
  name: string;
  scope: string;
  market: 'UK' | 'ES';
  href: string;
  preview: string;
}

export const SITE_META = {
  name: 'Facundo Froschauer',
  role: 'UI & Design Engineer',
  email: 'facundo.fros@outlook.com',
  calendlyUrl: 'https://calendly.com/facundo-fros/30min',
  linkedinUrl: 'https://www.linkedin.com/in/facundo-fros',
  statusText: 'Available · Remote (UK / Spain)',
  footerText: '© 2026 Facundo Froschauer · UI & Design Engineer · Leeds, UK (Remote)',
} as const;

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '40+',
    label: 'Production Launches (UK & Spain)',
    tone: 'neutral',
  },
  {
    value: '>90',
    label: 'Mobile Core Web Vitals Out of the Box',
    tone: 'emerald',
  },
  {
    value: '0 → 1',
    label: 'End-to-End Product Delivery',
    tone: 'sky',
  },
];

export const projects: ProjectCaseStudy[] = [
  {
    id: 'b2b-lead-ops-pwa',
    category: 'B2B SaaS & Ad Attribution',
    frameHeader: 'PORTAL // MULTI-TENANT LEAD-OPS PWA',
    title: 'Multi-Tenant B2B Lead-Ops & Ad Attribution PWA',
    description:
      'End-to-end UI/UX and frontend architecture for a 5-module B2B agency portal (Live Overview, Lead Triage, Automated Reports, Call Logs, and Support). Eliminates field-operator friction by decoupling subjective scoring from physical job facts—turning 1-tap mobile selections into real-time conversion signals for Meta CAPI and Google Ads.',
    tags: [
      '1-Tap Cognitive Decoupling',
      'Ad Algorithm Protection',
      'Closed-Loop Attribution',
      'Next.js PWA',
    ],
    links: [
      {
        label: 'Live Interactive Demo ↗',
        href: 'https://www.estudiodigitalpro.com/demo',
      },
    ],
    previewVariant: 'pwa',
    slides: [
      {
        type: 'image',
        image: '/images/projects/pwa-analytics.png',
        caption:
          'Live multi-channel overview tracking 142 leads, £9.06 avg CPL, and 14.87x blended ROAS across Google LSA and Meta Ads.',
        badge: 'KPI OVERVIEW',
        focusTitle: 'Multi-Channel Attribution Grid',
        focusSub: 'Live spend, CPL & ROAS across Google LSA and Meta Ads',
      },
      {
        type: 'image',
        image: '/images/projects/pwa-inbox.png',
        caption:
          'Multi-tenant lead triage queue with instant mobile push alerts, organic channel isolation, and live CAPI/OCI signal badges.',
        badge: 'LEAD TRIAGE',
        focusTitle: 'Multi-Channel Inbox & Alerts',
        focusSub: 'Paid vs organic isolation with instant push notifications',
      },
      {
        type: 'image',
        image: '/images/projects/pwa-qualify.png',
        caption:
          'Mobile-first 1-tap qualification drawer turning physical job selections and £850 closed sales into server-side ad conversions.',
        badge: '1-TAP QUALIFY',
        focusTitle: 'Field Qualification Drawer',
        focusSub: 'Physical job facts mapped deterministically to ad signals',
      },
    ],
  },
  {
    id: 'corner-3d-web',
    category: '0-to-1 Pre-Launch 3D Website',
    frameHeader: 'CORNER™ // PINNED SPATIAL STAGE',
    viewportAspect: 'aspect-[1600/724]',
    title: 'CORNER™ — 3D Product Experience & Spatial WebGL UX',
    description:
      'Interactive D2C combat-athlete hydration pre-launch website built around a "Pinned Spatial Stage" and 4-round fighter HUD narrative. Vertical scroll acts as a 1:1 timeline controller synchronizing DOM cards with real-time React Three Fiber 3D choreography and live flavor lighting states.',
    tags: ['Three.js / R3F', 'GSAP + Lenis', 'Interactive UX'],
    links: [
      {
        label: 'Live Pre-Launch Website ↗',
        href: 'https://corner-hydration.vercel.app/',
      },
    ],
    previewVariant: 'corner',
    slides: [
      {
        type: 'video',
        video: '/images/projects/corner-scroll.mp4',
        image: '/images/projects/corner-flavor-blue.webp',
        caption:
          '1:1 scroll-driven 3D canister choreography gliding seamlessly across all four fighter HUD rounds.',
        badge: 'SCROLL CHOREOGRAPHY',
        focusTitle: 'Pinned Spatial Stage (RD 1 → RD 4)',
        focusSub: 'GSAP ScrollTrigger + Lenis + React Three Fiber',
      },
      {
        type: 'crossfade',
        image: '/images/projects/corner-flavor-blue.webp',
        swapImage: '/images/projects/corner-flavor-green.webp',
        caption:
          'Hover-reactive flavor cards triggering real-time 3D canister label and radial lighting transitions.',
        badge: 'LIVE FLAVOR LIGHTING',
        focusTitle: 'UI-to-WebGL Flavor State Sync',
        focusSub: 'Blue Raspberry ⇄ Watermelon & Mint',
      },
      {
        type: 'image',
        image: '/images/projects/corner-checkout.png',
        caption:
          'High-contrast slide-over cart and checkout drawers engineered for fast D2C conversion without page reloads.',
        badge: 'D2C CONVERSION FLOW',
        focusTitle: 'Gear Selection & Checkout Drawers',
        focusSub: 'Side-by-side cart & Stripe checkout UX',
      },
    ],
  },
  {
    id: 'uk-commercial-cro',
    category: 'UK Commercial CRO & AI Scoping',
    frameHeader: 'MAHONIA DECOR // UK CRO & AI SCOPING SYSTEM',
    title: 'High-Converting UK Web Systems & AI Scoping UX',
    description:
      'Conversion-engineered Next.js web system built for Mahonia Decor (Leeds, UK). Replaces high-friction quote forms with a 4-step interactive Project Scope & Moodboard configurator, instant "Request Fast Callback" shortcuts, and a 24/7 AI scoping assistant that qualifies residential and commercial enquiries around the clock.',
    tags: ['CRO Engineering', '4-Step Scope Builder', '24/7 AI Lead Assistant', '>90 Web Vitals'],
    links: [
      {
        label: 'Mahonia Decor ↗',
        href: 'https://www.mahoniadecor.co.uk/',
      },
    ],
    previewVariant: 'uk-web',
    slides: [
      {
        type: 'image',
        image: '/images/projects/mahonia-hero.webp',
        caption:
          'Conversion-focused architectural hero combining Checkatrade trust signals, direct quote triggers, and dual WhatsApp / AI chat entry points.',
        badge: 'CRO HERO',
        focusTitle: 'High-Intent UK Service Positioning',
        focusSub: 'Checkatrade trust bar + instant quote & callback entry points',
      },
      {
        type: 'image',
        image: '/images/projects/mahonia-ai-assistant.webp',
        caption:
          '24/7 conversational AI scoping assistant offering guided project intake, interactive brief handoff, and 1-click decorator callbacks.',
        badge: '24/7 AI ASSISTANT',
        focusTitle: 'Conversational Scoping & Callback Drawer',
        focusSub: 'Qualifies scope & location or escalates to fast callback',
      },
      {
        type: 'image',
        image: '/images/projects/mahonia-scoping-brief.webp',
        caption:
          '4-step interactive Project Scope & Moodboard configurator with visual space selection and an instant "Request Fast Callback" bypass.',
        badge: '4-STEP BRIEF',
        focusTitle: 'Interactive Project Scope & Moodboard UX',
        focusSub: 'Space → Condition → Finish → Photos in under 60 seconds',
      },
    ],
  },
  {
    id: 'elevateup-internal-crm',
    category: 'INTERNAL OPERATIONS SAAS · ETHERCORE',
    frameHeader: 'ELEVATEUP · ETHERCORE // INTERNAL CRM & AI PLAYBOOKS',
    title: 'ElevateUp — Internal Agency CRM & AI Playbook Workspace',
    description:
      'Custom internal operations platform designed and engineered for EtherCore to streamline multi-client delivery across UK commercial accounts. Centralizes concurrent project tracking, priority-coded Kanban task pipelines, and a shared MEDDPICC AI prompt library—eliminating spreadsheet bottlenecks for internal delivery and client-facing ops teams.',
    tags: ['Internal Web App', 'Dashboard UI', 'AI Workflow Tools'],
    links: [
      {
        label: 'Live Interactive Demo ↗',
        href: 'https://elevate-up-app.vercel.app/',
      },
    ],
    previewVariant: 'elevate',
    slides: [
      {
        type: 'image',
        image: '/images/projects/elevate-tasks.jpg',
        alt: 'ElevateUp priority-coded Kanban task board and sprint KPIs',
        imageFit: 'cover-top',
        caption:
          'Priority-coded Kanban pipeline and live sprint KPIs tracking active EtherCore client deliverables.',
        badge: 'TASKS & KANBAN',
        focusTitle: 'Priority-Coded Kanban & Sprint KPIs',
        focusSub: 'Live deliverable tracking across EtherCore accounts',
      },
      {
        type: 'image',
        image: '/images/projects/elevate-prompts.jpg',
        alt: 'ElevateUp shared MEDDPICC and sales operations AI prompt library',
        imageFit: 'cover-top',
        caption:
          'Shared MEDDPICC discovery, QBR, and outbound AI prompt library with instant category filtering.',
        badge: 'MEDDPICC AI',
        focusTitle: 'Shared AI Prompt & Playbook Library',
        focusSub: 'Discovery, QBR & outbound templates with instant filtering',
      },
      {
        type: 'image',
        image: '/images/projects/elevate-overview.jpg',
        alt: 'ElevateUp executive overview with multi-project analytics and milestones',
        imageFit: 'cover-top',
        caption:
          'Real-time operational telemetry tracking multi-project completion, task velocity, and client milestones.',
        badge: 'TELEMETRY',
        focusTitle: 'Executive Multi-Project Overview',
        focusSub: 'Completion rates, weekly velocity & client milestones',
      },
    ],
  },
];

export const capabilities: CapabilityItem[] = [
  {
    id: 'rapid-prototyping',
    index: '01',
    heading: '01 / 0-to-1 UI & Rapid Prototyping',
    description:
      'Code-first design in Next.js, Astro, and Tailwind CSS using AI-assisted IDE workflows—delivering live, clickable Vercel staging builds instead of static slide decks.',
    icon: 'prototype',
  },
  {
    id: 'cro-performance',
    index: '02',
    heading: '02 / CRO Engineering & Web Performance',
    description:
      'Conversion-focused landing architectures, interactive scoping tools, and sub-second mobile performance (>90 Web Vitals) engineered to lower paid acquisition costs.',
    icon: 'cro',
  },
  {
    id: 'b2b-automation',
    index: '03',
    heading: '03 / B2B Web Apps & Workflow Automation',
    description:
      'Multi-tenant PWAs, internal operational dashboards, 24/7 web/WhatsApp lead assistants, and closed-loop server-side attribution (Meta CAPI & Google OCI).',
    icon: 'automation',
  },
];

export const collaborationTracks: CollaborationTrack[] = [
  {
    id: 'product-growth-teams',
    badge: '100% Remote · Full-Time or B2B Contract',
    badgeTone: 'emerald',
    title: 'Product & Growth Teams',
    description:
      'Looking for a hands-on UI / Design Engineer or CRO Frontend Builder in the UK or Spain? I embed directly into product, startup, or growth teams to design, prototype, and ship production interfaces with zero handoff friction.',
    bullets: [
      'B2B SaaS & Startup Product Teams',
      '0-to-1 MVP & Feature Prototyping',
      'CRO & Landing System Ownership',
    ],
  },
  {
    id: 'digital-performance-agencies',
    badge: 'White-Label Delivery Partner',
    badgeTone: 'sky',
    title: 'Digital & Performance Agencies',
    description:
      "Need dependable overflow capacity without in-house hiring overhead? I operate silently under your agency's brand to deliver high-converting Astro/Next.js builds, custom client PWAs, and ad-ready tracking infrastructure on predictable timelines.",
    bullets: [
      '100% White-Label Fulfillment',
      'Turnkey Astro & Next.js Builds',
      'Server-Side CAPI & OCI Ready',
    ],
  },
];

export const productionIndex: ProductionIndexItem[] = [
  {
    id: 'estudio-digital-pro',
    name: 'Estudio Digital Pro',
    scope: 'Performance Agency Lead-Gen Site & Funnels',
    market: 'ES',
    href: 'https://www.estudiodigitalpro.com/',
    preview: '/images/index/edp-web.webp',
  },
  {
    id: 'indomath',
    name: 'Indomath',
    scope: 'EdTech Learning Platform & Interactive UX',
    market: 'ES',
    href: 'https://indomath.es/',
    preview: '/images/index/indomath.webp',
  },
  {
    id: 'betterself-physio',
    name: 'BetterSelf Physio',
    scope: 'Healthcare Web Platform & Cliniko Booking UX',
    market: 'UK',
    href: 'https://www.betterselfphysio.co.uk/',
    preview: '/images/index/betterself.webp',
  },
  {
    id: 'caspian-renovations',
    name: 'Caspian Renovations',
    scope: 'Home Renovation Showcase & Quote UX',
    market: 'UK',
    href: 'https://www.caspianrenovations.co.uk/',
    preview: '/images/index/caspian.webp',
  },
  {
    id: 'mudanzas-palma',
    name: 'Mudanzas Palma',
    scope: 'Sub-Second PPC Landing & Quote Funnel',
    market: 'ES',
    href: 'https://www.mudanzaspalma.es/',
    preview: '/images/index/palma.webp',
  },
  {
    id: 'plataformas-la-terra',
    name: 'Plataformas La Terra',
    scope: 'Industrial Equipment Lead Capture UX',
    market: 'ES',
    href: 'https://www.plataformaslaterra.es/',
    preview: '/images/index/laterra.webp',
  },
  {
    id: 'meson-la-pepa',
    name: 'Mesón La Pepa',
    scope: 'Hospitality UI, Digital Menu & GSAP Motion',
    market: 'UK',
    href: 'https://www.mesonlapepa.co.uk/',
    preview: '/images/index/meson.webp',
  },
  {
    id: 'espacio-qualia',
    name: 'Espacio Qualia',
    scope: 'Arts Collective Web Experience & Event Showcase UX',
    market: 'ES',
    href: 'https://www.espacioqualia.com/',
    preview: '/images/index/espacio-qualia.webp',
  },
];
