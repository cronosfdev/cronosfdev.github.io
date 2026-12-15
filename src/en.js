// English content (mirrors data.js / bio.js / seo.js). Merged with the Spanish data in i18n.js.

export const HOME_TITLE = 'Web & Mobile App Developer in Lima, Peru | CRONOSF DEV'
export const HOME_DESC = 'Web and mobile app developer in Lima, Peru. Custom development and custom solutions: websites, Android and iOS apps and business systems. Over 15 years of experience.'
export const KEYWORDS = 'web developer, web developer Lima, mobile app developer, app developer, mobile app development Lima, custom development, custom software Peru, custom solutions, software developer Peru, CRONOSF DEV'
export const BIO_SEO = {
  title: 'Flavio Vásquez Rojas — CEO of CRONOSF DEV | Full stack developer & AWS cloud analyst',
  description: 'Flavio Vásquez Rojas, CEO of CRONOSF DEV: full stack developer and cloud analyst with AWS architecture knowledge. Websites, mobile apps and custom software in Lima, Peru.',
  keywords: 'Flavio Vásquez Rojas, CRONOSF DEV CEO, full stack developer Lima, AWS cloud analyst, custom software developer',
}

export const SERVICES = [
  { title: 'Websites', text: 'Modern, fast and scalable: corporate sites, portals, landing pages and online stores.' },
  { title: 'Mobile Apps', text: 'Native and cross-platform apps for iOS & Android, ready for the stores.' },
  { title: 'Custom Development', text: 'Management systems, admin panels and software designed around your operation.' },
  { title: 'Digital Solutions', text: 'Integrations, automation, APIs and cloud services to grow your business.' },
]
export const SCOPE = [
  { title: 'Corporate sites and portals', text: 'Professional, fast, search-engine-optimized presence.' },
  { title: 'Online stores and e-commerce', text: 'Catalog, cart, payments and order management.' },
  { title: 'iOS & Android mobile apps', text: 'Native and cross-platform applications with Flutter.' },
  { title: 'Custom management systems', text: 'ERP, inventory and workflows tailored to you.' },
  { title: 'Admin panels', text: 'Full control of your data, users and content.' },
  { title: 'APIs and backend', text: 'Secure, scalable services for your apps.' },
  { title: 'Databases and migrations', text: 'Design, optimization and moving data without losing information.' },
  { title: 'Payment gateways and integrations', text: 'PayPal, electronic invoicing and third-party services.' },
  { title: 'Process automation', text: 'Fewer repetitive tasks, more time for your business.' },
  { title: 'Web and mobile video games', text: 'Multiplayer, card games, 2D and more.' },
  { title: 'Maintenance and support', text: 'Updates, improvements and help whenever you need it.' },
  { title: 'Technical consulting', text: 'We help you choose the best technology for your idea.' },
]
export const GAMES = [
  { title: 'Web games', text: 'Browser games built with JavaScript and React, playable on any device.' },
  { title: 'Mobile games', text: 'Prototypes and Android games built with a focus on performance and fun.' },
  { title: 'Analyzed together with AI', text: 'We analyze and build with AI support (Claude) to iterate faster without losing quality.' },
]

