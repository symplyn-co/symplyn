export type ServiceContent = {
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string
  faqs: { question: string; answer: string }[]
}

export const servicePageContent: Record<string, ServiceContent> = {
  'website-development': {
    metaTitle: 'Website Development Company Rajkot | Symplyn',
    metaDescription: 'Symplyn builds responsive, SEO-ready business, portfolio and SaaS websites with clean technical foundations for clear and useful online experiences.',
    h1: 'Website Development for Clearer Digital Experiences',
    intro: 'Build a responsive site for your business, portfolio or SaaS product. We shape its structure, content and launch setup around the people it needs to reach.',
    faqs: [
      { question: 'What types of websites does Symplyn develop?', answer: 'The service covers business websites, portfolios and SaaS marketing sites, each structured around its audience and purpose.' },
      { question: 'What is included in a website build?', answer: 'The listed deliverables include a responsive front end, content structure, SEO-ready metadata, analytics and deployment.' },
      { question: 'Can Symplyn build a custom website for my team?', answer: 'Yes. Share the website type, audience and content needs so the project scope can be planned around your use case.' }
    ]
  },
  'mobile-app-development': {
    metaTitle: 'Flutter App Development India | Symplyn',
    metaDescription: 'Build native-feeling Android and iOS apps with Flutter, offline-first sync, push notifications, Firebase or Supabase backends, and store release support.',
    h1: 'Android and iOS App Development with Flutter',
    intro: 'Create one Flutter app for Android and iOS with a native-feeling interface. Scope can include a backend, offline sync, notifications and both store releases.',
    faqs: [
      { question: 'What is included in the Flutter app service?', answer: 'The listed work includes a Flutter app, Firebase or Supabase backend, offline-first sync and Play Store and App Store release.' },
      { question: 'Can the app support offline sync and notifications?', answer: 'Yes. Offline-first sync and push notifications are included in the service description, alongside the app and backend.' },
      { question: 'Which industries and backend technologies are covered?', answer: 'Listed use cases are fintech, logistics and service businesses. Backend options are Firebase and Supabase.' }
    ]
  },
  'ui-ux-design': {
    metaTitle: 'UI UX Design Services India | Symplyn',
    metaDescription: 'UI UX design services India for mobile products, dashboards and SaaS platforms, with Figma design, clear flows, wireframes and pixel-perfect handoff.',
    h1: 'UI/UX Design for Clearer Product Experiences',
    intro: 'Make a product easier to navigate with clear flows and useful screen structure. Deliverables include wireframes, a design system, prototypes and Figma handoff.',
    faqs: [
      { question: 'What does the UI/UX Design service include?', answer: 'The listed deliverables are user flows, wireframes, design systems and a pixel-perfect handoff.' },
      { question: 'Which products are a fit for this service?', answer: 'The stated use cases are mobile products, dashboards and SaaS platforms.' },
      { question: 'Does the service include Figma design?', answer: 'Yes. Figma is listed alongside Material Design 3 and prototyping, with a pixel-perfect handoff.' }
    ]
  },
  'graphic-design-and-branding': {
    metaTitle: 'Graphic Design and Branding Services | Symplyn',
    metaDescription: 'Build a flexible visual system with social posts, brand kits, presentations, reels, edits and AI-generated visuals from Symplyn for your brand.',
    h1: 'Graphic Design & Branding for Every Brand Moment',
    intro: 'Build a visual system that keeps social, presentation and launch assets consistent. Work can include brand kits, reels, edits and generated visuals.',
    faqs: [
      { question: 'What is included in graphic design and branding?', answer: 'The service covers social posts, posters, presentation design, brand kits, reels, video edits and AI-generated visuals.' },
      { question: 'Can you create a reusable social post system?', answer: 'Yes. Social post systems are a listed deliverable, with Canva available for creating and adapting content.' },
      { question: 'Which tools are used for this service?', answer: 'The listed technologies are Figma, Canva, After Effects and AI tools.' }
    ]
  },
  'erp-crm-software': {
    metaTitle: 'Custom ERP Software Development India | Symplyn',
    metaDescription: 'Build ERP and CRM software around inventory, billing, leads, customers and role-based access with Symplyn’s custom operational dashboards for teams.',
    h1: 'ERP & CRM Software for Inventory, Billing and Customer Workflows',
    intro: 'Organize inventory, billing, leads and customer work in one role-aware product. Dashboards and access are shaped around your team’s operations.',
    faqs: [
      { question: 'What is included in the ERP and CRM service?', answer: 'The deliverables are custom dashboards, inventory and billing, lead and customer flows, and role-based access.' },
      { question: 'Which businesses can use this service?', answer: 'The listed use cases are retail operations, service teams and growing businesses.' },
      { question: 'Which technologies are listed?', answer: 'The listed technologies are React, Node.js, Firebase and Supabase.' }
    ]
  },
  'ai-powered-solutions': {
    metaTitle: 'AI Chatbot Development | Symplyn',
    metaDescription: 'Build practical AI chatbots, workflow automation and content systems for support, internal tools and content operations with Symplyn for everyday work.',
    h1: 'AI-Powered Solutions for Better Everyday Work',
    intro: 'Apply AI where it removes repetitive work or improves a support flow. Scope can include chatbots, automation and content tools connected to existing products.',
    faqs: [
      { question: 'What can the AI solutions service include?', answer: 'Listed work includes AI feature strategy, chatbot experiences, workflow automation and content systems.' },
      { question: 'Which teams are a fit for this service?', answer: 'The listed use cases are support, internal tools and content operations.' },
      { question: 'Which AI technologies are listed?', answer: 'The technology list includes Python, OpenAI, Node.js and APIs.' }
    ]
  },
  'website-maintenance-and-scaling': {
    metaTitle: 'Website Maintenance & Scaling | Symplyn',
    metaDescription: 'Keep your website reliable with maintenance, bug fixing, security updates, hosting and performance optimization for products ready to grow with Symplyn.',
    h1: 'Website Maintenance Services That Scale With You',
    intro: 'Keep an existing website dependable through updates, bug fixes and performance work. Support can scale from a focused repair to ongoing maintenance.',
    faqs: [
      { question: 'What is included in website maintenance?', answer: 'The service covers performance audits, bug fixing, code cleanup, security updates, hosting and continuous improvements.' },
      { question: 'Is maintenance suitable for an MVP ready to grow?', answer: 'Yes. Existing websites, growing MVPs and agency handoffs are listed use cases.' },
      { question: 'Which technologies are used?', answer: 'The listed technologies are React, Node.js, CI/CD and cloud hosting.' }
    ]
  },
  'web-apps-and-admin-panels': {
    metaTitle: 'Web App Development Company India | Symplyn',
    metaDescription: 'Web apps, admin panels and SaaS products with clear dashboards, role-aware access and dependable foundations built with Symplyn in India for teams.',
    h1: 'Web Apps & Admin Panels for Focused Products',
    intro: 'Build a focused web app, admin panel or portal around clear workflows. Product structure, dashboards, permissions and handoff are agreed before implementation.',
    faqs: [
      { question: 'What does the web app service deliver?', answer: 'The listed deliverables are product architecture, dashboard UI, authentication and permissions, and deployment handoff.' },
      { question: 'What can these web apps be used for?', answer: 'The listed use cases are internal tools, SaaS products and client portals.' },
      { question: 'Which technologies are included?', answer: 'The technology set lists React, TypeScript, Node.js and Supabase.' }
    ]
  },
  'landing-pages-and-ecommerce': {
    metaTitle: 'Landing Page Design & E-commerce | Symplyn',
    metaDescription: 'Launch landing pages and online stores with offer-led layouts, catalog UI, checkout handoff and fast mobile experiences from Symplyn in India.',
    h1: 'Landing Page Design and Development for Online Stores',
    intro: 'Create a clear landing page or store that makes the next action obvious. Scope can include catalog UI, checkout handoff and analytics-ready setup.',
    faqs: [
      { question: 'What does the conversion-focused layout include?', answer: 'It puts the offer first and organizes the page around the next step for a launch, store or lead campaign.' },
      { question: 'Can Symplyn create catalog UI for an online store?', answer: 'Yes. Product and catalog UI are listed deliverables, with a clear route toward checkout.' },
      { question: 'What does checkout handoff cover?', answer: 'It connects the storefront to checkout. The specific provider or system is agreed as part of the project scope.' }
    ]
  }
}
