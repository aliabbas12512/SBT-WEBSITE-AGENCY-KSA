import {
  Globe,
  Boxes,
  ShoppingCart,
  PenTool,
  Building2,
  Megaphone,
  MapPin,
  Share2,
  Target,
  Search,
  Rocket,
  Printer,
  Layers,
  Sparkles,
  Zap,
  LifeBuoy,
  Cpu,
  Compass,
  Lightbulb,
  Code2,
  TrendingUp,
  Mail,
  Globe2,
  Star,
  ShieldCheck,
  Clock,
  Users,
  type LucideIcon,
} from "lucide-react";

/**
 * SITE — central brand + contact configuration.
 * Replace every `PLACEHOLDER` value below with SBT's real details before going live.
 */
export const SITE = {
  name: "SBT",
  fullName: "SBT Websites & Services",
  tagline: "Build. Brand. Market. Grow.",
  description:
    "SBT helps businesses build powerful digital brands with premium websites, branding, Google setup, digital marketing, advertising and complete online business solutions.",
  // PLACEHOLDER — replace with the real business phone number.
  phone: "+966 00 000 0000",
  phoneHref: "tel:+9660000000",
  // PLACEHOLDER — replace with the real WhatsApp Business number (E.164, no spaces) for the wa.me link.
  whatsappNumber: "9660000000000",
  get whatsappHref() {
    return `https://wa.me/${this.whatsappNumber}`;
  },
  // PLACEHOLDER — replace with the real business email address.
  email: "info@sbtagency.com",
  // PLACEHOLDER — replace with the real registered address / service area.
  address: "Riyadh, Kingdom of Saudi Arabia",
  serviceArea: "Serving Saudi Arabia & clients worldwide",
  url: "https://sbtagency.com", // PLACEHOLDER — replace with the live production domain.
  social: {
    // PLACEHOLDER — replace with real social profile URLs.
    instagram: "https://instagram.com/sbtagency",
    facebook: "https://facebook.com/sbtagency",
    linkedin: "https://linkedin.com/company/sbtagency",
    x: "https://x.com/sbtagency",
    tiktok: "https://tiktok.com/@sbtagency",
  },
};

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Our Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const SERVICES: Service[] = [
  {
    icon: Globe,
    title: "Website Design & Development",
    description:
      "Modern, responsive, high-performance websites designed to convert visitors into customers.",
  },
  {
    icon: Boxes,
    title: "3D & Interactive Websites",
    description:
      "Immersive websites with advanced animations, 3D visuals and interactive experiences.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce",
    description:
      "Professional online stores designed for sales, payments, products and customer conversion.",
  },
  {
    icon: PenTool,
    title: "Branding & Logo Design",
    description:
      "Professional logos, colors, typography and complete visual identity systems.",
  },
  {
    icon: Building2,
    title: "Business Identity",
    description:
      "Company profiles, business cards, brochures, stationery and complete corporate branding.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Strategic digital marketing campaigns designed to increase visibility and generate customers.",
  },
  {
    icon: MapPin,
    title: "Google Business Setup",
    description:
      "Google Business Profile, Maps presence, business information and local visibility setup.",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description:
      "Professional social media branding, content strategy, advertising and growth.",
  },
  {
    icon: Target,
    title: "Paid Advertising",
    description:
      "Meta, Facebook, Instagram and Google advertising campaigns focused on leads and sales.",
  },
  {
    icon: Search,
    title: "SEO",
    description:
      "Search engine optimization to improve visibility and organic traffic.",
  },
  {
    icon: Rocket,
    title: "Business Setup",
    description:
      "Help businesses establish their complete online infrastructure, including domains, hosting, email, Google and digital tools.",
  },
  {
    icon: Printer,
    title: "Printing & Marketing Materials",
    description:
      "Business cards, brochures, flyers, banners, promotional materials and corporate printing.",
  },
];

export const ECOSYSTEM_JOURNEY = [
  "Website",
  "Brand",
  "Google",
  "Social Media",
  "Advertising",
  "Customers",
  "Growth",
];

export const STATEMENT_JOURNEY = [
  "Idea",
  "Brand",
  "Website",
  "Google",
  "Social",
  "Ads",
  "Leads",
  "Growth",
];

export type ChecklistItem = { label: string };