export const GROUPS = { web: 'WEB', juegos: 'GAMES', soluciones: 'SOLUTIONS' }
// label + items {title, text, tech?} by sub id (items match the Spanish order)
export const SUBS = {
  ecommerce: { label: 'E-commerce', items: [
    { title: 'Disfraces Charo', text: 'Online costume store with catalog, product detail, cart, checkout, customer accounts and order confirmation. Includes an admin panel, a content CMS, a mobile app API and a base for electronic invoicing.' },
    { title: 'BlackDrama Shop', tech: 'Online store', text: 'Online fashion store with a visual catalog, carefully crafted product images and a mobile-first shopping experience.' },
    { title: 'Mobile store with Flutter and MySQL', text: 'Online store app connected to a MySQL database: product catalog, cart and order management from the phone.' },
  ]},
  corporativas: { label: 'Corporate', items: [
    { title: 'Full Ice E.I.R.L', tech: 'PHP · MySQL · Admin panel', text: 'Website for an air-conditioning company: services, plans and prices, team, testimonials, FAQ and online quote requests. Includes an admin panel to manage content, messages and received forms, and an API that feeds its mobile app.' },
    { title: 'The RIVA Company', text: 'English-language corporate site for a European oak flooring brand: product collections, projects, professionals, showroom locator, blog and FAQ. Includes a custom CMS to edit pages, menus, projects, blog, forms and messages, with optimized SEO.' },
    { title: 'CIRSA industrial catalog', text: 'Corporate site with a product-category catalog: hydraulic couplings, clamps and adapters, with clear product sheets and navigation by family.' },
    { title: 'Health portal "Heart Month"', text: 'Informational site on cardiovascular prevention (check-ups, habits) with an email contact form.' },
  ]},
  'juegos-web': { label: 'Web', items: [
    { title: 'Bull Games TCG — web version', text: 'Multiplayer card game web platform: board with turn phases, PvP and vs-AI matches, deck selection, friends and chat, rankings, a PayPal store and an admin panel. Node backend with a game engine and real-time sockets.' },
    { title: 'MapleBull Web', text: 'Portal for a game server: sign-up, login, password recovery, account profile and an admin panel connected to the server\'s real schema.' },
    { title: 'Clan league', text: 'League web system for player communities: clans, matches, results and standings tables.' },
    { title: 'Ranking and coins (Leaderboard)', text: 'Service for games that stores users, coins and scores, and returns the ranking in real time.' },
  ]},
  'juegos-app': { label: 'Mobile app', items: [
    { title: 'PlayerTracker', tech: 'Flutter · Android · Game APIs', text: 'Your profile across all games: check stats, ranks and player progress from different titles in a single app. Published for Android with versions in distribution, ads and in-app purchases.' },
    { title: 'Bull Games TCG — Android app', text: 'Collectible card game (TCG) for mobile: collection, decks, card packs, real-time PvP matches with lobby, friends and chat, rankings, a Bull Coins store and an admin panel.' },
    { title: 'Defenders Tactics (Kryvandel)', text: 'Isometric turn-based tactical RPG with pixel art: campaign with worlds and levels, heroes and enemies with abilities, spells, items and a shop, squad duels and in-app updates.' },
    { title: 'Galaxy Impact', text: 'Action space shooter with themed levels (ice planet, volcanic world, nebula), final bosses, effects and music, with a retro neon sci-fi look.' },
    { title: 'Turrets Defend — Endless Mode', text: 'Turret defense game: place and upgrade your defenses against endless waves, with bosses, attack effects and explosions, audio, languages and its own server for data and updates.' },
  ]},
  sap: { label: 'SAP', items: [] },
  erp: { label: 'ERP', items: [
    { title: 'Hotel Management System', tech: 'Custom system', text: 'Custom hotel management system: reservations, room control, check-in and check-out, customers, payments and reports for hotels and hostels, adapted to each business\'s operation.' },
    { title: 'Inventory system', tech: 'Python · Database', text: 'Product and stock control: additions, removals, queries and stock reports for small and medium businesses.' },
  ]},
  dashboards: { label: 'Dashboards', items: [
    { title: 'Store analytics dashboard', text: 'Dashboard for an online store with visit and order metrics connected to Google Analytics 4, plus PDF order reports to export or print.' },
    { title: 'Operations dashboard (Full Ice)', tech: 'PHP · MySQL · Statistics', text: 'Dashboard for a service company with statistics, received quotes, messages, forms and notifications in one place.' },
  ]},
  paneles: { label: 'Admin panels', items: [
    { title: 'Community admin panel (Dabrezz Retro)', text: 'Role-based panel (Player, Admin, Developer) to manage players: search, bans, kicks, mutes, last access date, nick and password changes, anti-collusion flags, server settings and announcements to everyone online.' },
    { title: 'The RIVA Company CMS', text: 'Panel to edit pages, menus, footer, blog, projects, forms and messages, with user management, site settings and Search Console integration.' },
    { title: 'Full Ice admin panel', text: 'Management of services, prices, team, testimonials, texts, visual theme, SMTP email, forms and quotes received from the whole website.' },
    { title: 'Disfraces Charo store panel', text: 'Product and order administration with PDF receipts and an electronic invoicing module (SUNAT), plus test email and analytics.' },
  ]},
  monitoreo: { label: 'Server monitoring', items: [
    { title: 'SALUD SERVER — live server monitor', text: 'Monitor built into the panel of an online game server: process and system CPU and RAM, active users and rooms, event-loop lag, SQL queries (average time, maximum and wait), network traffic, relay, threads and descriptors. 15-minute, 1-hour and 24-hour charts, with automatic alerts including the time and load at that moment. Very lightweight: exposes nothing to the internet.' },
  ]},
  utilidades: { label: 'PC utilities', items: [
    { title: 'TRADUCING — Listen. Translate. Connect.', text: 'Real-time voice translator for Windows: captures the PC audio (Meet, Zoom, Discord, browsers), recognizes it, translates it and reads it out in your language with a natural voice, with no setup in those apps. Works with local offline models and also translates documents.' },
    { title: 'PC Mote', text: 'Remote control for Windows PCs from your phone: mobile app with login, a list of online computers and commands (shut down, restart), plus a Python agent with a system tray icon that reports the machine\'s status and runs the actions.' },
    { title: 'CleanMaster PC', text: 'Smart cleaning for Windows: a desktop app that removes junk files, moves heavy folders to another drive using junctions and audits paths in projects. Distributed as an .exe.' },
  ]},
  agendas: { label: 'Scheduling', items: [
    { title: 'Medical appointment system', text: 'Scheduling platform for multi-branch clinics: reception with the day\'s table, calendar, patient and doctor records, specialties and settings. With roles (admin and staff), user management and four visual themes (light, dark, sunset and aurora).' },
  ]},
  'a-medida': { label: 'Custom solution', items: [
    { title: 'Full Ice App — custom app', text: 'Mobile management app for an air-conditioning company: companies and customers, technical visits, reports, addenda, attendance check-in, history, email delivery and an admin module. Connected to the website through an API.' },
  ]},
}

