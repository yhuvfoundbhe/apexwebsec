export const SITE = {
  name: "ApexWebSec",
  tagline: "Enterprise Cybersecurity Solutions",
  domain: "apexwebsec.live",
  url: "https://apexwebsec.live",
  email: "support@apexwebsec.live",
  supportEmail: "support@apexwebsec.live",
  responseTime: "Within 24 hours",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const PACKAGES = [
  {
    id: "basic-protection",
    name: "Basic Protection",
    price: 500,
    priceLabel: "$500",
    description: "Essential security assessment for small businesses and websites.",
    features: [
      "Initial Assessment",
      "Threat Review",
      "Security Recommendations",
      "Email Support",
    ],
    popular: false,
  },
  {
    id: "advanced-protection",
    name: "Advanced Protection",
    price: 800,
    priceLabel: "$800",
    description: "Comprehensive protection for growing digital operations.",
    features: [
      "Extended Assessment",
      "Threat Analysis",
      "Recovery Guidance",
      "Priority Support",
    ],
    popular: true,
  },
  {
    id: "enterprise-security",
    name: "Enterprise Security",
    price: 1600,
    priceLabel: "$1,600",
    description: "Full-scale security consulting for enterprise infrastructure.",
    features: [
      "Infrastructure Review",
      "Security Architecture Consultation",
      "Comprehensive Recommendations",
      "Dedicated Specialist",
    ],
    popular: false,
  },
  {
    id: "enterprise-plus",
    name: "Enterprise Plus",
    price: 2000,
    priceLabel: "$2,000",
    description: "Strategic security planning for mission-critical operations.",
    features: [
      "Strategic Security Planning",
      "Extended Engagement",
      "Executive Reporting",
      "Advanced Consultation",
    ],
    popular: false,
  },
  {
    id: "custom-enterprise",
    name: "Custom Enterprise Solution",
    price: null,
    priceLabel: "Custom Quote",
    description: "Tailored cybersecurity solutions for complex enterprise requirements.",
    features: [
      "Tailored Requirements",
      "Enterprise Scale",
      "Dedicated Consultation",
      "Custom Scope",
    ],
    popular: false,
  },
] as const;

export const CONTACT_METHODS = [
  "Email",
  "Phone",
  "Video Call",
  "Any Available Method",
] as const;

export const BLOG_CATEGORIES = [
  "Cybersecurity",
  "Website Security",
  "Threat Intelligence",
  "Security Assessments",
  "Recovery Strategies",
] as const;
