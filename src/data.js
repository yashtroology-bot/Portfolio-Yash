// ─────────────────────────────────────────────────────────────
//  Portfolio content — 100% synced with yash_updated_resume_2026.pdf
// ─────────────────────────────────────────────────────────────

export const profile = {
    name: 'Yash Shukla',
    firstName: 'Yash',
    title: 'Senior Full Stack Engineer',
    roles: [
        'Senior Full Stack Engineer',
        'TypeScript · React/Next.js · Node.js',
        'Python FastAPI · Distributed Systems · AI/RAG',
    ],
    tagline:
        'Senior Full Stack Engineer with 3.9+ years of experience architecting scalable, performance-critical web applications using TypeScript, React/Next.js, Node.js, and Python (FastAPI) — from 60-FPS interfaces and event-driven backends to production AI/RAG workflows and automated CI/CD.',
    aboutSummary:
        'I own products end to end across the stack — pairing responsive TypeScript/React interfaces with resilient APIs, clean data models, and automated DevOps pipelines. Over 3.9+ years across multi-tenant B2B SaaS, high-concurrency Gov-Tech, and Ed-Tech, I have led platform architecture at Troology, scaled real-time systems at Cognitivo, and shipped Go microservices and SSR frontends at Singularies.',
    location: 'Lucknow / Gonda, UP, India • Open to Relocate / Remote',
    email: 'shuklayash457@gmail.com',
    phone: '+91 9838576734',
    phoneRaw: '9838576734',
    github: 'https://github.com/yashshuklaaa',
    linkedin: 'https://www.linkedin.com/in/yash-shukla-b92553212/',
    resume: '/yash_updated_resume_2026.pdf',
    resumeDownloadName: 'yash_updated_resume_2026.pdf',
    currentCompany: 'Troology',
}

export const stats = [
    { value: 3.9, decimals: 1, suffix: '+', label: 'Years of experience' },
    { value: 3, suffix: '', label: 'Tech companies' },
    { value: 1000, suffix: '+', label: 'DSA problems solved' },
    { value: 831, suffix: '', label: 'Day LeetCode streak' },
]

export const impactHighlights = [
    {
        metric: '45%',
        label: 'Faster UI Renders',
        detail: '60-FPS virtualization across 50,000+ enterprise records & SSR optimization',
    },
    {
        metric: '60%',
        label: 'Lower API Latency',
        detail: 'Indexed queries, cursor pagination & TanStack Query hydration',
    },
    {
        metric: '80%',
        label: 'Faster Doc Verification',
        detail: 'Human-in-the-loop PDF ingestion with confidence scoring & caching',
    },
    {
        metric: '95+',
        label: 'Lighthouse Score',
        detail: 'Code-split bundles, ARIA accessibility & 1.2s faster First Contentful Paint',
    },
]

export const expertise = [
    {
        icon: 'layout',
        title: 'Frontend & UI Architecture',
        tag: 'Frontend',
        text: 'Type-safe, accessible interfaces built for complex enterprise workflows — virtualized data grids, reusable component systems, code-split routes, and sustained 95+ Lighthouse scores.',
        stack: [
            'React.js',
            'Next.js',
            'TypeScript',
            'AG Grid',
            'Storybook',
            'Tailwind CSS',
            '95+ Lighthouse',
        ],
    },
    {
        icon: 'server',
        title: 'Distributed Backend & Realtime',
        tag: 'Backend',
        text: 'High-throughput REST and GraphQL services, multi-tenant RBAC, asynchronous worker queues, and low-latency bidirectional event streaming built for traffic surges.',
        stack: [
            'Node.js',
            'Express',
            'Python FastAPI',
            'Go',
            'PostgreSQL / MongoDB',
            'Redis',
            'BullMQ',
            'Socket.IO',
            'SSE',
        ],
    },
    {
        icon: 'brain',
        title: 'Production GenAI & RAG',
        tag: 'Gen AI',
        text: 'Grounded AI features wired directly into product UIs — hybrid vector retrieval, precision reranking, deterministic function calling, and structured PDF-to-schema pipelines.',
        stack: [
            'LangChain',
            'ChromaDB',
            'Hybrid Search',
            'Cross-Encoder Reranking',
            'Tool Calling',
            'LLM PDF Pipelines',
        ],
    },
]