export const PORTFOLIO = {
  riva: { text: 'English-language corporate site for European oak flooring, with collections, projects, showrooms and a custom CMS.' },
  fullice: { text: 'Air conditioning in Lima: services, online quotes and an admin panel, connected to its mobile app.', tags: ['PHP', 'MySQL', 'Admin panel'] },
  blackdrama: { text: 'Premium streetwear online store with a visual catalog, Mercado Pago and Yape payments, and an Android app.', tags: ['E-commerce', 'Payments'] },
  charo: { text: 'Online costume store with catalog, cart, checkout, admin panel and electronic invoicing.' },
  dabrezz: { text: 'Online store for retro consoles, video games and collectibles with nationwide shipping in Peru, filterable catalog, customer accounts and an admin panel (CMS).' },
  cirsa: { text: 'Corporate site with a catalog of hoses, couplings and industrial products for industry and mining.' },
}

export const FAQ = [
  { q: 'What does a web and mobile app developer do?', a: 'Designs, programs and publishes websites, online stores, mobile apps and systems. At CRONOSF DEV we handle the whole process: analyzing your idea, design, development, launch and later support.' },
  { q: 'Do you build mobile apps for Android and iOS?', a: 'Yes. We build mobile apps with Flutter, which allows a single app for Android and iOS, and connect them to databases, APIs and admin panels. Some of our apps are already published on the stores.' },
  { q: 'What is custom development?', a: 'It is creating software designed exactly for your business, instead of adapting to a generic tool. It defines your processes, your reports and your way of working, and the system is built for that.' },
  { q: 'What are custom solutions and who are they for?', a: 'They are systems, panels, dashboards, integrations and automations designed to solve a specific problem in your company: inventory, reservations, appointments, invoicing, server monitoring and more.' },
  { q: 'Do you work with clients outside Lima?', a: 'Yes. We are based in Lima, Peru, and work remotely with clients across the country and abroad, with video-call meetings and ongoing follow-up.' },
  { q: 'How do I request a quote?', a: 'Write to us from the contact section or on WhatsApp and tell us what you need. We will reply with a proposal for your website, mobile app or custom system.' },
]

