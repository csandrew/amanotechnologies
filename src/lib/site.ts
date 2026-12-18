export const siteConfig = {
  name: "AMANO Technologies",
  tagline: "Practical · Reliable · Scalable",
  description:
    "Websites, mobile applications, business software and automation for businesses, schools and institutions in Kenya.",
  phone: "+254735916581",
  whatsapp: "254735916581",
};

export const divisions = [
  {
    slug: "digital",
    name: "Software Engineering",
    label: "BUILD",
    description:
      "Production-grade web applications, APIs and backend systems designed around real operating requirements.",
    services: [
      "Web application development",
      "Mobile and responsive applications",
      "APIs and backend services",
      "Database design",
      "Application maintenance",
    ],
  },
  {
    slug: "creative",
    name: "AI & Automation",
    label: "AUTOMATE",
    description:
      "Practical AI integration and automation that reduce repetitive work and improve decision-making.",
    services: [
      "AI integration",
      "Intelligent assistants",
      "Workflow automation",
      "Reporting automation",
      "Data-driven applications",
    ],
  },
  {
    slug: "systems",
    name: "Systems Integration",
    label: "INTEGRATE",
    description:
      "Software and connected business systems that simplify operations, manage information and improve efficiency.",
    services: [
      "Business systems",
      "Inventory and POS platforms",
      "CRM and operations",
      "Payment integrations",
      "API and third-party integrations",
    ],
  },
  {
    slug: "innovation",
    name: "Digital Products",
    label: "SHIP",
    description:
      "From validated MVP to scalable product, with architecture and iteration planned for real users.",
    services: [
      "SaaS product engineering",
      "Product architecture",
      "MVP development",
      "Scalable cloud platforms",
      "Product iteration",
    ],
  },
] as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
