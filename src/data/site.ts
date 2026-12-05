export const contact = {
  email: "parvmer32@gmail.com",
  phone: "+91 94295 76276",
  whatsapp: "https://wa.me/919429576276",
  github: "https://github.com/Parvmer26",
  linkedin: "https://linkedin.com/in/parvmer26",
  portfolio: "https://parv-portfolio.symplyn.in",
  location: "Rajkot, Gujarat, India",
};

export const technologies = [
  "React",
  "TypeScript",
  "Node.js",
  "Flutter",
  "Tailwind CSS",
  "Firebase",
  "Next.js",
  "Supabase",
  "Python",
  "OpenAI",
];

export const services = [
  {
    slug: "website-development",
    number: "01",
    title: "Website Development",
    short:
      "Fast, responsive, SEO-ready sites that earn attention and turn it into action.",
    description:
      "Business sites, portfolios, SaaS sites and product experiences built with a clean technical base.",
    deliverables: [
      "Responsive front-end",
      "CMS or content structure",
      "SEO-ready metadata",
      "Analytics and deployment",
    ],
    useCases: ["Business websites", "Portfolio sites", "SaaS marketing sites"],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    object: "browser",
  },
  {
    slug: "mobile-app-development",
    number: "02",
    title: "Mobile App Development",
    short:
      "Native-feeling Android and iOS apps from one focused Flutter codebase.",
    description:
      "Offline-first mobile products with Firebase or Supabase backends, push notifications and store releases.",
    deliverables: [
      "Flutter app",
      "Firebase/Supabase backend",
      "Offline-first sync",
      "Play Store & App Store release",
    ],
    useCases: ["Fintech", "Logistics", "Service businesses"],
    tech: ["Flutter", "Dart", "Firebase", "Supabase"],
    object: "phone",
  },
  {
    slug: "ui-ux-design",
    number: "03",
    title: "UI/UX Design",
    short:
      "Flows, wireframes and systems that make complex products feel obvious.",
    description:
      "From first user flow to pixel-perfect handoff, each screen is shaped around clarity and momentum.",
    deliverables: [
      "User flows",
      "Wireframes",
      "Design systems",
      "Pixel-perfect handoff",
    ],
    useCases: ["Mobile products", "Dashboards", "SaaS platforms"],
    tech: ["Figma", "Material Design 3", "Prototyping"],
    object: "layers",
  },
  {
    slug: "graphic-design-and-branding",
    number: "04",
    title: "Graphic Design & Branding",
    short:
      "A flexible visual system for posts, presentations, launch moments and more.",
    description:
      "Social posts, posters, presentation design, brand kits, reels, editing and AI-generated visuals that stay on-brand.",
    deliverables: [
      "Brand kits",
      "Social post systems",
      "Presentation design",
      "Reels and video edits",
    ],
    useCases: ["Creative agencies", "Founders", "Product launches"],
    tech: ["Figma", "Canva", "After Effects", "AI tools"],
    object: "spark",
  },
  {
    slug: "erp-crm-software",
    number: "05",
    title: "ERP & CRM Software",
    short:
      "Custom dashboards for inventory, billing, leads, customers and access control.",
    description:
      "Operational software shaped around how your team actually works, with role-based access from day one.",
    deliverables: [
      "Custom dashboards",
      "Inventory and billing",
      "Lead and customer flows",
      "Role-based access",
    ],
    useCases: ["Retail operations", "Service teams", "Growing businesses"],
    tech: ["React", "Node.js", "Firebase", "Supabase"],
    object: "blocks",
  },
  {
    slug: "ai-powered-solutions",
    number: "06",
    title: "AI-Powered Solutions",
    short:
      "Practical AI features that remove repetitive steps and unlock better decisions.",
    description:
      "Chatbots, workflow automation, content helpers and AI features inside the products you already use.",
    deliverables: [
      "AI feature strategy",
      "Chatbot experiences",
      "Workflow automation",
      "Content systems",
    ],
    useCases: ["Support", "Internal tools", "Content operations"],
    tech: ["Python", "OpenAI", "Node.js", "APIs"],
    object: "network",
  },
  {
    slug: "website-maintenance-and-scaling",
    number: "07",
    title: "Website Maintenance & Scaling",
    short:
      "Keep the product fast, secure, reliable and ready for the next stage.",
    description:
      "Performance improvements, bug fixing, code cleanup, security updates, hosting and continuous improvements.",
    deliverables: [
      "Performance audits",
      "Bug fixing",
      "Security updates",
      "Hosting and deployment",
    ],
    useCases: ["Existing websites", "MVPs ready to grow", "Agency handoffs"],
    tech: ["React", "Node.js", "CI/CD", "Cloud hosting"],
    object: "pulse",
  },
  {
    slug: "web-apps-and-admin-panels",
    number: "08",
    title: "Web Apps & Admin Panels",
    short:
      "Dashboards, portals and SaaS products that give your team leverage.",
    description:
      "Focused, role-aware web apps with clean information architecture and dependable foundations.",
    deliverables: [
      "Product architecture",
      "Dashboard UI",
      "Auth and permissions",
      "Deployment handoff",
    ],
    useCases: ["Internal tools", "SaaS products", "Client portals"],
    tech: ["React", "TypeScript", "Node.js", "Supabase"],
    object: "dashboard",
  },
  {
    slug: "landing-pages-and-ecommerce",
    number: "09",
    title: "Landing Pages & E-commerce",
    short:
      "High-converting pages and online stores built to make the next step easy.",
    description:
      "Launch pages and storefronts that put the offer first, load quickly and work beautifully on phones.",
    deliverables: [
      "Conversion-focused layout",
      "Product/catalog UI",
      "Checkout handoff",
      "Analytics-ready setup",
    ],
    useCases: ["Launches", "Online stores", "Lead campaigns"],
    tech: ["React", "Tailwind CSS", "Vite", "Payments"],
    object: "cart",
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  type: string;
  description: string;
  tech: string[];
  result: string;
  link: string;
  art: string;
  siteUrl?: string;
  screenshot?: string;
  siteAccent?: string;
  siteBackground?: string;
  siteText?: string;
  siteFont?: string;
  about?: string;
  covers?: string[];
};

export const projects: Project[] = [
  {
    slug: "supermedia",
    title: "SuperMedia",
    category: "Web Development",
    type: "Boutique content, branding and growth studio",
    description:
      "A boutique content, branding and growth studio bringing strategy, storytelling and design together to make brands clearer, braver and impossible to scroll past.",
    tech: ["Website", "Live site"],
    result: "Live site",
    link: "https://www.supermedia.co.in/",
    art: "supermedia",
    siteUrl: "https://www.supermedia.co.in/",
    screenshot: "/work/supermedia-live.webp",
    siteAccent: "#73192d",
    siteBackground: "#f7f4ee",
    siteText: "#211e1d",
    siteFont: "DM Serif Display",
    about:
      "SuperMedia is a boutique content, branding and growth studio based in Surat, Gujarat.",
    covers: [
      "Branding and identity",
      "Social media and content",
      "Strategy and growth",
      "UGC and short-form video",
      "Personal branding",
      "Campaign and launch",
      "Website management",
    ],
  },
  {
    slug: "o3-greentech",
    title: "O3 Greentech",
    category: "Web Development",
    type: "Ozone technology company",
    description:
      "India's leading ozone technology company with engineered ozone solutions for water, food, pharma, industry and life support.",
    tech: ["Website", "Live site"],
    result: "Live site",
    link: "https://www.o3greentech.com/",
    art: "o3-greentech",
    siteUrl: "https://www.o3greentech.com/",
    screenshot: "/work/o3-greentech-live.webp",
    siteAccent: "#c89b3c",
    siteBackground: "#10291e",
    siteText: "#ffffff",
    siteFont: "Manrope",
    about:
      "O3 Greentech is India's leading ozone technology company, focused on ozone applications and engineering.",
    covers: [
      "The ozone platform",
      "Ozone generator units",
      "Water, food, pharma and industry applications",
      "Industries and use cases",
      "Proof and safety",
      "Case studies",
      "Starting an application conversation",
    ],
  },
  {
    slug: "ice-cream-mix",
    title: "Ice Cream Mix",
    category: "Web Development",
    type: "Product catalogue website",
    description:
      "Search and filters, WhatsApp ordering, recipe section and responsive UI for ice cream and drink mixes.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    result: "A clearer path from product discovery to WhatsApp order.",
    link: "https://icecreammix.symplyn.in/",
    art: "mix",
    siteUrl: "https://icecreammix.symplyn.in/",
    screenshot: "/work/ice-cream-mix-live.webp",
    siteAccent: "#5b4636",
    siteBackground: "#faf6f0",
    siteText: "#2d2a26",
    siteFont: "Instrument Serif",
    about:
      "Ice Cream Mixes is a Rajkot, Gujarat catalogue for small-batch ice cream, kulfi and cold drink mixes with WhatsApp ordering.",
    covers: [
      "Ice cream mixes",
      "Drink mixes",
      "Featured flavours",
      "Catalogue search and filters",
      "WhatsApp ordering",
      "Same-day collection",
    ],
  },
  {
    slug: "trackmate",
    title: "TrackMate",
    category: "Mobile Apps",
    type: "Real-time bus tracking system",
    description:
      "Live GPS, QR-based student check-in, parent notifications, and role-based access for students, admins and conductors.",
    tech: ["Flutter", "Firebase", "GPS", "QR code"],
    result: "Under 2-second sync; cut manual tracking overhead by 90%.",
    link: "https://github.com/Parvmer26/Trackmate_BusTracking_System",
    art: "track",
screenshot: "/work/trackmate-app.png",
  },
  {
    slug: "linqdrop",
    title: "Linqdrop",
    category: "Mobile Apps",
    type: "Offline peer-to-peer sharing",
    description:
      "Files, links and text shared without internet using nearby connections and QR pairing.",
    tech: ["Flutter", "Nearby Connections", "QR pairing", "Material 3"],
    result: "About 3-second QR pairing with theme switching.",
    link: "https://github.com/Parvmer26/Linqdrop",
    art: "linq",
screenshot: "/work/linqdrop-app.png",
  },
  {
    slug: "climateiq",
    title: "ClimateIQ",
    category: "Mobile Apps",
    type: "Animated weather app",
    description:
      "GPS auto-detection, real-time data, smooth animations, careful error handling and caching for fast first load.",
    tech: ["Flutter", "GPS", "Caching"],
    result: "Fast first load under 1.5 seconds.",
    link: "https://github.com/Parvmer26/ClimateIQ",
    art: "climate",
screenshot: "/work/climateiq-app.png",
  },
  {
    slug: "cartify",
    title: "Cartify",
    category: "UI/UX",
    type: "Flutter e-commerce UI",
    description:
      "Product grid, cart state management, hero animations and responsive layout for a polished shopping flow.",
    tech: ["Flutter", "Material 3", "State management"],
    result: "A focused commerce foundation ready for a backend.",
    link: "https://github.com/Parvmer26/EcommerceApp",
    art: "cart",
screenshot: "/work/cartify-app.png",
  },
];

export const faqs = [
  [
    "What kind of work does Symplyn take on?",
    "Websites, mobile apps, UI/UX, brand and content design, ERP/CRM tools, AI features, landing pages, e-commerce and ongoing maintenance. If it is IT-related, tell us what you need and we will scope it honestly.",
  ],
  [
    "How long does a project take?",
    "A focused landing page can take a few weeks. A product or app depends on scope, integrations and feedback. You get a clear milestone plan before work begins.",
  ],
  [
    "How is pricing handled?",
    "Projects can be fixed-price or milestone-based. After a short brief, you receive a quote that explains what is included, what is optional and what could change the scope.",
  ],
  [
    "Do you work with international clients?",
    "Yes. Symplyn works with clients worldwide and can coordinate across time zones with written updates, clear calls and shared milestones.",
  ],
  [
    "What payment structure do you use?",
    "Most projects use an initial deposit followed by milestone payments. The exact structure is agreed in writing before the build starts.",
  ],
  [
    "What happens after launch?",
    "Post-launch support can include bug fixing, security updates, hosting, performance improvements, new features and a steady maintenance rhythm.",
  ],
  [
    "Who owns the code and design?",
    "The ownership and handoff terms are agreed in the project scope. Once the agreed balance is paid, the delivered work transfers as described in the agreement.",
  ],
  [
    "Can we work through Upwork or Fiverr?",
    "Yes. Upwork and Fiverr are both available as placeholder channels for clients who prefer that workflow.",
  ],
  [
    "Can you improve an existing site or app?",
    "Yes. Symplyn can audit an existing codebase, fix bugs, improve speed, clean up structure, refine UI and add features without starting over unnecessarily.",
  ],
  [
    "How do we get started?",
    "Send a short brief through Start a Project, WhatsApp or email. A useful first message includes what you are building, who it is for and when you would like to move.",
  ],
];

export const legalCopy: Record<
  string,
  { title: string; intro: string; sections: [string, string][] }
> = {
  "/privacy-policy": {
    title: "Privacy Policy",
    intro:
      "This plain-English template explains how Symplyn may handle information shared through this website and its forms.",
    sections: [
      [
        "Information collected",
        "We may receive your name, email address, phone number, project details and any message you choose to send. Basic technical information may be collected by hosting or analytics tools.",
      ],
      [
        "How information is used",
        "Information is used to reply to enquiries, understand project needs, provide services, improve the website and maintain security.",
      ],
      [
        "Cookies and third parties",
        "The site may use essential cookies and optional analytics or form services such as EmailJS when configured. You can manage optional cookies through your browser.",
      ],
      [
        "Retention and rights",
        "We keep information only as long as reasonably needed for the purpose it was shared. You may ask to access, correct or delete your information where applicable under laws such as GDPR or CCPA.",
      ],
      [
        "Security and transfers",
        "Reasonable safeguards are used, but no online transmission is completely secure. Information may be processed in countries different from your own.",
      ],
      [
        "Children",
        "This website is not directed at children and we do not knowingly collect children’s personal data.",
      ],
      [
        "Contact",
        "For privacy questions, contact parvmer32@gmail.com or write to Parv Mer, Rajkot, Gujarat, India.",
      ],
    ],
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions",
    intro:
      "These standard terms outline the working relationship between Symplyn and a client.",
    sections: [
      [
        "Services and scope",
        "Services, deliverables, milestones and revisions are defined in the project scope. Requests outside that scope may change timing or price.",
      ],
      [
        "Responsibilities",
        "Clients provide accurate information, timely feedback, required access and lawful content. Symplyn provides the agreed work with reasonable care.",
      ],
      [
        "Ownership",
        "Unless the agreement says otherwise, intellectual property in the final delivered work transfers on full payment. Third-party tools and licences remain subject to their own terms.",
      ],
      [
        "Payments and revisions",
        "Deposits and milestone payments are due as agreed. Revision rounds are limited by the written scope.",
      ],
      [
        "Confidentiality and limitation",
        "Both sides should protect confidential information. To the extent allowed by law, liability is limited to the amount paid for the affected service.",
      ],
      [
        "Termination and law",
        "Either party may end work under the written agreement. These terms are governed by the laws of India, with jurisdiction in Rajkot, Gujarat.",
      ],
      [
        "Changes",
        "This policy may be updated when the business or law changes. The last updated date will be shown above.",
      ],
    ],
  },
  "/cookie-policy": {
    title: "Cookie Policy",
    intro:
      "This page describes the small amount of browser storage the site may use.",
    sections: [
      [
        "Essential cookies",
        "These support basic preferences such as dismissing a cookie notice and are required for core interaction.",
      ],
      [
        "Analytics cookies",
        "If analytics is enabled, anonymous or aggregated usage information may help improve pages. Analytics is optional and can be disabled in your browser.",
      ],
      [
        "Preference cookies",
        "Preference storage may remember choices such as reduced motion or dismissed notices.",
      ],
      [
        "Managing cookies",
        "You can clear or block cookies through browser controls. Blocking some storage may affect the experience.",
      ],
    ],
  },
  "/refund-policy": {
    title: "Refund Policy",
    intro:
      "This standard policy explains how deposits, delivered work and revision requests are generally handled.",
    sections: [
      [
        "Deposits and milestones",
        "Deposits reserve time and begin planning or production. Milestones are invoiced as their agreed deliverables are reached.",
      ],
      [
        "Eligibility",
        "A refund request should explain the issue and be sent promptly. Eligibility depends on the written scope, work already delivered and any third-party costs.",
      ],
      [
        "Delivered work",
        "Work already delivered, approved or made specifically for the project may be non-refundable.",
      ],
      [
        "Revisions",
        "Reasonable revisions within the agreed scope are preferred before discussing cancellation.",
      ],
      [
        "How to request",
        "Email parvmer32@gmail.com with your project details, invoice reference and reason. A response will explain the next step.",
      ],
      [
        "Timing",
        "Approved refunds are processed through the original payment channel where possible, subject to provider timelines.",
      ],
    ],
  },
  "/disclaimer": {
    title: "Disclaimer",
    intro:
      "This website shares general information about Symplyn and is not a promise of a specific business outcome.",
    sections: [
      [
        "No guaranteed results",
        "Every product, market and audience is different. Past project details do not guarantee a particular result for a future project.",
      ],
      [
        "Third-party links",
        "External links are provided for convenience. Symplyn is not responsible for third-party content, availability or policies.",
      ],
      [
        "Accuracy",
        "Reasonable care is used to keep information current, but errors or changes may occur.",
      ],
      [
        "No professional advice",
        "Nothing on this website is legal, financial, medical or other professional advice.",
      ],
      [
        "Limitation",
        "To the extent allowed by law, Symplyn is not liable for losses arising from reliance on general website information.",
      ],
    ],
  },
};

export const navLinks = [
  ["/about", "About"],
  ["/services", "Services"],
  ["/work", "Work"],
  ["/why-us", "Why Us"],
  ["/process", "Process"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;

export const selectedProjects = projects.filter((project) =>
  [
    "supermedia",
    "o3-greentech",
    "ice-cream-mix",
    "trackmate",
    "linqdrop",
    "climateiq",
    "cartify",
  ].includes(project.slug),
);