export const experiences = [
    {
        company: 'Troology',
        role: 'Senior Full Stack Engineer',
        period: 'Sep 2025 — Present',
        location: 'On-Site · scalepart.com',
        current: true,
        summary:
            'Architecting and owning ScalePart, a live multi-tenant Industrial AI, IoT & Field Service B2B SaaS platform, alongside high-concurrency Gov-Tech disaster-response systems.',
        points: [
            'Architected and own the live ScalePart multi-tenant B2B SaaS platform end to end (React/TypeScript frontend, Node.js/Express APIs, MongoDB, hierarchical RBAC) over 50,000+ records, cutting render time by 45% and API load latency by 60% via virtualization, pagination, and React Query caching.',
            'Built an LLM document-extraction pipeline with response caching, confidence scoring, and human-in-the-loop verification tables to parse complex PDF manuals into structured MongoDB schemas, cutting manual verification time by 80%.',
            'Engineered a streaming RAG AI Copilot with Generative UI using a custom ReadableStream SSE parser, rendering inline Recharts graphs, PDF citations, and 1-click Quote/Ticket triggers.',
            'Established DevOps and quality workflows using GitHub Actions CI/CD, Dockerized deployments, and Sentry monitoring; raised Lighthouse performance and accessibility scores to 95+ via render profiling, bundle optimization, and ARIA fixes.',
            'Engineered high-concurrency, real-time UI and API features for the UPSDMA Rahat Sewa App used by SDRF personnel in disaster-response operations.',
        ],
        tags: ['React 18', 'TypeScript', 'Node.js', 'MongoDB', 'SSE / RAG', 'Docker & CI/CD', 'Sentry'],
    },
    {
        company: 'Cognitivo',
        role: 'Full Stack Developer',
        period: 'Jun 2024 — Aug 2025',
        location: 'Hybrid',
        summary:
            'Re-architected high-concurrency REST/GraphQL APIs, shipped workflow-integrated GPT automation, and refactored legacy frontends for a 1.2s faster First Contentful Paint.',
        points: [
            'Re-architected REST and GraphQL APIs on Node.js with PostgreSQL/MongoDB, query optimization, and caching/hydration, maintaining UI and backend stability through a 50% surge in concurrent user traffic.',
            'Shipped an OpenAI GPT-based conversational assistant wired to application workflows, automating 40% of support queries and improving user retention by 25%.',
            'Implemented real-time Web Push Notifications (Service Workers, VAPID) lifting DAU engagement by 35%, and built Monday.com webhook automations saving 15+ hours/week of manual syncing.',
            'Refactored legacy frontend to React, TypeScript, Material UI, and Tailwind CSS, cutting First Contentful Paint by 1.2s and improving responsiveness and web accessibility.',
        ],
        tags: ['Node.js', 'GraphQL', 'PostgreSQL', 'React', 'TypeScript', 'Service Workers', 'OpenAI GPT'],
    },
    {
        company: 'Singularies Pvt Ltd',
        role: 'Software Engineer',
        period: 'Jan 2023 — May 2024',
        location: 'Remote',
        summary:
            'Built fault-tolerant Go microservices, migrated core product views to Remix SSR (-45% initial load time), and standardized UI delivery with Tailwind CSS & Storybook.',
        points: [
            'Developed scalable, fault-tolerant backend microservices in Go (Golang) and integrated critical third-party APIs with automated retries and structured error handling.',
            'Migrated core product views to Remix and React.js with Server-Side Rendering (SSR), cutting initial load time by 45% and improving organic SEO performance.',
            'Built a reusable, accessible component library with Tailwind CSS and Storybook, accelerating frontend delivery by 30% and standardizing UI across products.',
        ],
        tags: ['Go (Golang)', 'Remix SSR', 'React.js', 'TypeScript', 'Storybook', 'Tailwind CSS'],
    },
]