export const BUSINESS_SETUP_CHECKLIST: ChecklistItem[] = [
  { label: "Business Logo" },
  { label: "Brand Identity" },
  { label: "Company Profile" },
  { label: "Domain" },
  { label: "Professional Website" },
  { label: "Business Email" },
  { label: "Google Business Profile" },
  { label: "Google Maps" },
  { label: "WhatsApp Business" },
  { label: "Social Media Setup" },
  { label: "Facebook Page" },
  { label: "Instagram Business" },
  { label: "Advertising Setup" },
  { label: "SEO Foundation" },
  { label: "Marketing Materials" },
  { label: "Business Cards" },
  { label: "Brochures" },
  { label: "Lead Generation" },
];

export type BrandingAsset = { icon: LucideIcon; label: string };

export const BRANDING_ASSETS: BrandingAsset[] = [
  { icon: PenTool, label: "Logo Design" },
  { icon: Layers, label: "Brand Guidelines" },
  { icon: Building2, label: "Corporate Identity" },
  { icon: Mail, label: "Stationery" },
  { icon: Share2, label: "Social Media Branding" },
  { icon: Printer, label: "Marketing Materials" },
];

export type PortfolioItem = {
  title: string;
  category: string;
  description: string;
  tech: string[];
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    title: "Corporate Presence",
    category: "Corporate",
    description: "A polished digital headquarters for an established enterprise brand.",
    tech: ["Next.js", "CMS", "SEO"],
  },
  {
    title: "Build & Develop",
    category: "Construction",
    description: "Project showcases, capabilities and lead capture for a construction firm.",
    tech: ["Next.js", "3D Gallery", "Forms"],
  },
  {
    title: "Property Showcase",
    category: "Real Estate",
    description: "Listings, virtual tours and inquiry funnels for a real estate group.",
    tech: ["Next.js", "Maps", "CRM-ready"],
  },
  {
    title: "Table & Taste",
    category: "Restaurants",
    description: "Menu, reservations and brand storytelling for a hospitality client.",
    tech: ["Next.js", "Ordering UI", "SEO"],
  },
  {
    title: "Interior Collection",
    category: "Furniture",
    description: "A visual-first catalogue experience for a premium furniture brand.",
    tech: ["Next.js", "E-commerce", "3D"],
  },
  {
    title: "Retail Storefront",
    category: "E-commerce",
    description: "A full online store built for conversion, payments and repeat customers.",
    tech: ["E-commerce", "Payments", "Analytics"],
  },
  {
    title: "Service Hub",
    category: "Services",
    description: "Booking, service listings and trust-building for a professional services brand.",
    tech: ["Next.js", "Booking", "SEO"],
  },
  {
    title: "Tech Platform",
    category: "Technology",
    description: "A product-led site with interactive demos for a technology company.",
    tech: ["Next.js", "3D/WebGL", "Motion"],
  },
  {
    title: "Stay & Experience",
    category: "Hospitality",
    description: "An immersive booking-focused site for a hospitality brand.",
    tech: ["Next.js", "Booking", "Motion"],
  },
];

export const MARKETING_JOURNEY = [
  "Strategy",
  "Content",
  "Advertising",
  "Leads",
  "Conversion",
  "Growth",
];

export const MARKETING_SERVICES = [
  "Social Media Marketing",
  "Google Ads",
  "Meta Ads",
  "Instagram Ads",
  "Lead Generation",
  "Local Marketing",
  "SEO",
  "Content Strategy",
  "Campaign Management",
  "Retargeting",
];

export const GOOGLE_SERVICES = [
  { icon: Search, label: "Google Search" },
  { icon: MapPin, label: "Google Maps" },
  { icon: Building2, label: "Google Business Profile" },
  { icon: Star, label: "Reviews" },
  { icon: Globe2, label: "Business Information" },
  { icon: Target, label: "Local SEO" },
];

export type WhyCard = { icon: LucideIcon; title: string; description: string };

