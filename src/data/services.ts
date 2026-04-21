import type { LucideIcon } from "lucide-react";
import {
  Globe,
  Smartphone,
  ShoppingCart,
  Package,
  BarChart3,
  Share2,
  Users,
  Code,
  Palette,
  Search,
  Video,
  ShoppingBag,
  TrendingUp,
  Image,
  Megaphone,
} from "lucide-react";

export interface Service {
  slug: string;
  category: "Development" | "Marketplace" | "Advertising" | "Social & Growth";
  icon: LucideIcon;
  title: string;
  shortDescription: string;
  hero: {
    tagline: string;
    headline: string;
    subheadline: string;
  };
  overview: string;
  benefits: { title: string; description: string }[];
  features: string[];
  process: { step: string; title: string; description: string }[];
  technologies?: string[];
  pricing?: { tier: string; price: string; note: string; includes: string[] }[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  // DEVELOPMENT
  {
    slug: "website-development",
    category: "Development",
    icon: Globe,
    title: "Website Development",
    shortDescription:
      "Custom, responsive, conversion-focused websites that load fast, rank well, and turn visitors into customers.",
    hero: {
      tagline: "— Web Development",
      headline: "Websites That Load Fast, Look Stunning & Convert Visitors.",
      subheadline:
        "We design and develop modern, mobile-first websites built on Next.js, React, and headless CMS stacks. Every site ships SEO-ready and performance-tuned.",
    },
    overview:
      "Your website is often the first impression customers have of your brand. We build websites that are fast, flexible, and conversion-focused — engineered to rank in search, convert visitors, and scale as your business grows. From startup landing pages to complex corporate platforms, we deliver pixel-perfect experiences that drive real results.",
    benefits: [
      {
        title: "Lightning-Fast Load Times",
        description: "95+ Lighthouse scores. Optimized images, lazy loading, and edge caching.",
      },
      {
        title: "SEO-Ready Foundation",
        description:
          "Semantic HTML, structured data, sitemaps, and clean URLs built in from day one.",
      },
      {
        title: "Mobile-First Design",
        description: "Every pixel crafted for mobile, tablet, and desktop — no compromises.",
      },
      {
        title: "Conversion-Focused UX",
        description: "Strategic CTAs, clear hierarchy, and user flows that guide toward action.",
      },
    ],
    features: [
      "Custom UI/UX design",
      "Responsive across all devices",
      "Next.js / React / Framer",
      "Headless CMS integration",
      "SEO optimization",
      "Performance tuning (95+ Lighthouse)",
      "Analytics & conversion tracking",
      "Contact form & lead capture",
      "Blog / CMS ready",
      "Multi-language support",
      "Accessibility (WCAG)",
      "Post-launch support",
    ],
    process: [
      {
        step: "01",
        title: "Discovery",
        description: "Deep-dive into your brand, audience, and business goals.",
      },
      {
        step: "02",
        title: "Design",
        description: "Wireframes, mockups, and interactive prototypes for approval.",
      },
      {
        step: "03",
        title: "Develop",
        description: "Clean code, tested components, and staging environment.",
      },
      {
        step: "04",
        title: "Launch & Optimize",
        description: "Go live, monitor, and iterate based on real user data.",
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "TailwindCSS", "Framer", "Sanity", "Contentful", "Vercel"],
    pricing: [
      {
        tier: "Starter",
        price: "$1,500",
        note: "Perfect for small businesses",
        includes: ["Up to 5 pages", "Responsive design", "Contact form", "Basic SEO", "1 month support"],
      },
      {
        tier: "Professional",
        price: "$4,500",
        note: "Most popular for growing brands",
        includes: [
          "Up to 15 pages",
          "Custom design",
          "CMS integration",
          "Blog setup",
          "Advanced SEO",
          "3 months support",
        ],
      },
      {
        tier: "Enterprise",
        price: "Custom",
        note: "Complex platforms & integrations",
        includes: [
          "Unlimited pages",
          "Custom integrations",
          "E-commerce ready",
          "Multi-language",
          "Performance SLA",
          "Dedicated manager",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does it take to build a website?",
        a: "Standard business sites take 3-4 weeks. Complex platforms or e-commerce builds take 6-10 weeks.",
      },
      {
        q: "Do you provide hosting?",
        a: "Yes — we deploy on premium infrastructure (Vercel, AWS) with global CDN for fast load times worldwide.",
      },
      {
        q: "Can I update content myself?",
        a: "Absolutely. We integrate a headless CMS so your team can edit content without touching code.",
      },
    ],
  },

  {
    slug: "app-development",
    category: "Development",
    icon: Smartphone,
    title: "Mobile App Development",
    shortDescription:
      "Native Android & iOS apps with smooth performance, beautiful UI, and scalable architecture.",
    hero: {
      tagline: "— App Development",
      headline: "Apps People Actually Want to Use.",
      subheadline:
        "Native iOS, Android, and cross-platform apps built with React Native and Flutter. From MVP to App Store launch.",
    },
    overview:
      "We build mobile apps that users love — fast, reliable, and beautifully designed. Whether you need a native iOS/Android app or a cross-platform solution, our team delivers production-grade apps with clean architecture, push notifications, analytics, and App Store optimization.",
    benefits: [
      { title: "Cross-Platform Efficiency", description: "One codebase, both iOS & Android. Faster delivery and easier maintenance." },
      { title: "Native-Level Performance", description: "Smooth 60fps animations, native modules, and optimized state management." },
      { title: "Scalable Architecture", description: "Clean code that supports millions of users without rewrites." },
      { title: "App Store Optimization", description: "ASO-ready metadata, screenshots, and submission support." },
    ],
    features: [
      "Native iOS (Swift)",
      "Native Android (Kotlin)",
      "React Native",
      "Flutter",
      "Push notifications",
      "In-app payments",
      "Analytics integration",
      "Offline mode",
      "Deep linking",
      "Authentication (OAuth, biometric)",
      "Admin dashboard",
      "App Store submission",
    ],
    process: [
      { step: "01", title: "Strategy", description: "Feature prioritization, platform selection, and MVP scoping." },
      { step: "02", title: "UX/UI Design", description: "Platform-native design patterns and interactive prototypes." },
      { step: "03", title: "Development", description: "Sprint-based agile development with weekly demos." },
      { step: "04", title: "Test & Launch", description: "QA, beta testing, and App Store submission." },
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Supabase"],
    faqs: [
      { q: "Native or cross-platform?", a: "Depends on your needs — we recommend cross-platform for MVPs and fast go-to-market, native for performance-critical apps." },
      { q: "Who handles App Store submissions?", a: "We do. We handle binary signing, metadata, screenshots, and review responses." },
    ],
  },

  {
    slug: "ecommerce-development",
    category: "Development",
    icon: ShoppingCart,
    title: "E-Commerce Development",
    shortDescription:
      "Full-featured online stores with payment integration, inventory management, and growth-ready architecture.",
    hero: {
      tagline: "— E-Commerce",
      headline: "Online Stores Built to Sell.",
      subheadline:
        "Shopify, WooCommerce, and custom headless commerce — built for conversions, speed, and scale.",
    },
    overview:
      "Turn browsers into buyers with a storefront designed for conversion. We build fast, beautiful e-commerce sites on Shopify, WooCommerce, or custom headless stacks — complete with inventory, payments, shipping, and marketing integrations.",
    benefits: [
      { title: "Conversion-Optimized Checkout", description: "Streamlined flows that reduce cart abandonment by up to 40%." },
      { title: "Unlimited Products", description: "Scale from 10 to 10,000 SKUs without performance hit." },
      { title: "Payment & Shipping", description: "Stripe, Razorpay, PayPal, Shiprocket — fully integrated." },
      { title: "Marketing Ready", description: "Email, abandoned cart, Google Shopping feeds, Meta Catalog — all connected." },
    ],
    features: [
      "Shopify / Shopify Plus",
      "WooCommerce",
      "Headless commerce",
      "Custom checkout",
      "Inventory management",
      "Multi-currency & multi-language",
      "Product filters & search",
      "Customer accounts",
      "Order tracking",
      "Tax & shipping rules",
      "Analytics & reports",
      "Marketing integrations",
    ],
    process: [
      { step: "01", title: "Discovery", description: "Product catalog, target markets, and platform choice." },
      { step: "02", title: "Design", description: "Brand-aligned storefront with optimized product pages." },
      { step: "03", title: "Build", description: "Development, payment setup, and third-party integrations." },
      { step: "04", title: "Launch & Scale", description: "Launch, train your team, and scale with marketing." },
    ],
    technologies: ["Shopify", "WooCommerce", "Magento", "Next.js Commerce", "Stripe", "Razorpay"],
    faqs: [
      { q: "Shopify or custom?", a: "Shopify for faster launch & lower maintenance; custom headless for unique UX or complex needs." },
      { q: "Do you migrate existing stores?", a: "Yes — we migrate products, customers, orders, and SEO from any platform." },
    ],
  },

  {
    slug: "custom-software",
    category: "Development",
    icon: Code,
    title: "Custom Software Development",
    shortDescription: "Tailored software solutions — from internal tools and dashboards to full SaaS platforms.",
    hero: {
      tagline: "— Custom Software",
      headline: "Software Built for Your Business.",
      subheadline: "When off-the-shelf doesn't cut it — we build custom tools, dashboards, and SaaS platforms.",
    },
    overview:
      "Every business has unique workflows. We build custom software — internal dashboards, SaaS platforms, CRMs, automation tools — engineered to solve your specific problems with clean code, scalable architecture, and modern UX.",
    benefits: [
      { title: "Purpose-Built", description: "Software that fits your exact workflow — no workarounds needed." },
      { title: "Scalable Architecture", description: "Built to grow with your business from 10 users to 10,000." },
      { title: "Secure by Design", description: "Enterprise-grade security, RBAC, and compliance-ready." },
      { title: "Full Ownership", description: "You own the code, data, and infrastructure — no vendor lock-in." },
    ],
    features: [
      "Admin dashboards",
      "Internal tools",
      "SaaS platforms",
      "CRM & ERP systems",
      "Workflow automation",
      "API integrations",
      "Real-time features",
      "Role-based access",
      "Data visualization",
      "Custom reports",
      "Cloud deployment",
      "Ongoing maintenance",
    ],
    process: [
      { step: "01", title: "Requirements", description: "Deep workflow mapping and technical scoping." },
      { step: "02", title: "Architecture", description: "System design, tech stack, and database schema." },
      { step: "03", title: "Build & Test", description: "Agile sprints, QA, and staging environment." },
      { step: "04", title: "Deploy & Support", description: "Cloud deployment and ongoing maintenance." },
    ],
    technologies: ["Next.js", "Node.js", "Python", "PostgreSQL", "AWS", "Docker"],
    faqs: [
      { q: "Do I get source code?", a: "Yes — you own 100% of the code and IP." },
      { q: "Ongoing maintenance?", a: "Available as a monthly retainer covering bugs, updates, and new features." },
    ],
  },

  // MARKETPLACE
  {
    slug: "amazon-listing",
    category: "Marketplace",
    icon: Package,
    title: "Amazon Product Listing",
    shortDescription:
      "SEO-optimized Amazon listings with keyword-rich titles, compelling bullets, and conversion-focused descriptions.",
    hero: {
      tagline: "— Amazon Listings",
      headline: "Amazon Listings That Rank & Convert.",
      subheadline:
        "Keyword-researched, SEO-optimized product listings that climb Amazon search results and turn browsers into buyers.",
    },
    overview:
      "Great products lose to bad listings every day. We craft Amazon listings that rank for high-volume keywords, communicate your product's value clearly, and convert traffic into sales. From keyword research to image optimization, we handle the full listing stack.",
    benefits: [
      { title: "Higher Search Ranking", description: "Strategic keyword placement moves listings to page 1." },
      { title: "Higher Conversion Rates", description: "Persuasive copy and visual hierarchy boost CTR and add-to-cart." },
      { title: "Fewer Returns", description: "Accurate, detailed listings set right expectations and reduce returns." },
      { title: "Brand Authority", description: "Professional listings position your brand as trustworthy and premium." },
    ],
    features: [
      "Keyword research (Helium 10)",
      "Optimized titles (200 char)",
      "5 persuasive bullet points",
      "HTML product descriptions",
      "Backend search terms",
      "Main & secondary image optimization",
      "Infographic creation",
      "Lifestyle photography briefs",
      "Competitor analysis",
      "Review monitoring",
      "Listing audits",
      "A/B split testing",
    ],
    process: [
      { step: "01", title: "Research", description: "Keyword mining, competitor gap analysis, and buyer persona mapping." },
      { step: "02", title: "Write & Design", description: "Optimized copy, image concepts, and infographic design." },
      { step: "03", title: "Upload & Test", description: "Listing upload, backend optimization, and A/B tests." },
      { step: "04", title: "Monitor & Iterate", description: "Ranking tracking, conversion monitoring, and ongoing optimization." },
    ],
    faqs: [
      { q: "Single listing or bulk?", a: "We handle both — single SKU optimization or bulk catalogs of 100+ ASINs." },
      { q: "What's the typical ranking improvement?", a: "Clients typically see 3-5x traffic within 30-60 days for optimized listings." },
    ],
  },

  {
    slug: "amazon-aplus",
    category: "Marketplace",
    icon: Palette,
    title: "Amazon A+ Content",
    shortDescription:
      "Premium A+ pages that tell your brand story, showcase product benefits, and boost conversion rates by 10-20%.",
    hero: {
      tagline: "— A+ Content",
      headline: "A+ Pages That Boost Conversions by 20%.",
      subheadline:
        "Visually stunning Amazon A+ content with brand storytelling, comparison charts, and lifestyle imagery.",
    },
    overview:
      "A+ Content typically lifts conversion by 10-20% — when done right. We design Amazon A+ pages that combine persuasive storytelling, clear product benefits, comparison charts, and lifestyle photography to turn shoppers into buyers.",
    benefits: [
      { title: "10-20% Conversion Lift", description: "Amazon's own data — A+ content consistently outperforms basic listings." },
      { title: "Brand Story Telling", description: "Share your origin, values, and mission to build emotional connection." },
      { title: "Reduced Returns", description: "Visual explanations reduce customer confusion and return rates." },
      { title: "Category Domination", description: "Premium Brand Content available for registered brands." },
    ],
    features: [
      "Custom A+ modules",
      "Comparison charts",
      "Brand story section",
      "Lifestyle photography",
      "Product feature callouts",
      "Infographics & diagrams",
      "Brand Story (Premium A+)",
      "Video modules (Premium)",
      "Cross-selling modules",
      "Mobile-optimized layouts",
      "Copywriting",
      "Multiple variations A/B",
    ],
    process: [
      { step: "01", title: "Brand Discovery", description: "Understand your brand voice, values, and unique selling propositions." },
      { step: "02", title: "Design & Copy", description: "Custom A+ modules with persuasive copy and stunning visuals." },
      { step: "03", title: "Submission", description: "Upload via Seller Central and handle Amazon approval." },
      { step: "04", title: "Optimize", description: "Monitor performance and iterate based on conversion data." },
    ],
    faqs: [
      { q: "Do I need Brand Registry?", a: "Yes — Amazon A+ Content requires an active Brand Registry." },
      { q: "How many modules can we use?", a: "Standard A+ allows 5 modules. Premium A+ (for eligible brands) allows 7 advanced modules." },
    ],
  },

  {
    slug: "marketplace-management",
    category: "Marketplace",
    icon: ShoppingBag,
    title: "Marketplace Management",
    shortDescription:
      "End-to-end management of Amazon, Flipkart, Meesho, and other marketplaces — from listings to logistics.",
    hero: {
      tagline: "— Marketplace Ops",
      headline: "One Team. Every Marketplace.",
      subheadline:
        "Complete marketplace management across Amazon, Flipkart, Meesho, Myntra, and more — so you can focus on product.",
    },
    overview:
      "Managing multiple marketplaces is a full-time job. We handle it for you — listings, inventory, pricing, PPC, returns, and performance reports. Whether you sell on 2 or 20 marketplaces, we keep everything optimized, synced, and growing.",
    benefits: [
      { title: "Unified Management", description: "One team managing all your marketplaces — no more vendor chaos." },
      { title: "Inventory Sync", description: "Real-time stock syncing across platforms prevents overselling." },
      { title: "Dynamic Pricing", description: "Competitive pricing rules automatically adjust to market conditions." },
      { title: "Weekly Reports", description: "Transparent reporting on sales, ad spend, and profit margins." },
    ],
    features: [
      "Amazon, Flipkart, Meesho, Myntra",
      "Listing creation & optimization",
      "Inventory management",
      "Order processing",
      "PPC / Sponsored Ads",
      "Pricing strategy",
      "Returns & refunds",
      "Account health monitoring",
      "Seller Central support",
      "Performance reporting",
      "Review management",
      "New platform onboarding",
    ],
    process: [
      { step: "01", title: "Audit", description: "Deep audit of current listings, inventory, and performance." },
      { step: "02", title: "Optimize", description: "Clean up listings, fix pricing, set up ad campaigns." },
      { step: "03", title: "Manage", description: "Daily operations: orders, returns, inventory, health." },
      { step: "04", title: "Grow", description: "Launch new products, expand to new platforms, scale revenue." },
    ],
    faqs: [
      { q: "Which marketplaces do you cover?", a: "Amazon, Flipkart, Meesho, Myntra, JioMart, Ajio, Nykaa, and international marketplaces." },
      { q: "Pricing model?", a: "Monthly retainer + % of revenue, or flat monthly depending on scope." },
    ],
  },

  {
    slug: "product-seo",
    category: "Marketplace",
    icon: TrendingUp,
    title: "Product SEO",
    shortDescription:
      "Rank your products higher on Amazon, Google Shopping, and e-commerce search — organically.",
    hero: {
      tagline: "— Product SEO",
      headline: "Rank Higher. Sell More. Spend Less on Ads.",
      subheadline:
        "Strategic keyword optimization across Amazon, Google Shopping, and your own e-commerce search.",
    },
    overview:
      "Organic ranking is the highest-ROI channel for e-commerce. We research high-intent keywords and optimize your product titles, descriptions, and backend metadata to rank organically — reducing your dependence on paid ads.",
    benefits: [
      { title: "Lower Ad Spend", description: "Organic traffic means less reliance on paid PPC campaigns." },
      { title: "Sustainable Growth", description: "Organic rankings compound over months and years." },
      { title: "Higher Margins", description: "Every organic sale has 20-30% better margins than paid sales." },
      { title: "Search Authority", description: "Rank for multiple long-tail queries per product." },
    ],
    features: [
      "Keyword research",
      "Competitor gap analysis",
      "Title & bullet optimization",
      "Backend keywords",
      "Schema markup",
      "Product feed optimization (Google Shopping)",
      "On-site e-commerce SEO",
      "Category page SEO",
      "Internal linking",
      "Review SEO",
      "Rank tracking",
      "Monthly reports",
    ],
    process: [
      { step: "01", title: "Audit", description: "Keyword gap and ranking audit across platforms." },
      { step: "02", title: "Strategy", description: "Priority keywords, content plan, and technical fixes." },
      { step: "03", title: "Execute", description: "Listing optimization, schema, and content creation." },
      { step: "04", title: "Track & Iterate", description: "Rank tracking and continuous optimization." },
    ],
    faqs: [
      { q: "How long to see results?", a: "Initial ranking improvements in 30-60 days; significant lift in 3-6 months." },
      { q: "Which platforms?", a: "Amazon, Google Shopping, Shopify search, and any e-commerce search engine." },
    ],
  },

  // ADVERTISING
  {
    slug: "google-search-ads",
    category: "Advertising",
    icon: Search,
    title: "Google Search Ads",
    shortDescription:
      "High-intent Google Search campaigns that capture buyers at the moment of decision.",
    hero: {
      tagline: "— Google Search Ads",
      headline: "Capture Buyers at the Moment of Intent.",
      subheadline:
        "Precision-targeted Google Search campaigns with laser-focused keywords, compelling ad copy, and landing page optimization.",
    },
    overview:
      "Google Search Ads target customers actively searching for your product or service. We build campaigns that capture high-intent traffic with tight keyword targeting, persuasive ad copy, and conversion-optimized landing pages — maximizing every dollar of ad spend.",
    benefits: [
      { title: "High-Intent Traffic", description: "Reach customers searching to buy, not just browse." },
      { title: "Instant Results", description: "Launch today, get traffic tomorrow. No waiting for SEO." },
      { title: "Full Control", description: "Target exact keywords, locations, devices, and times." },
      { title: "Trackable ROI", description: "Every click, call, and conversion tracked to the dollar." },
    ],
    features: [
      "Keyword research",
      "Ad copywriting (responsive)",
      "Landing page optimization",
      "Negative keyword mining",
      "Conversion tracking",
      "Bid strategy optimization",
      "Ad extensions setup",
      "A/B testing",
      "Geo & device targeting",
      "Competitor analysis",
      "Weekly reports",
      "Dedicated account manager",
    ],
    process: [
      { step: "01", title: "Audit", description: "Current account audit or fresh keyword research." },
      { step: "02", title: "Build", description: "Campaign structure, ads, landing pages, and tracking." },
      { step: "03", title: "Launch", description: "Go live with controlled budget and daily monitoring." },
      { step: "04", title: "Optimize", description: "Continuous A/B testing and bid optimization." },
    ],
    faqs: [
      { q: "Minimum ad budget?", a: "We recommend $1,000+/month minimum for meaningful data and scaling." },
      { q: "What's the typical ROAS?", a: "Our clients see 4-10x ROAS depending on industry and margins." },
    ],
  },

  {
    slug: "google-shopping-ads",
    category: "Advertising",
    icon: ShoppingBag,
    title: "Google Shopping Ads",
    shortDescription:
      "Product-based campaigns that showcase your items directly in Google Search results with image, price, and brand.",
    hero: {
      tagline: "— Google Shopping",
      headline: "Show Products Where Shoppers Are Already Looking.",
      subheadline:
        "Optimized Google Shopping campaigns with perfectly structured product feeds, smart bidding, and scaling strategy.",
    },
    overview:
      "Shopping Ads are the highest-converting ad format for e-commerce. We optimize your product feed, structure campaigns for maximum efficiency, and scale winners aggressively — all while keeping your ROAS targets intact.",
    benefits: [
      { title: "Visual Product Ads", description: "Image + price + brand shows up right in search results." },
      { title: "Higher Intent", description: "Shoppers clicking have already seen price and product." },
      { title: "Better Conversions", description: "Shopping Ads typically convert 30% better than text ads." },
      { title: "Feed-Optimized", description: "Clean product feed = better ranking and lower CPC." },
    ],
    features: [
      "Merchant Center setup",
      "Product feed optimization",
      "Campaign structure",
      "Smart Shopping campaigns",
      "Standard Shopping (full control)",
      "Negative keyword management",
      "Custom labels & segmentation",
      "Price monitoring",
      "Feed refresh automation",
      "Performance Max hybrid",
      "Dynamic Remarketing",
      "Weekly reports",
    ],
    process: [
      { step: "01", title: "Feed Audit", description: "Clean, optimize, and enrich your product feed." },
      { step: "02", title: "Campaign Setup", description: "Merchant Center, conversion tracking, campaign structure." },
      { step: "03", title: "Launch & Test", description: "Start with key products, monitor, scale winners." },
      { step: "04", title: "Scale", description: "Expand to all products with smart bidding and Performance Max." },
    ],
    faqs: [
      { q: "Do I need Google Merchant Center?", a: "Yes — we handle full setup if you don't have one." },
      { q: "Shopping vs Performance Max?", a: "We often run both — Shopping for control, PMax for scale." },
    ],
  },

  {
    slug: "google-video-ads",
    category: "Advertising",
    icon: Video,
    title: "Google Video Ads (YouTube)",
    shortDescription:
      "Engaging YouTube campaigns that build brand awareness and drive action at every stage of the funnel.",
    hero: {
      tagline: "— YouTube Ads",
      headline: "Reach Millions on YouTube — On Any Budget.",
      subheadline:
        "Strategic YouTube campaigns that combine creative storytelling with precise targeting across Skippable, Bumper, and In-Feed formats.",
    },
    overview:
      "YouTube is the #2 search engine in the world. We run video campaigns that build brand awareness, drive consideration, and push conversions — using the right mix of TrueView, Bumper, and In-Stream ads with audiences tailored to your buyer journey.",
    benefits: [
      { title: "Massive Reach", description: "Reach 2.5B+ YouTube users with precise targeting." },
      { title: "Low CPM", description: "Some of the cheapest video ad placements in digital." },
      { title: "Full Funnel", description: "Awareness to conversion — YouTube covers every stage." },
      { title: "Brand Building", description: "Video tells stories that text and static ads cannot." },
    ],
    features: [
      "Skippable In-Stream ads",
      "Non-skippable (15s) ads",
      "Bumper (6s) ads",
      "In-Feed Video ads",
      "YouTube Shorts ads",
      "Masthead ads (premium)",
      "Custom audience targeting",
      "Remarketing lists",
      "Video creative scripting",
      "Creative production support",
      "Brand lift studies",
      "Weekly performance reports",
    ],
    process: [
      { step: "01", title: "Strategy", description: "Goal setting, audience research, format selection." },
      { step: "02", title: "Creative", description: "Script, storyboard, and production (or work with existing assets)." },
      { step: "03", title: "Launch", description: "Campaign setup, targeting, bidding, and creative upload." },
      { step: "04", title: "Optimize", description: "View-through rate, CTR, and conversion optimization." },
    ],
    faqs: [
      { q: "Do you produce video ads?", a: "Yes — or we can optimize existing creative. Production varies from $500 to $5,000+." },
      { q: "Minimum budget?", a: "$500/month for awareness campaigns, $2,000+/month for performance goals." },
    ],
  },

  {
    slug: "performance-max",
    category: "Advertising",
    icon: BarChart3,
    title: "Performance Max Campaigns",
    shortDescription:
      "AI-powered Google campaigns that automatically serve ads across Search, Display, YouTube, Gmail, and Maps.",
    hero: {
      tagline: "— Performance Max",
      headline: "One Campaign. Every Google Channel. Maximum ROI.",
      subheadline:
        "AI-driven Performance Max campaigns that serve your ads across Search, Shopping, YouTube, Display, Discover, and Gmail.",
    },
    overview:
      "Performance Max uses Google's AI to automatically place ads across every Google channel — finding conversions wherever your buyers are. We feed it the right assets, audience signals, and strategy to unlock maximum ROI from Google's most powerful ad product.",
    benefits: [
      { title: "Every Google Channel", description: "Search, Shopping, YouTube, Display, Gmail, Discover — all in one campaign." },
      { title: "AI-Driven Scaling", description: "Google's ML finds conversions you'd never target manually." },
      { title: "Less Management", description: "Set it up right and Google handles the heavy lifting." },
      { title: "Hidden Inventory", description: "Access placements only Performance Max can reach." },
    ],
    features: [
      "Campaign architecture",
      "Asset group optimization",
      "Audience signals setup",
      "Conversion tracking",
      "Product feed integration",
      "Creative asset production",
      "Headlines & descriptions (15+)",
      "Image & video assets",
      "Smart bidding",
      "Audience signal layering",
      "Performance analysis",
      "Weekly optimization",
    ],
    process: [
      { step: "01", title: "Foundation", description: "Tracking, conversion setup, and asset collection." },
      { step: "02", title: "Build", description: "Campaign structure, asset groups, audience signals." },
      { step: "03", title: "Launch", description: "Launch with budget controls and daily monitoring." },
      { step: "04", title: "Feed & Scale", description: "Continuous asset refresh and audience expansion." },
    ],
    faqs: [
      { q: "PMax vs Search Ads?", a: "PMax for scale & awareness; Search for control. We often run both." },
      { q: "How much budget?", a: "Minimum $50/day per campaign for meaningful data; ideally $100+/day." },
    ],
  },

  // SOCIAL & GROWTH
  {
    slug: "social-media-ads",
    category: "Social & Growth",
    icon: Share2,
    title: "Social Media Ads",
    shortDescription:
      "Targeted ad campaigns on Facebook, Instagram, LinkedIn, and TikTok — driving awareness, engagement, and conversions.",
    hero: {
      tagline: "— Social Ads",
      headline: "Meta, LinkedIn & TikTok Ads That Actually Work.",
      subheadline:
        "Full-funnel social ad strategy combining creative production, precise targeting, and relentless optimization.",
    },
    overview:
      "We design and run paid social campaigns across Meta (Facebook & Instagram), LinkedIn, TikTok, and more — from awareness videos to conversion-focused product ads. With creative testing, audience iteration, and daily optimization, we drive measurable growth.",
    benefits: [
      { title: "Precise Targeting", description: "Reach exact buyer personas based on behavior, interests, and demographics." },
      { title: "Creative That Converts", description: "Scroll-stopping creative tested against multiple hooks and formats." },
      { title: "Scalable", description: "Once we find winning combos, scale aggressively with confidence." },
      { title: "Full-Funnel", description: "Awareness → Consideration → Conversion — all on one platform." },
    ],
    features: [
      "Meta (Facebook & Instagram) Ads",
      "LinkedIn Ads (B2B)",
      "TikTok Ads",
      "Twitter / X Ads",
      "Pinterest Ads",
      "Creative production (static + video)",
      "Copywriting",
      "Audience research",
      "Retargeting campaigns",
      "Lookalike audiences",
      "UGC strategy",
      "Weekly reports",
    ],
    process: [
      { step: "01", title: "Strategy", description: "Audience research, funnel mapping, and platform selection." },
      { step: "02", title: "Creative", description: "Static + video creative tailored to each platform." },
      { step: "03", title: "Launch", description: "Campaign structure, Pixel setup, and testing phase." },
      { step: "04", title: "Scale", description: "Kill losers, scale winners, refresh creative weekly." },
    ],
    faqs: [
      { q: "Which platform is best?", a: "Depends on audience — B2B → LinkedIn; DTC consumer → Meta + TikTok." },
      { q: "Do you create the creative?", a: "Yes — static ads, video ads, and UGC-style content all in-house." },
    ],
  },

  {
    slug: "social-media-management",
    category: "Social & Growth",
    icon: Image,
    title: "Social Media Management",
    shortDescription:
      "Content creation, scheduling, community management, and growth strategy across all your social channels.",
    hero: {
      tagline: "— Organic Social",
      headline: "Show Up. Stand Out. Grow Your Audience.",
      subheadline:
        "Content strategy, creation, and daily management across Instagram, Facebook, LinkedIn, and more — done-for-you.",
    },
    overview:
      "Consistent, high-quality content is what separates brands people follow from brands people ignore. We handle your entire social presence — strategy, content calendar, photography/videography briefs, captions, hashtags, and community engagement — so you can focus on your business.",
    benefits: [
      { title: "Consistent Posting", description: "Never miss a day. Professional content, always on-brand." },
      { title: "Audience Growth", description: "Strategic content that builds engaged followers, not vanity numbers." },
      { title: "Brand Building", description: "Unified voice and aesthetic across every platform." },
      { title: "Time Back", description: "You focus on business, we handle the socials." },
    ],
    features: [
      "Content strategy",
      "Monthly content calendar",
      "Post design (Canva / Figma)",
      "Reels / Shorts / TikTok creation",
      "Caption writing",
      "Hashtag strategy",
      "Scheduling & publishing",
      "Community management",
      "DM & comment responses",
      "Analytics & monthly reports",
      "Influencer outreach",
      "UGC strategy",
    ],
    process: [
      { step: "01", title: "Brand Audit", description: "Current social audit, voice, and positioning." },
      { step: "02", title: "Strategy", description: "Content pillars, calendar, and growth tactics." },
      { step: "03", title: "Create & Publish", description: "Daily content creation and scheduled publishing." },
      { step: "04", title: "Engage & Report", description: "Community management + monthly analytics reports." },
    ],
    faqs: [
      { q: "How many posts per month?", a: "Typically 15-30 posts/month including Reels, static, and stories." },
      { q: "Do you shoot photography?", a: "We provide shoot briefs + direction. In-person shoots available in Rajkot, Ahmedabad & wider Gujarat; other cities on request." },
    ],
  },

  {
    slug: "lead-management",
    category: "Social & Growth",
    icon: Users,
    title: "Lead Management & CRM",
    shortDescription:
      "Capture, nurture, and convert leads with CRM setup, email/WhatsApp automation, and sales pipeline optimization.",
    hero: {
      tagline: "— Lead Management",
      headline: "Turn Every Lead Into a Paying Customer.",
      subheadline:
        "End-to-end lead capture and nurturing systems — CRM setup, email automation, WhatsApp flows, and sales pipeline design.",
    },
    overview:
      "Most businesses lose 80% of their leads to poor follow-up. We fix that with automated lead capture, intelligent nurturing workflows (email + WhatsApp + SMS), and CRM pipelines that ensure no lead falls through the cracks. From first click to closed deal, every touchpoint is optimized.",
    benefits: [
      { title: "Zero Leads Missed", description: "Every form, call, and DM captured and routed automatically." },
      { title: "Smarter Follow-up", description: "AI-powered scoring ensures your team focuses on hot leads first." },
      { title: "Shorter Sales Cycles", description: "Automated nurturing shortens time-to-purchase by 40%+." },
      { title: "Predictable Revenue", description: "Forecast revenue with real pipeline data." },
    ],
    features: [
      "HubSpot / Zoho / Salesforce setup",
      "Lead capture forms",
      "Email automation (drip, nurture)",
      "WhatsApp Business API",
      "SMS automation",
      "Lead scoring",
      "Pipeline customization",
      "Sales team training",
      "Reporting dashboards",
      "Integration with Meta & Google Ads",
      "Chatbot setup",
      "Monthly optimization",
    ],
    process: [
      { step: "01", title: "Audit", description: "Current lead flow, drop-offs, and pipeline gaps." },
      { step: "02", title: "Build", description: "CRM setup, automations, forms, and integrations." },
      { step: "03", title: "Train", description: "Sales team training and playbook creation." },
      { step: "04", title: "Optimize", description: "Monthly reviews and continuous automation refinement." },
    ],
    faqs: [
      { q: "Which CRM do you use?", a: "HubSpot, Zoho, Salesforce, Pipedrive — we recommend based on your team size and budget." },
      { q: "WhatsApp Business API?", a: "Yes — we handle complete onboarding including approved templates and automation." },
    ],
  },

  {
    slug: "brand-strategy",
    category: "Social & Growth",
    icon: Megaphone,
    title: "Brand Strategy & Identity",
    shortDescription:
      "End-to-end brand development — from positioning and messaging to logo and complete visual identity systems.",
    hero: {
      tagline: "— Brand Strategy",
      headline: "Build a Brand Worth Remembering.",
      subheadline:
        "Strategic brand positioning, visual identity, and messaging systems that make your business instantly recognizable.",
    },
    overview:
      "A brand is more than a logo — it's the total experience customers have with your business. We work with founders and marketing leaders to define brand positioning, craft messaging that resonates, and build visual identity systems that scale across every channel.",
    benefits: [
      { title: "Clear Positioning", description: "Own a unique spot in your customer's mind." },
      { title: "Consistent Identity", description: "Unified brand across web, print, packaging, and ads." },
      { title: "Premium Perception", description: "Visual quality that lets you charge more." },
      { title: "Scalable System", description: "Guidelines your whole team (and future agencies) can follow." },
    ],
    features: [
      "Brand discovery workshop",
      "Positioning & messaging",
      "Brand voice & tone",
      "Logo design",
      "Color palette",
      "Typography system",
      "Iconography",
      "Photography direction",
      "Brand guidelines PDF",
      "Business card / stationery",
      "Social media templates",
      "Brand launch strategy",
    ],
    process: [
      { step: "01", title: "Discover", description: "Workshop to define vision, audience, and competitors." },
      { step: "02", title: "Position", description: "Positioning statement, messaging pillars, and voice." },
      { step: "03", title: "Design", description: "Logo, identity system, and brand guidelines." },
      { step: "04", title: "Launch", description: "Rollout across all channels with guidelines doc." },
    ],
    faqs: [
      { q: "How long does branding take?", a: "Typically 4-6 weeks for complete brand development." },
      { q: "Do we own the logo?", a: "Yes — 100% ownership of all final assets and source files." },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: Service["category"]): Service[] {
  return services.filter((s) => s.category === category);
}

export const serviceCategories: Service["category"][] = [
  "Development",
  "Marketplace",
  "Advertising",
  "Social & Growth",
];