// keyed by Spanish slug
export const SERVICE_PAGES = {
  'desarrollador-web': {
    crumb: 'Web developer',
    title: 'Web Developer in Lima, Peru — Websites & Online Stores | CRONOSF DEV',
    description: 'Web developer in Lima, Peru. We build corporate websites, online stores, portals and admin panels that are fast, secure and optimized for Google.',
    keywords: 'web developer, web developer Lima, website development Peru, online store, corporate website',
    eyebrow: 'Professional web development', h1: 'Web developer in Lima, Peru',
    intro: ['We build modern, fast and easy-to-manage websites: corporate sites, online stores, portals with user accounts and custom platforms. Every project is designed so your customers find you, trust you and contact you.', 'From the first sketch to publishing, we take care of design, programming, database, hosting and SEO, with ongoing support afterwards.'],
    points: [
      { t: 'Corporate sites', d: 'Professional presence with catalog, services, blog and contact forms.' },
      { t: 'Online stores', d: 'Catalog, cart, payments, orders and electronic invoicing.' },
      { t: 'Panels and CMS', d: 'Edit texts, images, menus and projects without touching code.' },
      { t: 'Fast and optimized', d: 'Quick loading, mobile-friendly design and SEO best practices.' },
      { t: 'Payments and integrations', d: 'PayPal, email, Google Analytics and third-party services.' },
      { t: 'Ongoing support', d: 'Maintenance, improvements and updates after launch.' },
    ],
  },
  'desarrollo-apps-moviles': {
    crumb: 'Mobile app development',
    title: 'Android & iOS Mobile App Developer in Lima | CRONOSF DEV',
    description: 'Mobile app developer in Lima, Peru. Android and iOS apps with Flutter, connected to your database and admin panel. Store publishing included.',
    keywords: 'mobile app developer, app developer, mobile app development Lima, Android iOS apps, Flutter',
    eyebrow: 'Android and iOS apps', h1: 'Mobile app developer (Android and iOS)',
    intro: ['We develop mobile apps for businesses, services and video games: from the idea and design to publishing on the stores. With Flutter we create a single app for Android and iOS, with good performance and a smooth experience.', 'We connect your app to a database, API and admin panel so you can manage content, users and sales from anywhere.'],
    points: [
      { t: 'Android and iOS', d: 'One codebase for both platforms with Flutter.' },
      { t: 'Connected to your system', d: 'API and database so your app and website share information.' },
      { t: 'Mobile games', d: 'RPG, defense, cards and 2D shooters, with multiplayer and rankings.' },
      { t: 'Purchases and ads', d: 'In-app payments and monetization when the project needs it.' },
      { t: 'Publishing and updates', d: 'Store submission and automatic in-app updates.' },
      { t: 'Maintenance', d: 'Fixes, improvements and new versions after launch.' },
    ],
  },
  'desarrollo-a-medida': {
    crumb: 'Custom development',
    title: 'Custom Development: Software & Systems Built for Your Business | CRONOSF DEV',
    description: 'Custom development in Lima, Peru: software, management systems, ERP, scheduling and panels built for your business. Analysis, development, rollout and support.',
    keywords: 'custom development, custom software Peru, custom system, custom ERP, software development Lima',
    eyebrow: 'Software made for you', h1: 'Custom development: software built for your business',
    intro: ['Custom development builds the system your business needs, without paying for features you do not use or bending your way of working to generic software. We analyze your processes and design a solution that fits.', 'We have created management systems, scheduling, inventory, mobile apps and admin panels for companies in different industries.'],
    points: [
      { t: 'Management systems', d: 'Inventory, sales, customers, reservations and reports in one system.' },
      { t: 'Scheduling and appointments', d: 'Reservations, calendars and attendance control for clinics and services.' },
      { t: 'Apps for your team', d: 'Technical visits, reports, attendance and field work from the phone.' },
      { t: 'Data and migrations', d: 'Well-designed databases and migration from your current files.' },
      { t: 'Automation', d: 'Remove repetitive tasks with tools built around your process.' },
      { t: 'Guidance', d: 'We help you define scope and priorities before programming.' },
    ],
  },
  'soluciones-a-medida': {
    crumb: 'Custom solutions',
    title: 'Custom Solutions: Dashboards, Panels, ERP & Automation | CRONOSF DEV',
    description: 'Custom solutions for companies in Peru: dashboards, admin panels, server monitoring, ERP, integrations and process automation.',
    keywords: 'custom solutions, digital solutions, custom dashboard, admin panel, server monitoring, process automation',
    eyebrow: 'Digital solutions', h1: 'Custom solutions for your company',
    intro: ['We design custom digital solutions for specific problems: see your data in a dashboard, manage your business from a panel, monitor your servers, integrate systems or automate processes you do by hand today.', 'Each solution is built around your data and your way of working, with ongoing support.'],
    points: [
      { t: 'Dashboards', d: 'Clear metrics and reports connected to your own data.' },
      { t: 'Admin panels', d: 'Users, roles, content, orders and settings in one place.' },
      { t: 'Server monitoring', d: 'CPU, memory, users, database and real-time alerts.' },
      { t: 'APIs and integrations', d: 'Connect your systems, website, apps and third-party services.' },
      { t: 'Automation', d: 'Processes that run on their own and save you hours of work.' },
      { t: 'Cloud and deployment', d: 'Rollout on your own servers or in the cloud, with support.' },
    ],
  },
}