export const projects = [
    {
        title: 'ScalePart: Multi-Tenant Industrial AI, IoT & Field Service SaaS',
        category: 'fullstack',
        categories: ['fullstack', 'ai'],
        label: 'Industrial AI & IoT SaaS · Flagship',
        featured: true,
        preview: {
            src: '/previews/scalepart.png',
            alt: 'ScalePart Multi-Tenant Industrial AI, IoT & Field Service SaaS screenshot',
            domain: 'scalepart.com',
            variant: 'scalepart',
            badges: ['~320K+ LOC', '6-Role RBAC', '85+ Models'],
        },
        description:
            'Enterprise 6-role B2B SaaS (~320K+ LOC, 85+ Mongoose models, 120+ code-split React routes) uniting field-service workflows, Streaming RAG Copilot with inline Recharts, AI PDF-to-Catalogue ingestion, ScaleTruth IoT telemetry, React-Leaflet GIS fleet maps, AWS S3 storage, and metered PayPal session-pool billing.',
        highlights: [
            'Architected 6-role B2B SaaS (~320K+ LOC, 85+ Mongoose models, 120+ code-split React routes) with hierarchical RBAC, AWS S3 multipart/presigned storage, lazyWithRetry chunk recovery, and 60-FPS react-window / AG Grid virtualization',
            'Built RBAC-enforced Streaming RAG Copilot (37-module LLM function-calling dispatcher + custom ReadableStream SSE parser rendering inline Recharts, PDF citations & 1-click Quote/Ticket triggers) and AI PDF-to-Catalogue ingestion',
            'Engineered metered Session-Pool Subscription & PayPal Billing with sub-account quota inheritance, entitlement guards, and nightly reconciliation crons to auto-heal dropped webhooks',
            'Shipped AsyncLocalStorage + GeoIP compliance audit logs, cross-tab BroadcastChannel session locks, Socket.IO presence, ScaleTruth IoT telemetry sync, and clustered React-Leaflet GIS maps',
        ],
        tech: ['React 18', 'TypeScript', 'Node.js / Bun', 'Express', 'MongoDB', 'Socket.IO', 'AWS S3', 'PayPal', 'React-Leaflet', 'Recharts'],
        links: { live: 'https://scalepart.com/' },
    },
    {
        title: 'OmniRAG: Multimodal RAG & Database Agent',
        category: 'ai',
        categories: ['ai', 'fullstack'],
        label: 'Gen AI & DB Agent · Open Source',
        featured: true,
        preview: {
            src: '/previews/omnirag.png',
            alt: 'OmniRAG Multimodal RAG and Database Agent screenshot',
            domain: 'omnirag · fastapi + react',
            variant: 'omnirag',
            badges: ['-65% Latency', 'Hybrid Search', 'Text-to-MQL'],
        },
        description:
            'Full-stack document intelligence and database agent combining a FastAPI AI microservice, Node.js API gateway, and React client for hybrid retrieval, natural-language MongoDB querying, and real-time SSE token streaming.',
        highlights: [
            'Cut user-perceived latency by 65% by streaming Groq-hosted Llama-3.1 tokens to React via Server-Sent Events (SSE)',
            'Engineered hybrid retrieval with ChromaDB vector search, Cross-Encoder Reranking, and agentic DuckDuckGo web-search fallback',
            'Built an autonomous Text-to-MQL agent translating natural-language queries into MongoDB aggregation pipelines',
            'Offloaded heavy PDF parsing and embedding jobs to BullMQ + Redis background workers with live WebSocket progress',
        ],
        tech: ['FastAPI', 'Node.js', 'React', 'LangChain', 'ChromaDB', 'Redis', 'BullMQ', 'SSE'],
        links: { github: 'https://github.com/yashshuklaaa' },
    },
    {
        title: 'Jalshaala: Full-Stack MOOC Ed-Tech Platform',
        category: 'fullstack',
        categories: ['fullstack'],
        label: 'Ed-Tech Platform · Live',
        featured: false,
        preview: {
            src: '/previews/jalshaala.png',
            alt: 'Jalshaala MOOC Ed-Tech Platform screenshot',
            domain: 'new.jalshaala.com',
            variant: 'jalshaala',
            badges: ['Solo Architecture', 'RBAC & Courses', 'Production'],
        },
        description:
            'End-to-end MOOC learning platform owned from database design to cloud deployment, featuring role-based learner/instructor portals, interactive curriculum progression, and responsive UI.',
        highlights: [
            'Live production Ed-Tech platform at new.jalshaala.com architected, built, and deployed end to end',
            'Role-based authentication, structured course management, and interactive student progress workflows',
            'Responsive React & Tailwind CSS frontend backed by indexed MongoDB schemas and Node.js REST APIs',
        ],
        tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
        links: { live: 'https://new.jalshaala.com/?showWebsite=true' },
    },
    {
        title: 'UPSDMA Rahat Sewa App',
        category: 'fullstack',
        categories: ['fullstack'],
        label: 'Gov-Tech · Disaster Response',
        description:
            'High-concurrency emergency coordination platform used by SDRF personnel and Aapda Mitra volunteers under the Uttar Pradesh State Disaster Management Authority.',
        highlights: [
            'Engineered real-time UI and high-concurrency API workflows for SDRF field personnel during active disaster-response operations',
            'Designed resilient data synchronization and low-overhead payloads for reliable field operation',
        ],
        tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
        links: {},
    },
    {
        title: 'Workflow-Integrated GPT Assistant & Automations',
        category: 'ai',
        categories: ['ai'],
        label: 'Enterprise Automation · Cognitivo',
        description:
            'Production OpenAI GPT assistant wired into core SaaS workflows alongside VAPID Web Push notifications and Monday.com webhook sync pipelines.',
        highlights: [
            'Automated 40% of support queries and improved user retention by 25% via context-aware workflow actions',
            'Lifted DAU engagement by 35% with Service Worker Web Push and saved 15+ hours/week via Monday.com webhooks',
        ],
        tech: ['OpenAI GPT', 'Node.js', 'React', 'TypeScript', 'PostgreSQL', 'Service Workers'],
        links: {},
    },
]

