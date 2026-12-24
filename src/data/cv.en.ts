import type { CvData } from './types';

export const cv: CvData = {
  lang: 'en',
  name: 'Ninh Phuoc',
  title: 'Full-stack · R&D & Automation',
  summary:
    'Over 4 years building business management software, from telecom ERP, GIS maps and field apps to an AI-powered real-estate valuation platform. Beyond product development, I research new technology and bring it into real features (R&D). Used to owning the whole product lifecycle: requirements analysis, database design, web/mobile development, deployment and operations.',
  contact: { email: 'ninhphuoc203@gmail.com', phone: '0326 132 124', address: 'District 12, Ho Chi Minh City' },
  products: [
    { label: 'Demo product', host: 'pntechdev.cv' },
  ],
  socials: [
    { network: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/phuocninh203' },
    { network: 'x', label: 'X · PhuocNinh203', href: 'https://x.com/PhuocNinh203' },
    { network: 'github', label: 'GitHub · poalninhphuoc', href: 'https://github.com/poalninhphuoc' },
  ],
  ui: {
    experience: 'Work experience', skills: 'Skills', projects: 'Featured projects', contact: 'Contact', others: 'Other projects',
    downloadCv: 'Download CV (PDF)', print: 'Print', switchLang: 'Tiếng Việt', langHref: '/',
    chip: 'Full-stack · R&D', contactCta: 'Contact me',
    stats: [{ value: '4+', label: 'Years of experience' }, { label: 'Featured projects' }, { value: '2', label: 'Stores: Google Play & App Store' }],
    tiles: { featured: 'Featured projects', featuredSub: 'Telecom ERP, GIS, AI, RPA.', exp: 'Experience', skills: 'Skills', others: 'Other projects' },
    lanes: { erp: 'ERP & Full-stack', low: 'Low-code & Chatbot', rpa: 'RPA' },
    metaDescription: 'Online CV of Ninh Phuoc — Full-stack · R&D & Automation: experience, skills and projects.',
  },
  experience: [
    { role: 'Full-stack Developer & R&D', company: 'NZ Trading and Services Co., Ltd', period: '07/2025 – Present', points: [
      'Designed and built the full NZ ERP and NZ OPS systems (API, admin web, field app) for 50–300 staff. Mobile apps are published on Google Play and the App Store.',
      'Research and development (R&D): trying new technology, evaluating it and bringing it into the product.',
      'Also building the DatNgop.com platform for AV Vietnam Valuation.' ] },
    { role: 'R&D Tech Lead | Full-stack Developer', company: 'WOWS Group JSC', period: '12/2023 – 06/2025', points: [
      'Led the R&D team researching new technology, designing architecture and building systems for the group and B2B partners.',
      'Built HR, finance, English-center, cross-department task and reporting systems.' ] },
    { role: 'Enterprise Digital Transformation Officer', company: 'ATZ Trading and Services JSC (now NZ, still supporting part-time)', period: '02/2022 – 01/2024', points: [
      'Surveyed operations and built Low-code, RPA and scripting solutions to digitize manual processes.',
      'Rolled out to 100–300 field construction staff, cutting administrative processing time by 70%.' ] },
  ],
  skills: [
    { group: 'Full-stack Web & Mobile', items: ['Next.js', 'React 19', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'MongoDB', 'Tailwind · Shadcn UI', 'TanStack Query', 'React Native · Expo'] },
    { group: 'Desktop', items: ['Tauri', 'Rust'] },
    { group: 'Maps & GIS', items: ['MapLibre GL', 'GeoJSON / KML', 'React Flow'] },
    { group: 'Research & AI (R&D)', items: ['MCP Server', 'Claude API', 'Zalo chatbot', 'Experimenting with new tech'] },
    { group: 'Automation & RPA', items: ['UiPath', 'Google Apps Script', 'Telegram / Zalo Bot'] },
    { group: 'Data & Low-code', items: ['Looker Studio', 'Recharts', 'AppSheet', 'Google Workspace'] },
  ],
  projects: [
    { name: 'NZ OPS · Telecom operations management', lane: 'erp', org: 'NZ Trading and Services Co., Ltd · 50–300 users', period: '08/2026 – Present',
      tech: 'NestJS · Prisma · PostgreSQL · Next.js 16 · MapLibre GL · React Flow · Expo SDK 58', points: [
      'Designed and built the API, admin web, field app and desktop app (Tauri), plus an MCP gateway for AI.',
      'Fiber-optic infrastructure on a digital map; visual splice/core diagrams; warehouse management (in – out – stock).',
      'Role-based permissions; every data change is logged.',
      'Field app published on Google Play and the App Store.' ] },
    { name: 'NZ ERP · Telecom ERP system (Web + Mobile)', lane: 'erp', org: 'NZ Trading and Services Co., Ltd · 50–300 users', period: '07/2025 – Present',
      tech: 'Next.js 16 · React 19 · TypeScript · PostgreSQL · Prisma · MapLibre GL · React Flow · Expo SDK 58 · TanStack Query', points: [
      'Fiber-optic construction projects, warehouse, assets, income and expenses; AuditLog across the whole API.',
      'Cable routes digitized on a GIS map (GeoJSON/KML); splice diagrams drawn automatically with React Flow.',
      'Face + GPS attendance and leave; automatic piece-rate pay, allowances and penalties from accepted work volume.',
      'Field app works offline and syncs when back online; published on Google Play and the App Store.' ] },
    { name: 'DatNgop.com · AI valuation and distressed real-estate search', lane: 'erp', org: 'Built for AV Vietnam Valuation Services Co., Ltd · 1,000+ users and customers', period: '2026 – Present',
      tech: '3,079+ valuation records · 14k+ state land-price streets · 55k+ land-price locations · 63 old and 34 new provinces', points: [
      'NestJS + Next.js platform: automatic AI asset valuation; state land-price lookup; price-per-m² map; distressed property search by real location.',
      'Built an MCP server for Claude: state price lookup, comparable-asset checks, listing intake into a review queue. Scoped, expiring API keys; every call is logged.',
      'AI employee that advises and surveys customers on Zalo and Telegram: quotes an estimated fee, collects missing details and records the file for staff.' ] },
    { name: 'GB · Business management system', lane: 'erp', org: 'Self-developed product', period: '10/2026 – Present',
      tech: 'NestJS 12 · Prisma 7 · PostgreSQL · Next.js 16 · PWA', points: [
      'HR, attendance, orders, income and expenses, warehouse, bidding, contracts and assets in one system.',
      'Over 120 web screens, installable as an app (PWA).' ] },
    { name: 'WOWS Group management system', lane: 'erp', org: 'WOWS Group JSC · R&D Tech Lead', period: '12/2023 – 06/2025', points: [
      'HR administration: recruitment, e-contracts, annual leave, social insurance setup, automatic personal income tax.',
      'Finance & revenue (partner Song Than): revenue recognition, cost control, financial reports.',
      'LEA English Center management: students, classes, teachers, online tuition.',
      'Cross-department task assignment with automatic KPIs; reporting hub for CRM, quotes, cash flow and HR.' ] },
    { name: 'Digital transformation & construction management', lane: 'low', org: 'ATZ Trading and Services JSC · Solo Developer (survey to handover)', period: '02/2022 – 01/2024',
      tech: 'AppSheet · Google Apps Script · Google Sheets · Zalo/Telegram Webhook', points: [
      'Centralized construction management, daily reports, real-time chatbot alerts.',
      'Payroll Engine: dynamic pay by productivity, seniority and skill grade, removing manual errors.',
      'Mobile attendance, leave, advances and internal cash-flow control.',
      'Rolled out to 100–300 field staff, cutting administrative processing time by 70%.' ] },
    { name: 'Business process automation (RPA Bot)', lane: 'rpa', org: 'ATZ Trading and Services JSC · Solo Developer', period: '01/2023 – 01/2024',
      tech: 'UiPath Studio · UI Automation · AutoCAD API · Excel Automation · Regex', points: [
      'Automated as-built dossiers: data retrieval, aggregation and a complete PDF package.',
      'FPT Mobimap integration: collects acceptance info and pushes data to the system automatically.',
      'Reads AutoCAD drawings and extracts metadata and technical specs into Excel.',
      'Runs reliably 24/7, saving thousands of manual hours and shortening acceptance time.' ] },
    { name: 'Valuation project management & control', lane: 'low', org: 'AV Vietnam Valuation Services Co., Ltd · Solo Developer', period: '03/2024 – 06/2024',
      tech: 'AppSheet · Google Apps Script · Google Drive API · Looker Studio · Telegram Bot API', points: [
      'Moved personal Excel data into a central cloud database with instant progress tracking.',
      'Automatic compliance checker filters violations and calculation errors before saving.',
      'Auto-generates PDF/Word contracts on approval; weekly/monthly revenue reports via Telegram; Looker Studio dashboard.' ] },
    { name: 'Interior business management', lane: 'low', org: 'NANA VN Co., Ltd · Solo Developer', period: '08/2024 – 12/2024',
      tech: 'ReactJS · Next.js · AppSheet · Google Apps Script · Telegram Bot · Looker Studio', points: [
      'Digitized construction contracts, wood-furniture production progress and per-item income/expense.',
      'Filter that detects unit-price deviations in Excel estimates before quoting customers.',
      'Auto-exports contracts, sends periodic reports via Telegram; BI for profit-margin analysis.' ] },
    { name: 'Enterprise ERP & CRM/HRM System (demo)', lane: 'erp', org: 'Personal project · pntechdev.cv', period: '01/2025 – Present',
      tech: 'Next.js 16 · TypeScript · MongoDB · TanStack Query/Table · JWT · PWA · Cloudinary · Recharts', points: [
      'Internal system with CRM, HRM (GPS attendance), warehouse, finance; dynamic org chart using React Flow + Dagre.',
      'Matrix RBAC from UI to API middleware; large data tables with filtering, pagination, Excel import/export.' ] },
  ],
  otherProjects: [
    'SeedMint (10/2026): open-source mock data generator from Prisma/SQL/Zod schemas; seedmint.vercel.app.',
    'LiteDB Studio (11/2026): macOS SQLite manager (Rust, Tauri, React), in early development.',
    'NZ MAP (10/2026): PWA for drawing maps and connection diagrams, no server required.',
    'DinhgiaAV (09–12/2026): rebuilt a listings website while keeping the Google-indexed URLs.',
    'Software quotation app (07/2026): customers, quotes, orders, PDF export.',
    'AP ERP, production order management, forklift management app, Job Qualified World job portal.',
    'Warehouse and inventory system for the Mỳ cay Yagami chain, deployed at Rạch Sỏi, Mỹ Phước, Ô Môn, Cao Lãnh and Cái Tắc branches.',
    'Customer-care CRM for Tan Loan Trading Co., Ltd, the 16th official Honda Vietnam dealer (Honda Ôtô Đắk Lắk – Buôn Ma Thuột).',
    'Production management for HGPT Steel (hgptsteel.com).',
    'Document and audit-file management for IVC Audit Co., Ltd (Hanoi).',
    'Bình Minh project (Hải Phòng): warehouse, forklift and related operations.',
    'Data analytics for In Đức Thành (inducthanh.vn), Hanoi.',
  ],
  note: 'Besides the projects above, I have worked on projects for Viettel and FPT customers. Due to confidentiality they are not listed here; I am happy to discuss them within permitted limits in an interview.',
  pdf: '/cv-ninh-phuoc-en.pdf',
};