export const BIO = {
  role: 'CEO & Founder of CRONOSF DEV',
  headline: 'Full Stack Developer · Cloud Analyst (AWS) · Custom Software',
  about: [
    'I am Flavio Vásquez Rojas, CEO and founder of CRONOSF DEV. A Computer Science graduate with experience in systems, processes, logistics, programming, IT support and platform analysis.',
    'I build websites, mobile apps and custom systems with Python, .NET, PHP and JavaScript, and I have knowledge of cloud architecture on AWS. I rely on artificial intelligence (Claude) to analyze requirements, code, test and document faster, without losing quality.',
    'I am driven by service, continuous improvement and delivering effective, end-to-end solutions, from the idea until the system runs in production.',
  ],
  expertise: [
    { title: 'AWS cloud architecture', text: 'Cloud solution design on AWS, and Linux servers (CentOS and Ubuntu) with Apache, MariaDB, PHP and firewall.' },
    { title: 'Web development', text: 'Sites, portals, stores and platforms with PHP (Laravel), React, Vue, Angular and Vite, with REST APIs.' },
    { title: 'Mobile apps', text: 'Android and iOS apps with Flutter, connected to databases and APIs, and games with Flame.' },
    { title: 'Custom software', text: 'Management systems and desktop utilities with Python, .NET / VB.NET and Java.' },
    { title: 'Databases', text: 'Database design, maintenance and optimization, reports and migrations.' },
    { title: 'AI-assisted development', text: 'Code analysis, generation and review, debugging, automated testing and documentation with Claude, Gemini and Copilot.' },
    { title: 'SEO and digital marketing', text: 'Web positioning with Google Analytics, Search Console, Tag Manager and Google My Business; WordPress and mailings.' },
    { title: 'Servers and security', text: 'Server administration (NOC), information security (ISO 27001) and web security.' },
  ],
  career: [
    { period: 'Sep 2023 — Present', role: 'Founder and full stack developer', text: 'Web development, mobile apps and custom software with Python, .NET, PHP and JavaScript, supported by AI. SEO, Linux servers and database maintenance.' },
    { period: 'Sep 2020 — Aug 2023', role: 'Webmaster · Marketing', text: 'Applications, pages and landing pages with PHP and JavaScript (REST API), SEO with Google tools, WordPress, mass mailings and Linux web servers.' },
    { period: 'Jan 2020 — Aug 2020', role: 'Systems developer', text: 'Web applications in PHP and Laravel, Java and MySQL applications, and ERP solutions support.' },
    { period: 'May 2018 — Nov 2019', role: 'Senior IT', text: 'Development and updates of systems in PHP and MySQL, NOC server administration, ticketing system, Crystal Reports reporting and ISO 27001 security.' },
    { period: 'Nov 2017 — May 2018', role: 'Route manager (in-house)', text: 'Logistics route management and monitoring, database administration and reports.' },
    { period: 'Feb 2017 — Jun 2017', role: 'Senior IT · Systems administrator', text: 'Analysis, development and implementation of a system for the HR sub-management office.' },
    { period: 'Dec 2013 — Jul 2016', role: 'e-Sport Commentator · Streaming', text: 'Esports tournament commentator and head of audiovisual (YouTube and Twitch streaming), plus SQL Server database administration.' },
    { period: 'Feb 2012 — Apr 2012', role: 'Senior IT · ERP support', text: 'ERP system support, SQL Server queries and Crystal Reports reporting.' },
    { period: 'Sep 2011 — Jan 2012', role: 'Senior IT · Technical support', text: 'Equipment and server support, database and Active Directory administration.' },
    { period: 'Feb 2008 — Jan 2010', role: 'Senior IT · Technical support', text: 'IT department support, database administration and development of a Visual Basic .NET system.' },
  ],
  games: [
    { period: '2013 — 2016', title: 'e-Sports commentator', text: 'At Axeso5 / Xplay I analyzed and commented on Operation7 and Heroes of Newerth tournaments, and ran the streaming and the YouTube and Twitch channels.' },
    { period: 'Community', title: 'YouTube channel @Cronosfvr', text: 'My YouTube channel, with video game and technology content.' },
    { period: 'Today', title: 'Video game developer', text: 'I create web and mobile games with Flutter, Flame and React: tactical RPG, space shooter, turret defense and a collectible card game, with AI as an analysis and testing copilot.' },
  ],
  education: [
    { title: 'AWS Cloud Solutions Architect', period: '2023' },
    { title: 'Python from basic to advanced (86 h)', period: '2025' },
    { title: 'Degree in Computer Science', org: 'INSTTEL — Technological Institute of Lima', period: '2004 — 2007' },
    { title: 'Technology Trends Certificate', period: '2004 — 2007' },
    { title: 'Advanced technical English', period: 'Languages' },
  ],
}

