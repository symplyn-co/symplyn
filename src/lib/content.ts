export const services = [
  {
    icon: 'Globe',
    title: 'Website Development',
    desc: 'Fast, responsive, and SEO-ready websites built from scratch -from business pages to full multi-page sites.',
    tags: ['HTML/CSS/JS', 'Responsive', 'SEO-ready'],
  },
  {
    icon: 'LayoutDashboard',
    title: 'Web Apps & Admin Panels',
    desc: 'Dashboards, admin panels, management systems, and internal tools -built for real workflows.',
    tags: ['Dashboards', 'Systems', 'Portals'],
  },
  {
    icon: 'Smartphone',
    title: 'Mobile App Development',
    desc: 'Cross-platform apps for Android & iOS using Flutter -production-ready with clean architecture.',
    tags: ['Flutter', 'Android', 'iOS'],
  },
  {
    icon: 'Zap',
    title: 'Landing Pages',
    desc: 'High-converting, visually sharp landing pages designed to capture attention and turn visitors into clients.',
    tags: ['Conversion', 'Fast', 'Premium UI'],
  },
  {
    icon: 'ShieldCheck',
    title: 'Bug Fixing & Improvements',
    desc: "Got a broken app or messy codebase? I'll diagnose, fix, and clean it up with full transparency.",
    tags: ['Debugging', 'Performance', 'Refactor'],
  },
  {
    icon: 'Clock',
    title: 'Maintenance & Support',
    desc: 'Ongoing updates, monitoring, and support to keep your product running smoothly long after launch.',
    tags: ['Updates', 'Monitoring', 'Support'],
  },
];

export const whyItems = [
  {
    num: '01',
    title: 'Clean & Maintainable Code',
    desc: 'Every line written with structure and readability in mind. No spaghetti. No shortcuts that break in 3 months.',
  },
  {
    num: '02',
    title: 'Fast & Reliable Delivery',
    desc: 'Deadlines are commitments, not suggestions. I plan realistic timelines and stick to them, always.',
  },
  {
    num: '03',
    title: 'Direct Communication',
    desc: 'You talk to me. Not an account manager, not a support bot. Just the person building your product.',
  },
  {
    num: '04',
    title: 'Business-First Thinking',
    desc: 'I care about your results, not just the UI. Every decision is made with your business goals in mind.',
  },
  {
    num: '05',
    title: 'Scalable Solutions',
    desc: 'Built to grow with you. Architecture decisions are made for the long run, not just the initial MVP.',
  },
  {
    num: '06',
    title: 'Attention to Detail',
    desc: 'Pixel-perfect UI, smooth animations, edge case handling -the small things that separate good from great.',
  },
];

export const processSteps = [
  {
    num: '01',
    title: 'Requirement Discussion',
    desc: 'We start with a real conversation -your goals, timeline, budget, and vision. No assumptions.',
  },
  {
    num: '02',
    title: 'Planning & Strategy',
    desc: 'I define the scope, pick the tech stack, and build a clear plan with milestones before a line is written.',
  },
  {
    num: '03',
    title: 'Design & Structure',
    desc: "Wireframes, layout structure, and design direction finalized. You know exactly what you're getting.",
  },
  {
    num: '04',
    title: 'Development',
    desc: "Clean, well-organized code written in focused sprints. Regular updates so you're never in the dark.",
  },
  {
    num: '05',
    title: 'Testing & Fixes',
    desc: 'Thorough testing across devices and edge cases. Bugs caught and fixed before they ever reach you.',
  },
  {
    num: '06',
    title: 'Deployment & Support',
    desc: 'Launch handled end-to-end. Post-launch support available so nothing breaks in silence.',
  },
];


export const portfolioCategories = ['All', 'Web Development', 'Mobile Apps', 'ERP & CRM', 'UI/UX', 'AI Solutions'] as const;