// icon keys map to react-icons in App.jsx
export const skillGroups = [
    {
        name: 'Frontend & UI',
        skills: [
            { name: 'TypeScript', icon: 'typescript' },
            { name: 'JavaScript (ES6+)', icon: 'javascript' },
            { name: 'React.js', icon: 'react' },
            { name: 'Next.js', icon: 'nextjs' },
            { name: 'Remix', icon: 'remix' },
            { name: 'TanStack Query', icon: 'zap' },
            { name: 'Redux Toolkit / Zustand', icon: 'redux' },
            { name: 'Tailwind CSS', icon: 'tailwind' },
            { name: 'Material UI', icon: 'mui' },
            { name: 'AG Grid', icon: 'grid' },
            { name: 'Storybook', icon: 'layout' },
        ],
    },
    {
        name: 'Backend & Realtime',
        skills: [
            { name: 'Node.js', icon: 'node' },
            { name: 'Express.js', icon: 'express' },
            { name: 'Python (FastAPI)', icon: 'fastapi' },
            { name: 'Go (Golang)', icon: 'go' },
            { name: 'REST APIs', icon: 'server' },
            { name: 'GraphQL', icon: 'graphql' },
            { name: 'Socket.IO', icon: 'socketio' },
            { name: 'BullMQ', icon: 'layers' },
            { name: 'SSE Streaming', icon: 'zap' },
            { name: 'RBAC & Auth', icon: 'terminal' },
            { name: 'Service Workers / Web Push', icon: 'bell' },
        ],
    },
    {
        name: 'Databases, Cloud & DevOps',
        skills: [
            { name: 'MongoDB', icon: 'mongodb' },
            { name: 'PostgreSQL', icon: 'postgres' },
            { name: 'Redis', icon: 'redis' },
            { name: 'ChromaDB (Vector DB)', icon: 'database' },
            { name: 'Docker', icon: 'docker' },
            { name: 'GitHub Actions CI/CD', icon: 'git' },
            { name: 'Google Cloud (GCP)', icon: 'gcp' },
            { name: 'AWS S3', icon: 'server' },
            { name: 'Vercel & Linux', icon: 'terminal' },
            { name: 'Sentry Monitoring', icon: 'cpu' },
        ],
    },
    {
        name: 'AI / LLM & Testing',
        skills: [
            { name: 'RAG Architecture', icon: 'brain' },
            { name: 'LangChain', icon: 'langchain' },
            { name: 'OpenAI (GPT)', icon: 'openai' },
            { name: 'Groq (Llama-3.1)', icon: 'cpu' },
            { name: 'Hybrid Search & Reranking', icon: 'layers' },
            { name: 'Tool / Function Calling', icon: 'terminal' },
            { name: 'Playwright', icon: 'code' },
            { name: 'Jest / Vitest', icon: 'code' },
            { name: 'Postman', icon: 'postman' },
        ],
    },
]

export const marquee = [
    'typescript', 'react', 'nextjs', 'node', 'fastapi', 'go', 'postgres', 'mongodb',
    'redis', 'socketio', 'docker', 'gcp', 'tailwind', 'graphql', 'openai', 'langchain',
    'python', 'remix', 'git', 'express',
]

export const achievements = [
    { icon: 'gfg', value: '#1', title: 'College Rank', text: 'Ranked 1st in college on GeeksforGeeks.' },
    { icon: 'leetcode', value: '1540', title: 'LeetCode Rating', text: '3-Star Coder on LeetCode (1540 rating, Top 34%).' },
    { icon: 'code', value: '1000+', title: 'Problems Solved', text: 'Solved 1,000+ DSA problems across LeetCode, GeeksforGeeks, and CodeChef.' },
    { icon: 'flame', value: '831', title: 'Day Streak', text: 'Maintained an 831-day longest streak on LeetCode.' },
]

export const education = [
    {
        period: '2020 — 2024',
        school: 'Rajkiya Engineering College, Bijnor',
        degree: 'B.Tech in Electrical Engineering',
        grade: 'CGPA: 7.56 / 10 · Bijnor, India',
    },
]