export const UI = {
  home: 'Home', services: 'Services', projects: 'Projects', bio: 'BIO', contact: 'Contact', contactUs: 'Contact us', menu: 'Menu',
  tagline: 'Web and mobile app developer in Lima, Peru. Custom development and solutions.',
  meetCeo: 'Meet the CEO → BIO', footLoc: 'Lima, Peru',
  waLabel: 'Message us on WhatsApp', topLabel: 'Back to top',
  h1: 'Web developer · Mobile apps · Custom software in Lima, Peru',
  slogan1: 'Ideas in code,', slogan2: 'real solutions.',
  leadA: 'We are web and mobile app developers with over ', leadB: '15 years of experience', leadC: '. We offer custom development and custom solutions: websites, Android and iOS apps and systems for your business, from Lima, Peru.',
  viewProjects: 'View projects', heroAlt: 'CRONOSF DEV — web and mobile app developer',
  yrs: 'years of experience', yrsSub: 'building professional software',
  proj: 'portfolio projects', projSub: 'web, mobile, games and systems',
  plat: 'platforms',
  svcEyebrow: 'Your project, our technology', svcH2: 'Web development, apps and custom software services', more: 'Learn more →',
  scopeEyebrow: 'All in one team', scopeH: 'Solutions within your reach',
  prjEyebrow: 'Proven experience', prjH2: 'Projects', one: 'project', many: 'projects', viewPage: 'View page →',
  soonH: 'Coming soon in this category',
  soonA: (l) => `We are preparing this gallery. If you are looking for a ${l} solution, `, soonB: 'tell us your case',
  gEyebrow: 'Level up', gH2: 'Games', gLead: 'We also develop multiplayer, card and 2D video games, built with AI support to reach the next level faster.', demoFoot: '▶ 2D demo · made with canvas',
  pwEyebrow: 'Sites we have designed', pwLead: 'Real, live websites designed to look good on both desktop and mobile.', visit: 'Visit', onDesktop: 'on desktop', onMobile: 'on mobile', visitSite: 'Visit site ↗',
  faqEyebrow: 'We answer your questions', faqH2: 'Frequently asked questions',
  cEyebrow: "Let's talk", cH2: 'Tell us your idea', cLead: 'Write to us and we will reply with a proposal for your app, website or custom system.',
  name: 'Name', namePh: 'Your name', email: 'Email', emailPh: 'you@email.com', msg: 'Message', msgPh: 'What do you need to build?', send: 'Send message', subject: 'Web inquiry',
  crumbs: 'Breadcrumbs', quote: 'Get a quote', waBtn: 'Message us on WhatsApp', includes: 'What is included', related: 'Related projects',
  projTitle: (l) => `${l} projects`,
  projLead: (l, g) => `These are ${l.toLowerCase()} projects (${g.toLowerCase()}) developed by CRONOSF DEV, web and mobile app developers in Lima, Peru. Each one was built custom, with modern technology and with our client's business in mind.`,
  similar: 'Need something similar? Get a quote', back: 'Back to home',
  bYrs: 'years of experience', bYrsSub: 'in systems and development', bProj: 'portfolio projects', bProjSub: 'web, apps, games and systems',
  bOrg: 'companies and organizations', bOrgSub: 'where I have worked',
  bTalk: 'Let us talk about your project',
  aboutEyebrow: 'About me', aboutH2: 'Code, cloud and ideas that work',
  expEyebrow: 'Specialties', expH2: 'What I do',
  carEyebrow: 'Professional career', carH2: 'Over 15 years building systems',
  gamEyebrow: 'Timeline', gamH2: 'My story with video games', viewChannel: 'View channel →', viewGames: 'View games',
  eduEyebrow: 'Education', eduH2: 'Certifications and education',
  featEyebrow: 'Portfolio', featH2: 'Featured projects',
  jobTitle: 'CEO and founder of CRONOSF DEV',
  knows: ['AWS', 'Cloud architecture', 'Web development', 'Mobile apps', 'Flutter', 'Python', 'PHP', 'Custom software'],
  alumni: 'INSTTEL — Technological Institute of Lima',
  langLabel: 'Language',
}
