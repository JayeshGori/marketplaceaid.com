export interface Project {
  slug: string;
  title: string;
  industry: string;
  category: "Web" | "Mobile App" | "E-Commerce" | "Branding" | "Ads & Growth" | "SaaS";
  services: string[];
  description: string;
  story: string;
  metrics: { label: string; value: string }[];
  gradient: string;
  tag: string;
  featured?: boolean;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export const projects: Project[] = [
  {
    slug: "nissanol",
    title: "Nissanol",
    industry: "Automotive Lubricants",
    category: "Web",
    services: ["Website", "Mobile App", "Dealer Portal", "SEO"],
    description:
      "Built a unified digital ecosystem for Nissanol — a modern corporate website, a dealer mobile app for real-time order management, and a customer-facing product catalog with SKU search.",
    story:
      "Nissanol needed to move its entire dealer network online while also creating a premium brand website that matches the quality of its lubricants. We delivered a Next.js marketing site, a React Native app for dealer ordering, and integrated both with their existing ERP.",
    metrics: [
      { label: "Dealer Orders", value: "+260%" },
      { label: "Order Processing Time", value: "-78%" },
      { label: "Page 1 Keywords", value: "120+" },
    ],
    gradient: "from-orange-500 via-red-500 to-amber-600",
    tag: "Featured · Web + App",
    featured: true,
    testimonial: {
      quote:
        "Marketplace Aid rebuilt our entire digital presence — website, dealer app, and product catalog — in under 4 months. Dealer ordering went from phone calls and WhatsApp to a clean mobile workflow. Order volume nearly tripled.",
      author: "Nissanol Team",
      role: "Sales & Distribution Leadership",
    },
  },
  {
    slug: "apex-metalworks",
    title: "Apex Metalworks",
    industry: "Industrial Manufacturing",
    category: "Web",
    services: ["Website", "Technical SEO", "Lead Management"],
    description:
      "B2B manufacturer website with technical product catalogs, case studies library, and lead-qualified inquiry flow integrated into their CRM.",
    story:
      "A 40-year-old metal fabrication company with zero digital presence. We built a technical marketing site that ranks for 85+ industry keywords and captures qualified RFQs directly into their sales pipeline.",
    metrics: [
      { label: "Organic Traffic", value: "+320%" },
      { label: "Qualified RFQs", value: "+180%" },
      { label: "Page 1 Rankings", value: "85" },
    ],
    gradient: "from-stone-500 via-zinc-500 to-gray-600",
    tag: "B2B · SEO-First",
    testimonial: {
      quote:
        "We went from invisible online to ranking on page 1 for our most important keywords. The RFQ flow they built now delivers better-qualified leads than our trade show booth — at a fraction of the cost.",
      author: "Procurement & Sales Lead",
      role: "Apex Metalworks",
    },
  },
  {
    slug: "saffron-bliss",
    title: "Saffron Bliss",
    industry: "D2C Gourmet Foods",
    category: "E-Commerce",
    services: ["Shopify", "Amazon A+", "Meta Ads", "Brand"],
    description:
      "D2C spice and gourmet brand with conversion-focused Shopify storefront, premium Amazon A+ content, and performance-driven Meta ad campaigns.",
    story:
      "Family-run gourmet brand with a great product but flat online sales. We rebuilt their storefront, launched Amazon with A+ content, and scaled Meta ads — quadrupling monthly revenue in 6 months.",
    metrics: [
      { label: "Online Revenue", value: "4x" },
      { label: "Amazon Conversion", value: "+38%" },
      { label: "Meta ROAS", value: "5.2x" },
    ],
    gradient: "from-amber-500 via-orange-500 to-red-500",
    tag: "4x Revenue",
    testimonial: {
      quote:
        "In six months they built us a storefront, launched Amazon, and ran ads that 4x'd our online revenue. They feel like our in-house growth team — just faster and sharper.",
      author: "Founder",
      role: "Saffron Bliss",
    },
  },
  {
    slug: "leadflow-crm",
    title: "LeadFlow CRM",
    industry: "B2B SaaS",
    category: "SaaS",
    services: ["Web", "Performance Max", "Lead Mgmt"],
    description:
      "B2B SaaS platform site with integrated Performance Max campaigns and a full lead scoring + sales pipeline setup.",
    story:
      "SaaS startup stuck at $25K MRR. We rebuilt the marketing site, launched Performance Max campaigns, and set up their CRM with automated lead scoring — helping them reach $100K MRR in 14 months.",
    metrics: [
      { label: "MRR Growth", value: "4x" },
      { label: "Demo Bookings", value: "+310%" },
      { label: "SQL Rate", value: "+78%" },
    ],
    gradient: "from-blue-500 via-cyan-500 to-sky-400",
    tag: "$25K → $100K MRR",
    testimonial: {
      quote:
        "The Performance Max setup alone paid for itself in 3 weeks. And the CRM workflow they built means our reps spend time closing, not chasing. We hit $100K MRR six months ahead of plan.",
      author: "Head of Growth",
      role: "LeadFlow CRM",
    },
  },
  {
    slug: "urban-wellness",
    title: "Urban Wellness Clinic",
    industry: "Healthcare & Wellness",
    category: "Ads & Growth",
    services: ["Web", "Local SEO", "Google Ads", "Social"],
    description:
      "Multi-location wellness clinic with new website, local SEO setup, Google Ads campaigns, and Instagram content strategy.",
    story:
      "3-location wellness clinic struggling with appointment bookings. We built a conversion-focused site, ranked them for local searches, and launched Google Ads + Reels content — 5x'ing monthly appointments.",
    metrics: [
      { label: "Appointments", value: "5x" },
      { label: "Local Pack Rankings", value: "Top 3" },
      { label: "Cost / Appointment", value: "-62%" },
    ],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    tag: "Local Growth",
    testimonial: {
      quote:
        "We booked more appointments in our first month working with them than the previous three months combined. The content strategy turned our Instagram into a genuine lead source.",
      author: "Clinic Director",
      role: "Urban Wellness",
    },
  },
  {
    slug: "boldbite-foods",
    title: "BoldBite Foods",
    industry: "FMCG / Snacks",
    category: "Ads & Growth",
    services: ["Amazon", "Google Shopping", "Perf Max"],
    description:
      "Snack food FMCG brand with Amazon storefront optimization, Google Shopping feed, and Performance Max campaigns across SKUs.",
    story:
      "Regional snack brand going national. We optimized 120+ Amazon listings, launched Google Shopping across their full catalog, and managed Performance Max for aggressive scaling.",
    metrics: [
      { label: "Amazon ROAS", value: "7.1x" },
      { label: "Shopping Clicks", value: "+420%" },
      { label: "New Markets", value: "8 states" },
    ],
    gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    tag: "7x ROAS",
    testimonial: {
      quote:
        "Their team turned our Amazon listings into a lead engine. We expanded into 8 new states in a year and Amazon is now our #1 channel by revenue.",
      author: "Marketing Head",
      role: "BoldBite Foods",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const projectCategories = ["All", "Web", "E-Commerce", "Mobile App", "SaaS", "Ads & Growth"];