export const WHY_US: WhyCard[] = [
  {
    icon: Layers,
    title: "One Complete Agency",
    description: "Branding, websites, marketing and digital setup under one roof.",
  },
  {
    icon: Sparkles,
    title: "Premium Design",
    description: "Modern, professional and conversion-focused experiences.",
  },
  {
    icon: Target,
    title: "Business-Focused",
    description: "We design around your business goals, not just aesthetics.",
  },
  {
    icon: Zap,
    title: "Fast & Flexible",
    description: "Efficient communication and project execution.",
  },
  {
    icon: LifeBuoy,
    title: "Long-Term Support",
    description: "We don't disappear after launching your website.",
  },
  {
    icon: Cpu,
    title: "Technology Driven",
    description: "Modern technologies, automation and AI-powered solutions.",
  },
];

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    description: "Understand your business, goals and target customers.",
    icon: Compass,
  },
  {
    index: "02",
    title: "Strategy",
    description: "Create the right digital and branding strategy.",
    icon: Lightbulb,
  },
  {
    index: "03",
    title: "Design",
    description: "Build your visual identity and digital experience.",
    icon: PenTool,
  },
  {
    index: "04",
    title: "Develop",
    description: "Turn the design into a high-performance digital product.",
    icon: Code2,
  },
  {
    index: "05",
    title: "Launch",
    description: "Deploy your website, Google presence and digital platforms.",
    icon: Rocket,
  },
  {
    index: "06",
    title: "Grow",
    description: "Marketing, advertising, SEO and continuous optimization.",
    icon: TrendingUp,
  },
];

export type Package = {
  name: string;
  tagline: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const PACKAGES: Package[] = [
  {
    name: "Starter",
    tagline: "For new businesses.",
    features: [
      "Logo",
      "Business Card",
      "Basic Website",
      "Domain Setup",
      "Professional Email",
      "Google Business Setup",
    ],
    cta: "Get Started",
  },
  {
    name: "Professional",
    tagline: "For growing businesses.",
    features: [
      "Professional Branding",
      "Premium Website",
      "Google Setup",
      "Social Media Setup",
      "SEO Foundation",
      "Business Materials",
      "Marketing Strategy",
    ],
    cta: "Choose Professional",
    featured: true,
  },
  {
    name: "Premium",
    tagline: "Complete digital business solution.",
    features: [
      "Complete Brand Identity",
      "Premium Interactive Website",
      "Google Presence",
      "Social Media",
      "Advertising Setup",
      "SEO",
      "Lead Generation",
      "Marketing Materials",
      "Ongoing Support",
    ],
    cta: "Build My Business",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

// PLACEHOLDER TESTIMONIALS — no real client reviews were provided.
// Replace these with genuine client testimonials before launch.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Client testimonial placeholder — replace with a real quote describing the results SBT delivered for this business.",
    name: "Client Name Placeholder",
    role: "Business Owner, Industry Placeholder",
  },
  {
    quote:
      "Client testimonial placeholder — replace with a real quote describing the experience of working with SBT.",
    name: "Client Name Placeholder",
    role: "Founder, Industry Placeholder",
  },
  {
    quote:
      "Client testimonial placeholder — replace with a real quote describing the measurable growth achieved.",
    name: "Client Name Placeholder",
    role: "Marketing Lead, Industry Placeholder",
  },
];

export const TRUST_INDICATORS = [
  { icon: Clock, label: "24/7 Support" },
  { icon: Zap, label: "Fast Response" },
  { icon: ShieldCheck, label: "Complete Digital Solutions" },
  { icon: Users, label: "Saudi Arabia & Worldwide" },
];

export const SERVICE_OPTIONS = [
  "Website Design & Development",
  "3D / Interactive Website",
  "E-Commerce Website",
  "Branding & Logo Design",
  "Business Identity & Printing",
  "Digital Marketing",
  "Social Media Marketing",
  "Paid Advertising (Meta/Google)",
  "SEO",
  "Google Business Setup",
  "Complete Business Setup",
  "Other",
];

export const BUDGET_OPTIONS = [
  "Under SAR 5,000",
  "SAR 5,000 – 15,000",
  "SAR 15,000 – 40,000",
  "SAR 40,000+",
  "Not sure yet",
];

export const FOOTER_LINKS = {
  services: [
    { label: "Web Design", href: "#services" },
    { label: "3D Websites", href: "#services" },
    { label: "E-commerce", href: "#services" },
    { label: "Branding", href: "#solutions" },
    { label: "Marketing", href: "#solutions" },
    { label: "SEO", href: "#solutions" },
    { label: "Advertising", href: "#solutions" },
    { label: "Google Setup", href: "#solutions" },
    { label: "Printing", href: "#solutions" },
  ],
  company: [
    { label: "About", href: "#about" },
    { label: "Our Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
};