export const portfolioItems = [
  {
    num: '01',
    title: 'TrackMate',
    sub: 'Real-Time Bus Tracking System',
    desc: 'Production-ready bus tracking application with live GPS monitoring, QR-based student check-ins, and real-time parent notifications for safer school transportation.',
    features: [
      'Live GPS tracking with real-time updates',
      'QR-based student check-in system',
      'SMS notifications for parents',
    ],
    tech: ['Flutter', 'Firebase', 'GPS', 'QR Code'],
    github: 'https://github.com/Parvmer26/Trackmate_BusTracking_System',
    categories: ['Mobile Apps'],
  },
  {
    num: '02',
    title: 'Linqdrop',
    sub: 'Offline P2P Sharing App',
    desc: 'Peer-to-peer file sharing without internet -using Bluetooth & Wi-Fi Direct. Fast, secure, and beautifully built with Material 3.',
    features: [
      'Offline transfer via Bluetooth & Wi-Fi',
      'QR-based quick connection pairing',
      'Modern Material 3 UI + theme switching',
    ],
    tech: ['Flutter', 'Nearby Connections', 'QR Pairing', 'Material 3'],
    github: 'https://github.com/Parvmer26/Linqdrop',
    categories: ['Mobile Apps'],
  },
  {
    num: '03',
    title: 'ClimateIQ',
    sub: 'Weather Application',
    desc: 'Location-aware weather app with real-time data, GPS auto-detection, Lottie animations, and thorough error handling for a polished experience.',
    features: [
      'Auto GPS location detection',
      'Real-time weather data updates',
      'Smooth Lottie animations throughout',
    ],
    tech: ['Flutter', 'WeatherAPI', 'GPS', 'Lottie', 'Dart'],
    github: 'https://github.com/Parvmer26/ClimateIQ',
    categories: ['Mobile Apps', 'AI Solutions'],
  },
  {
    num: '04',
    title: 'Cartify',
    sub: 'E-Commerce UI',
    desc: 'Modern Flutter e-commerce interface with dynamic product listings, smooth transitions, and scalable state management -a solid foundation for retail apps.',
    features: [
      'Dynamic product grid & listings',
      'Cart functionality with state management',
      'Smooth navigation & transitions',
    ],
    tech: ['Flutter', 'Dart', 'State Management', 'GridView'],
    github: 'https://github.com/Parvmer26/EcommerceApp',
    categories: ['Mobile Apps', 'UI/UX'],
  },
  {
    num: '05',
    title: 'Ice Cream Mix',
    sub: 'Product Catalogue Website',
    desc: 'Premium product catalogue for ice cream and drink mixes with WhatsApp ordering, responsive design, and a fast browsing experience.',
    features: [
      'Product catalogue with search & filters',
      'WhatsApp ordering workflow',
      'Responsive UI with recipe section',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    github: 'YOUR_GITHUB_LINK',
    live: 'https://icecreammix.symplyn.in/',
    categories: ['Web Development', 'UI/UX'],
  },
];

/* ===== SERVICES PAGE ===== */

export const technologies = [
  "React",
  "Next.js",
  "Flutter",
  "Firebase",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "Supabase",
  "Tailwind CSS",
  "TypeScript",
  "JavaScript",
  "Figma",
  "Git",
  "GitHub",
  "Vercel",
  "Cloudflare",
  "Docker",
];

export const whatWeBuild = [
  {
    icon: 'Globe',
    title: 'Websites & Web Apps',
    desc: 'Marketing sites, dashboards, and full-scale web applications built for speed, SEO, and long-term maintainability.',
  },
  {
    icon: 'Smartphone',
    title: 'Mobile Applications',
    desc: 'Cross-platform iOS & Android apps that feel native, ship fast, and hold up under real-world usage.',
  },
  {
    icon: 'LayoutDashboard',
    title: 'ERP & CRM Systems',
    desc: 'Custom internal tools that replace spreadsheets and disconnected software with one reliable system.',
  },
  {
    icon: 'Sparkles',
    title: 'AI-Powered Solutions',
    desc: 'Practical AI features -automation, intelligent search, and data-driven tooling -built into real products.',
  },
  {
    icon: 'PenTool',
    title: 'UI/UX Design',
    desc: 'Interfaces designed around how people actually use software, not just how it looks in a mockup.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Maintenance & Scaling',
    desc: "Ongoing support that keeps what we build running smoothly as your business -and your traffic -grows.",
  },
];

export const globalPartnerships = [
  { num: '01', title: 'Remote-First by Design', desc: 'Every process, from discovery calls to handover, is built to work seamlessly across time zones.' },
  { num: '02', title: 'Clients Across Borders', desc: 'We work with founders, agencies, and teams well beyond one region, adapting to how each client operates.' },
  { num: '03', title: 'Async-Friendly Communication', desc: 'Clear written updates and recorded walkthroughs mean progress never waits on a live meeting.' },
];

export const whyPartner = [
  { icon: 'Handshake', title: 'One Point of Contact', desc: 'No account managers, no hand-offs -you work directly with the people building your product.' },
  { icon: 'Gauge', title: 'Built for Performance', desc: 'Every product is engineered to load fast and scale, not just demo well.' },
  { icon: 'Lock', title: 'Your Code, Your Ownership', desc: 'Full source code and documentation handed over -nothing held hostage after launch.' },
  { icon: 'Repeat', title: 'Long-Term Partnership', desc: 'Most of our relationships continue well past launch, through updates, features, and scaling needs.' },
];

/* ===== FAQ ===== */

export const faqs = [
  {
    q: 'What services does Symplyn provide?',
    a: 'We build websites, web applications, mobile apps, ERP & CRM systems, and UI/UX design -plus ongoing maintenance and support after launch.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'It depends on scope. A landing page can ship in 1–2 weeks, while a full web or mobile application typically takes 4–10 weeks. You get a clear timeline before any work begins.',
  },
  {
    q: 'How is pricing structured?',
    a: 'Pricing is based on project scope, not hourly guesswork. After the discovery call, you receive a fixed quote with milestones, so there are no surprises along the way.',
  },
  {
    q: 'Do I own the code and design after the project is done?',
    a: 'Yes. Once the final payment is made, you receive full ownership of the source code, assets, and documentation -no licensing strings attached.',
  },
  {
    q: 'Do you work with clients outside your own country?',
    a: 'Yes, we work with clients globally. Our process is remote-first, with async updates and flexible scheduling to work across time zones.',
  },
  {
    q: 'What happens after the project launches?',
    a: 'We offer ongoing maintenance and support plans, and are also available for one-off updates and new feature work as your product grows.',
  },
  {
    q: 'Can you work with our existing codebase or design system?',
    a: "Absolutely. We regularly step into existing projects -fixing bugs, extending features, or modernizing older code -without disrupting what already works.",
  },
  {
    q: 'How do we get started?',
    a: 'Reach out through the contact form, WhatsApp, or email. We\'ll set up a short discovery call to understand your goals before scoping the project.',
  },
];
