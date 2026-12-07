export type ProjectType = "Website" | "Mobile App" | "Web App" | "Backend";

export interface Project {
  slug: string;
  title: string;
  client: string;
  industry: string;
  types: ProjectType[];
  tag: string;
  summary: string;
  overview: string;
  brief: string;
  features: { title: string; description: string }[];
  deliverables: string[];
  stack: string[];
  highlights: { label: string; value: string }[];
  links: { label: string; href: string }[];
  cover: string;
  mobile?: string;
  appScreens?: string[];
  gradient: string;
}

export const projects: Project[] = [
  {
    slug: "nissanol",
    title: "Nissanol",
    client: "Napson Lubricants Pvt. Ltd.",
    industry: "Automotive Lubricants",
    types: ["Website", "Mobile App", "Backend"],
    tag: "Website + Dealer App + Backend",
    summary:
      "A complete digital ecosystem for Nissanol: a brand website with Oil Advisor and Dealer Locator, plus a B2B dealer ordering app on Google Play backed by a custom order-management backend.",
    overview:
      "Nissanol is the engine-oil and lubricants brand of Napson Lubricants, a Rajkot-based manufacturer. We built three connected products: the public brand website at napsonlubricant.com, the Nissanol B2B order-management app for authorised dealers, and the backend that powers dealer accounts, pricing and orders.",
    brief:
      "Napson needed a premium online presence for the Nissanol range and a faster way for dealers to order. Orders were taken manually, and dealers needed accurate, dealer-specific pricing and visibility into their order status without follow-up calls.",
    features: [
      {
        title: "Dealer ordering app",
        description:
          "Authorised dealers browse the full catalogue, see their dealer-specific pricing in real time, add to cart and place orders directly from their phone.",
      },
      {
        title: "Order tracking",
        description:
          "Dealers can follow every order's status in the app, cutting down manual follow-ups between the sales team and the dealer network.",
      },
      {
        title: "Dealer onboarding & approval",
        description:
          "New dealers register with their business details; accounts are reviewed and approved by the Napson admin team before pricing is unlocked.",
      },
      {
        title: "Offers & discounts",
        description:
          "A dedicated Offers section lets Napson run dealer promotions, with discounted prices shown directly on product cards.",
      },
      {
        title: "Oil Advisor & Dealer Locator",
        description:
          "On the website, customers find the right oil for their vehicle and locate the nearest place to buy Nissanol.",
      },
      {
        title: "Product catalogue & dealership enquiries",
        description:
          "A categorised catalogue covering automobile, powersport, heavy-duty, industrial and care products, plus an Apply for Dealership flow.",
      },
    ],
    deliverables: [
      "Brand website",
      "Android dealer app (Google Play)",
      "Order-management backend",
      "Admin approval workflow",
      "Product catalogue",
      "Oil Advisor",
      "Dealer Locator",
    ],
    stack: ["Next.js", "Tailwind CSS", "Android"],
    highlights: [
      { label: "Products delivered", value: "3" },
      { label: "Platforms", value: "Web + Android" },
      { label: "Play Store installs", value: "100+" },
    ],
    links: [
      { label: "Visit website", href: "https://www.napsonlubricant.com" },
      {
        label: "View on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.marketplaceaid.nissanol",
      },
    ],
    cover: "/portfolio/napson-desktop.png",
    mobile: "/portfolio/napson-mobile.png",
    appScreens: [
      "/portfolio/nissanol-app-products.jpg",
      "/portfolio/nissanol-app-review.jpg",
    ],
    gradient: "from-blue-700 via-indigo-600 to-orange-500",
  },
  {
    slug: "finolube",
    title: "Finolube",
    client: "Nexa Specialities",
    industry: "Automotive Lubricants",
    types: ["Website"],
    tag: "Interactive Brand Website",
    summary:
      "A bold, interactive website for Finolube with an Oil Advisor, a Viscosity Lab, a shareable flyer library for dealers, and MSDS downloads.",
    overview:
      "Finolube is a lubricant brand made in Vapi, Gujarat by Nexa Specialities, with seven product families from car and bike oils to greases and coolants. We designed and built a high-energy brand website that does more than list products: it helps customers choose the right oil and gives dealers ready-to-share marketing material.",
    brief:
      "Finolube needed a website that stands out in a crowded lubricant market, explains technical grades in plain language, and works as a sales tool for its dealer and mechanic network.",
    features: [
      {
        title: "Oil Advisor",
        description:
          "Visitors pick their vehicle, model, year and odometer reading and get the matching Finolube grade, the right pack size and a complete care kit.",
      },
      {
        title: "Viscosity Lab",
        description:
          "An interactive tool that decodes the numbers on the can, showing what each grade means on a cold start and at operating temperature.",
      },
      {
        title: "Flyer library for dealers",
        description:
          "Dealers and mechanics download any product creative and send it straight to WhatsApp.",
      },
      {
        title: "MSDS & downloads",
        description:
          "Data sheets, safety documents and the product catalogue are available in one place.",
      },
      {
        title: "Video showcase",
        description:
          "Product launches and commercials are presented on the site, with links to the brand's social channels.",
      },
      {
        title: "Distributor applications",
        description:
          "A Become a Distributor flow turns interested businesses into qualified enquiries.",
      },
    ],
    deliverables: [
      "Brand website",
      "Product catalogue",
      "Oil Advisor",
      "Viscosity Lab",
      "Flyer library",
      "MSDS downloads",
      "Distributor enquiries",
    ],
    stack: ["Next.js", "Tailwind CSS"],
    highlights: [
      { label: "Product families", value: "7" },
      { label: "Pack sizes", value: "100 ml – 210 L" },
      { label: "Interactive tools", value: "2" },
    ],
    links: [{ label: "Visit website", href: "https://nexaspecialities.com" }],
    cover: "/portfolio/finolube-desktop.png",
    mobile: "/portfolio/finolube-mobile.png",
    gradient: "from-red-600 via-rose-700 to-zinc-900",
  },
  {
    slug: "motoforce",
    title: "Motoforce Lubricants",
    client: "Motoforce Lubricants",
    industry: "Automotive Lubricants",
    types: ["Website"],
    tag: "Product Catalogue Website",
    summary:
      "A clean, engineering-led website for Motoforce with a 26-product catalogue across 8 categories, detailed specifications and distributor onboarding.",
    overview:
      "Motoforce manufactures synthetic and mineral engine oils, gear oils, transmission fluids, brake fluids and coolants distributed across India. We built a precise, technical website that presents every product with its grades and certifications, and turns visitors into distributors.",
    brief:
      "Motoforce wanted a website that reflects the engineering quality of its products, makes a large catalogue easy to browse by vehicle and application, and supports the growth of its distributor network.",
    features: [
      {
        title: "Categorised product catalogue",
        description:
          "Products organised by application: passenger car, motorcycle, heavy-duty diesel, 2T & CNG, gear, transmission & tractor, brake fluid & coolant, grease and industrial oils.",
      },
      {
        title: "Detailed product pages",
        description:
          "Each product has its own page with grade, API and JASO certifications, and available pack sizes.",
      },
      {
        title: "Distributor onboarding",
        description:
          "A dedicated Become a Distributor page captures enquiries from businesses that want to sell Motoforce.",
      },
      {
        title: "Dealer network",
        description: "A dealers section helps customers find where to buy.",
      },
      {
        title: "Downloads",
        description: "Product documents are available to download from the site.",
      },
      {
        title: "WhatsApp enquiries",
        description: "A one-tap WhatsApp button connects visitors straight to the sales team.",
      },
    ],
    deliverables: [
      "Website design & development",
      "Product catalogue",
      "Product detail pages",
      "Distributor enquiries",
      "Dealer pages",
    ],
    stack: ["Next.js", "Tailwind CSS"],
    highlights: [
      { label: "Products", value: "26" },
      { label: "Categories", value: "8" },
      { label: "Certifications shown", value: "API · JASO" },
    ],
    links: [{ label: "Visit website", href: "https://www.motoforcelub.com" }],
    cover: "/portfolio/motoforce-desktop.png",
    mobile: "/portfolio/motoforce-mobile.png",
    gradient: "from-red-500 via-red-600 to-blue-800",
  },
  {
    slug: "boriwala",
    title: "Boriwala.com",
    client: "Boriwala Trading Co.",
    industry: "B2B Industrial Packaging",
    types: ["Web App"],
    tag: "B2B Trading Platform",
    summary:
      "A B2B trading platform for industrial packaging with live material rates, login-gated pricing, a bag weight calculator and a sell-to-us flow.",
    overview:
      "Boriwala Trading Co. supplies PP and BOPP bags, jute bags, FIBC jumbo bags, leno bags and PP granules to businesses across India. We built Boriwala.com as a B2B platform, not a brochure: buyers see live raw-material rates, browse a large catalogue, log in for pricing and send bulk enquiries.",
    brief:
      "Boriwala needed to move bulk B2B sales online while keeping control of pricing, show buyers up-to-date market rates, and also source materials from sellers.",
    features: [
      {
        title: "Live rates ticker",
        description:
          "Current prices for PP raffia, PP injection, HDPE and raw jute grades scroll across the top of every page.",
      },
      {
        title: "Login-gated pricing",
        description:
          "Product prices are shown only to registered buyers, with MOQ details on each product.",
      },
      {
        title: "Bag weight calculator",
        description:
          "An online tool that helps buyers calculate bag weights before they order.",
      },
      {
        title: "Sell to Us",
        description:
          "A separate flow for suppliers and scrap sellers to offer material to Boriwala.",
      },
      {
        title: "Search & categories",
        description:
          "Buyers search the catalogue or browse 15+ categories, with filters for new, used and on-demand stock.",
      },
      {
        title: "Enquiry & WhatsApp",
        description:
          "Every product has instant Enquiry and WhatsApp actions for bulk quotes.",
      },
    ],
    deliverables: [
      "B2B web platform",
      "Customer login",
      "Product catalogue",
      "Live rates ticker",
      "Bag weight calculator",
      "Sell-to-us flow",
      "Enquiry management",
    ],
    stack: ["Next.js", "Tailwind CSS"],
    highlights: [
      { label: "Products", value: "100+" },
      { label: "Categories", value: "15+" },
      { label: "Live rate feeds", value: "PP & Jute" },
    ],
    links: [{ label: "Visit website", href: "https://www.boriwala.com" }],
    cover: "/portfolio/boriwala-desktop.png",
    mobile: "/portfolio/boriwala-mobile.png",
    gradient: "from-slate-800 via-blue-900 to-amber-500",
  },
  {
    slug: "arka-chemicals",
    title: "Arka Chemicals",
    client: "Arka Chemicals",
    industry: "Industrial & Agricultural Chemicals",
    types: ["Website"],
    tag: "Corporate B2B Website",
    summary:
      "A warm, premium B2B website for a chemical manufacturer, with product pages for five core chemicals, an industries section, brochure download and quote requests.",
    overview:
      "Arka Chemicals manufactures and supplies high-purity sulphates and ferric chloride in bulk from Sarigam GIDC, Gujarat, for agriculture, water treatment, textiles, mining and chemical processing. We built a website that makes a technical product range approachable and turns visitors into quote requests.",
    brief:
      "Arka needed a credible online presence that explains each chemical, its grades and its applications to buyers in very different industries, and makes it easy to request a quote.",
    features: [
      {
        title: "Product pages",
        description:
          "Dedicated pages for magnesium, ferrous, copper and zinc sulphate and ferric chloride, with chemical formulas, grades and applications.",
      },
      {
        title: "Industries section",
        description:
          "Shows how the same products serve agriculture, water treatment, textiles, electroplating, mining and chemical processing.",
      },
      {
        title: "Quote requests",
        description:
          "Request a Quote and Get a Quote actions on every page lead buyers into an enquiry.",
      },
      {
        title: "Brochure download",
        description: "The company brochure is one click away from the header and the hero.",
      },
      {
        title: "Custom sourcing enquiries",
        description:
          "A 'Can't find it?' section invites buyers to share requirements beyond the catalogue.",
      },
    ],
    deliverables: [
      "Website design & development",
      "Product pages",
      "Industries section",
      "Quote enquiries",
      "Brochure download",
    ],
    stack: ["Next.js", "Tailwind CSS"],
    highlights: [
      { label: "Core products", value: "5" },
      { label: "Ferric chloride grades", value: "40–98%" },
      { label: "Industries served", value: "6+" },
    ],
    links: [{ label: "Visit website", href: "https://www.arkachemical.com" }],
    cover: "/portfolio/arka-desktop.png",
    mobile: "/portfolio/arka-mobile.png",
    gradient: "from-amber-600 via-yellow-600 to-lime-700",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
