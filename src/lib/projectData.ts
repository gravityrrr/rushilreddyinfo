export interface Project {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string;
    role: string;
    tags?: string[];
    heroImage?: string;
    challenge: string;
    challengeImage?: string;
    challengeDetails?: {
        heading: string;
        mainText: string;
        painPoints: string[];
        goals?: string[];
    };
    research?: {
        heading: string;
        methodology: string;
        findings: { icon: string; title: string; desc: string }[];
    };
    competitors?: { name: string; ui: string; nav: string; access: string }[];
    solution: string;
    solutionDetails?: {
        heading: string;
        description: string;
        modules: {
            title: string;
            desc?: string;
            image?: string;
            icon?: string;
            items?: { source?: string; feature?: string; desc: string }[];
        }[];
    };
    processFlow?: { step: number; title: string; desc: string }[];
    processFlowImage?: string;
    processFlowText?: string;
    accessibility?: {
        heading: string;
        features: string[];
    };
    statComparison?: { before: string; after: string; label: string };
    collaboration?: {
        heading: string;
        text: string;
        points: string[];
        image?: string;
    };
    features: string[];
    impact: {
        metric: string;
        label: string;
        desc?: string;
        value?: string;
    }[];
    impactDetails?: {
        heading: string;
        footer: string;
    };
    conclusion?: { text: string; callout: string };
    category: string;
    prototypeLink?: string;
    visuals: {
        colorTheme: string;
        heroMeshParams: string;
        gallery: { title: string; desc: string; image: string }[];
    };
}

// ------------------------------------------------------------------
// PROJECT 1: SKILL_CORE_OS
// ------------------------------------------------------------------
export const skillCoreOS: Project = {
    id: "skill-core-os",
    slug: "skill-core-os",
    title: "SKILL_CORE_OS",
    subtitle: "Futuristic Role-Based Skill Assessment Platform",
    role: "Full-Stack Developer",
    category: "Web Platform",
    tags: ["React", "TypeScript", "Supabase", "Custom CSS", "Vite"],
    heroImage: "/images/skillcore1.png",
    prototypeLink: "https://agileg.vercel.app/",

    challenge: "Traditional LMS platforms treat every user the same — generic and lifeless.",
    challengeImage: "/images/skillcore2.png",
    challengeDetails: {
        heading: "The Generic LMS Problem",
        mainText: "Every learning management system looks the same — bland interfaces, no role distinction, and workflows that treat students, instructors, and admins as interchangeable. Assessment platforms should feel purposeful, not like an afterthought.",
        painPoints: [
            "One-size-fits-all dashboards force every role into the same generic experience.",
            "Assessment creation workflows are clunky and unintuitive for instructors.",
            "Admins lack real-time visibility into platform health and user activity.",
            "Design quality is sacrificed for 'functional' — resulting in tools nobody wants to use."
        ],
        goals: [
            "Build distinct, role-optimized dashboards for Students, Instructors, and Admins.",
            "Create a hand-crafted design system that feels premium and intentional.",
            "Implement enterprise-grade security with row-level data isolation."
        ]
    },

    solution: "A command-center inspired assessment platform with 3 distinct role-based dashboards.",
    solutionDetails: {
        heading: "Command-Center Architecture",
        description: "SKILL_CORE_OS treats each user role as a first-class citizen with dedicated workflows, custom interfaces, and real-time data views — all wrapped in a military-grade command center aesthetic built entirely from scratch.",
        modules: [
            {
                title: "Student Dashboard",
                icon: "Eye",
                image: "/images/skillcore3.png",
                desc: "Interactive assessment queue with status indicators, MCQ test-taking interface with instant scoring, complete score history, and performance analytics with pass/fail tracking."
            },
            {
                title: "Instructor Dashboard",
                icon: "Layers",
                image: "/images/skillcore4.png",
                desc: "Course management, assessment builder with question bank, 4-option MCQ authoring, student assignment workflows, live monitoring, and weak area detection across assessments."
            },
            {
                title: "Admin Dashboard",
                icon: "Database",
                desc: "Complete user directory with search and filter, role promotion/demotion via dropdown, platform-wide analytics, and real-time system stats across all deployments."
            },
            {
                title: "Custom Design System",
                icon: "Brain",
                desc: "Dark-first color system (#0a0a0c → #1a1a20), command-center aesthetic with purple/teal/red accents, Inter + JetBrains Mono typography — zero UI framework dependencies."
            }
        ]
    },

    processFlow: [
        { step: 1, title: "Sign Up", desc: "Role selection: Student, Instructor, or Admin." },
        { step: 2, title: "Auto-Profile", desc: "Database trigger creates user profile instantly." },
        { step: 3, title: "Role Routing", desc: "Redirected to dedicated role-specific dashboard." },
        { step: 4, title: "Execute", desc: "Take tests, build courses, or manage the platform." }
    ],

    research: {
        heading: "Engineering Decisions",
        methodology: "Built from scratch without component libraries — every pixel hand-crafted with intention and purpose.",
        findings: [
            { icon: "Layers", title: "Zero Framework CSS", desc: "Custom design system with no Tailwind or Material — a hand-crafted dark theme with command-center aesthetics." },
            { icon: "Database", title: "Row-Level Security", desc: "Supabase RLS policies ensure complete data isolation between roles and users." },
            { icon: "Brain", title: "Database Triggers", desc: "Auto-profile creation on signup via PostgreSQL triggers — zero manual provisioning." },
            { icon: "Zap", title: "9-Table Schema", desc: "Profiles, courses, assessments, questions, options, assignments, attempts, answers, and organizations." }
        ]
    },

    features: ["Role-Based Auth", "Custom Design System", "Real-Time Analytics", "Supabase RLS"],

    impact: [
        { metric: "3", label: "Role Dashboards", desc: "Distinct interfaces optimized for Student, Instructor, and Admin workflows." },
        { metric: "9", label: "Database Tables", desc: "Complete relational schema with foreign keys, enums, and RLS policies." },
        { metric: "0", label: "UI Libraries", desc: "Custom design system built entirely from scratch — zero framework dependencies." },
        { metric: "100%", label: "Real Data", desc: "No placeholder content — every screen populated with live database-driven data." }
    ],
    impactDetails: {
        heading: "Built Different",
        footer: "SKILL_CORE_OS proves that assessment platforms don't have to be boring — they can feel like mission control."
    },

    conclusion: {
        text: "When you build the design system yourself, every decision is intentional. No bloat, no compromises, no generic components.",
        callout: "Assessment platforms should feel like tools of precision — not afterthoughts wrapped in Bootstrap."
    },

    visuals: {
        colorTheme: "#9d9bf2",
        heroMeshParams: "from-purple-900/40 via-background to-background",
        gallery: [
            { title: "Login & Role Selection", desc: "Command-center auth portal", image: "/images/skillcore1.png" },
            { title: "Student Dashboard", desc: "Assessment queue and analytics", image: "/images/skillcore2.png" },
            { title: "Instructor View", desc: "Course and assessment builder", image: "/images/skillcore3.png" },
            { title: "Admin Console", desc: "Platform-wide management", image: "/images/skillcore4.png" }
        ]
    }
};

// ------------------------------------------------------------------
// PROJECT 2: VANTAGE
// ------------------------------------------------------------------
export const vantage: Project = {
    id: "vantage",
    slug: "vantage",
    title: "Vantage",
    subtitle: "Premium Rental Property Management for Android",
    role: "Android Developer",
    category: "Mobile App",
    tags: ["Kotlin", "MVVM", "Supabase", "Material Design", "WorkManager"],
    heroImage: "/images/rental1.png",
    prototypeLink: "https://github.com/gravityrrr/rentmade",

    challenge: "Landlords manage properties across scattered tools — spreadsheets, WhatsApp, and memory.",
    challengeImage: "/images/rental2.png",
    challengeDetails: {
        heading: "The Landlord's Digital Gap",
        mainText: "Independent landlords manage properties across scattered tools — WhatsApp groups for tenant communication, spreadsheets for rent tracking, paper files for documents. There's no single source of truth for India's massive rental economy.",
        painPoints: [
            "Rent collection tracking relies on memory, chat logs, and spreadsheets.",
            "Tenant documents (Aadhar, leases) are scattered across phones and file cabinets.",
            "No automated reminders — landlords manually chase overdue payments every month.",
            "Utility billing (water, electricity, trash) adds layers of untracked complexity."
        ],
        goals: [
            "Consolidate all property management into a single native Android experience.",
            "Automate overdue detection and rent reminders via background services.",
            "Deliver institutional-grade financial clarity to independent landlords."
        ]
    },

    solution: "A Bloomberg Terminal for landlords — institutional clarity in a premium native Android app.",
    solutionDetails: {
        heading: "Bloomberg Terminal for Landlords",
        description: "Vantage brings institutional-grade clarity to independent property management — a native Android experience with dark-luxe aesthetics, real-time Supabase sync, and background intelligence that works even when the app is closed.",
        modules: [
            {
                title: "Property Portfolio",
                image: "/images/rental3.png",
                desc: "Full CRUD for properties with hero images, unit management (door numbers, floors, types), occupancy tracking, and revenue trend charts via MPAndroidChart."
            },
            {
                title: "Tenant Lifecycle",
                image: "/images/rental4.png",
                desc: "Rich profiles with contact info, lease dates, payment status tracking (Paid/Pending/Overdue), document vault for Aadhar & leases, and one-tap call/WhatsApp/remind actions."
            },
            {
                title: "Financial Ledger",
                image: "/images/rental5.png",
                desc: "Monthly line items for rent, water, electricity, and trash per tenant. Per-category payment recording, complete transaction history, and YTD revenue dashboard."
            },
            {
                title: "Smart Reminders",
                desc: "WorkManager-powered periodic rent checks that run even when the app is closed. Auto-overdue marking after configurable grace periods and targeted push notifications."
            }
        ]
    },

    processFlow: [
        { step: 1, title: "Add Property", desc: "Define properties with units, images, and details." },
        { step: 2, title: "Onboard Tenants", desc: "Link tenants to units with rent and lease data." },
        { step: 3, title: "Track Payments", desc: "Monthly ledger with per-category breakdowns." },
        { step: 4, title: "Auto-Remind", desc: "Background worker handles notifications silently." }
    ],

    research: {
        heading: "Architecture Decisions",
        methodology: "Clean MVVM architecture with repository pattern, ensuring separation of concerns and testability across all data layers.",
        findings: [
            { icon: "Layers", title: "MVVM + Repository", desc: "Clean separation — Activities observe ViewModels via LiveData, repositories handle all Supabase communication." },
            { icon: "Database", title: "25+ API Endpoints", desc: "Comprehensive Retrofit interface covering properties, tenants, units, payments, bills, settings, and admin operations." },
            { icon: "Zap", title: "Background Intelligence", desc: "WorkManager-powered RentReminderWorker runs periodic checks — marks overdue tenants and fires notifications." },
            { icon: "Eye", title: "Dark-Luxe Design", desc: "Deep navy backgrounds (#090B12) with warm gold accents (#D6B46D) — premium financial instrument aesthetic." }
        ]
    },

    collaboration: {
        heading: "Platform Capabilities",
        text: "Vantage is built to handle the full lifecycle of rental property management on Android.",
        points: [
            "Supabase Auth with JWT session tokens and SharedPreferences persistence.",
            "Supabase Storage for secure Aadhar ID and lease agreement uploads.",
            "Interactive rent calendar via Kizitonwose CalendarView.",
            "Admin dashboard for platform-level user oversight and role management."
        ]
    },

    features: ["Property Portfolio", "Tenant Lifecycle", "Financial Ledger", "Smart Reminders"],

    impact: [
        { metric: "MVVM", label: "Architecture", desc: "Clean architecture with Repository pattern for maintainable, testable code." },
        { metric: "25+", label: "API Endpoints", desc: "Comprehensive Retrofit layer covering every property management operation." },
        { metric: "24/7", label: "Background", desc: "WorkManager runs automated rent checks even when app is closed." },
        { metric: "RLS", label: "Data Security", desc: "Row-Level Security — landlords only ever see their own portfolio data." }
    ],
    impactDetails: {
        heading: "Real-World Impact",
        footer: "Vantage turns scattered spreadsheets and chat logs into a single, authoritative source of truth for every property in a landlord's portfolio."
    },

    conclusion: {
        text: "Property management doesn't need to be chaotic. With the right tools, every landlord can operate with institutional-grade precision.",
        callout: "Because your portfolio deserves the same clarity as a Bloomberg terminal."
    },

    visuals: {
        colorTheme: "#D6B46D",
        heroMeshParams: "from-yellow-900/40 via-background to-background",
        gallery: [
            { title: "Dashboard", desc: "Revenue stats and portfolio overview", image: "/images/rental1.png" },
            { title: "Property Cards", desc: "Portfolio management view", image: "/images/rental2.png" },
            { title: "Tenant Details", desc: "Full tenant profile and billing", image: "/images/rental3.png" },
            { title: "Payment Ledger", desc: "Monthly breakdown tracking", image: "/images/rental4.png" },
            { title: "Settings", desc: "App preferences and customization", image: "/images/rental5.png" },
            { title: "Calendar View", desc: "Rent due date calendar", image: "/images/rental6.png" }
        ]
    }
};

// ------------------------------------------------------------------
// PROJECT 3: POKER & CABO
// ------------------------------------------------------------------
export const pokerNCabo: Project = {
    id: "poker-n-cabo",
    slug: "poker-n-cabo",
    title: "Poker & Cabo",
    subtitle: "Real-Time Multiplayer Gaming Platform",
    role: "Full-Stack Developer",
    category: "Web Platform",
    tags: ["React 19", "TypeScript", "Supabase Realtime", "Framer Motion", "Jotai"],
    heroImage: "/images/poker1.png",

    challenge: "Real-time multiplayer games demand server-side trust and client-side speed simultaneously.",
    challengeDetails: {
        heading: "Game Logic Meets Security",
        mainText: "Building a real-time multiplayer card game isn't just about dealing cards — it's about ensuring nobody cheats, every action is validated server-side, and the experience feels seamless despite complex distributed state across multiple connected players.",
        painPoints: [
            "Client-side game logic is trivially exploitable — hands must be invisible to opponents.",
            "Turn-based actions require server-side validation to prevent out-of-turn plays.",
            "Chip economy needs transactional integrity — no double-spending, no phantom balances.",
            "Real-time synchronization across multiple players demands robust WebSocket handling."
        ],
        goals: [
            "Execute 100% of game logic server-side via PostgreSQL stored procedures.",
            "Achieve real-time WebSocket sync for game state, chat, and player presence.",
            "Build a premium glassmorphism UI that makes online gaming feel luxurious."
        ]
    },

    solution: "Server-side intelligence — every card deal, bet, and pot runs through PostgreSQL RPCs.",
    solutionDetails: {
        heading: "Server-Side Game Engine",
        description: "Every card deal, every bet, every pot distribution runs through PostgreSQL stored procedures — making the game provably fair and impossible to exploit from the client. The frontend is purely a presentation layer.",
        modules: [
            {
                title: "PostgreSQL Game Engine",
                icon: "Database",
                desc: "Stored procedures handle deck generation, hand dealing, turn validation, pot distribution, and winner determination — zero game logic on the client."
            },
            {
                title: "Real-Time Sync",
                icon: "Zap",
                desc: "Supabase Realtime WebSockets push live game state updates, active player statuses, and in-game chat to all connected players simultaneously."
            },
            {
                title: "Virtual Economy",
                icon: "Layers",
                desc: "Comprehensive chip management with transaction ledger, buy-ins, gifts between players, and complete audit trail — all handled server-side."
            },
            {
                title: "Premium Interface",
                icon: "Eye",
                desc: "Glassmorphism card UI with Framer Motion animations, Jotai atomic state management, and responsive layouts built with Tailwind CSS v4."
            }
        ]
    },

    processFlow: [
        { step: 1, title: "Join Lobby", desc: "Authenticate and enter the game lobby." },
        { step: 2, title: "Create/Join Table", desc: "Host a new game or join an existing one." },
        { step: 3, title: "Play in Real-Time", desc: "Bet, call, raise, fold — all validated server-side." },
        { step: 4, title: "Settle & Track", desc: "Chips auto-distributed, history logged to ledger." }
    ],

    research: {
        heading: "Security Architecture",
        methodology: "The backend strictly guards data integrity using PostgreSQL capabilities — no game state is ever trusted from the client.",
        findings: [
            { icon: "Database", title: "Private Hands", desc: "RLS policies on player_hands table ensure users can only read their own hole cards — opponents can never peek." },
            { icon: "Brain", title: "Server Validation", desc: "Actions (fold, call, raise) are validated by PostgreSQL RPCs — preventing invalid moves and out-of-turn actions." },
            { icon: "Layers", title: "Transactional Chips", desc: "Chip balances handled entirely via server-side logic and the transactions ledger — impossible to forge." },
            { icon: "Zap", title: "Turn Timers", desc: "Server-side timeout handling marks inactive players as away — maintaining game flow integrity." }
        ]
    },

    features: ["Real-Time Multiplayer", "Server-Side Game Logic", "Virtual Economy", "Premium UI"],

    impact: [
        { metric: "100%", label: "Server-Side Logic", desc: "Every game action validated and executed in PostgreSQL stored procedures." },
        { metric: "Real-Time", label: "WebSocket Sync", desc: "Live game state, chat, and player presence via Supabase Realtime." },
        { metric: "RLS", label: "Private Hands", desc: "Row-Level Security ensures opponents can never see your cards." },
        { metric: "Full", label: "Audit Trail", desc: "Complete transaction ledger for every chip movement in the economy." }
    ],
    impactDetails: {
        heading: "Provably Fair Gaming",
        footer: "When the server owns the truth, every hand is fair, every bet is valid, and every pot is distributed correctly."
    },

    conclusion: {
        text: "Real-time multiplayer games are one of the hardest problems in web development. Poker & Cabo solves it with server-side authority and client-side elegance.",
        callout: "The best game engine is one the player never has to think about — it just works, every time."
    },

    visuals: {
        colorTheme: "#10b981",
        heroMeshParams: "from-emerald-900/40 via-background to-background",
        gallery: []
    }
};

// ------------------------------------------------------------------
// PROJECT 4: FAMILY TREE
// ------------------------------------------------------------------
export const familyTree: Project = {
    id: "family-tree",
    slug: "family-tree",
    title: "Family Tree",
    subtitle: "Interactive Ancestry Mapping & Visualization",
    role: "Full-Stack Developer",
    category: "Web Platform",
    tags: ["Next.js", "TypeScript", "Supabase", "SVG Canvas", "Tailwind CSS"],

    challenge: "Family history is scattered across minds, albums, and chat groups — never visualized.",
    challengeDetails: {
        heading: "Scattered Ancestry, Lost Stories",
        mainText: "Family history lives in the minds of elders, scattered across photo albums, and lost in WhatsApp groups. There's no centralized, visual way to map relationships and preserve stories for the generations that come after.",
        painPoints: [
            "Family relationships are complex — parents, spouses, siblings, cousins all intersect in non-linear ways.",
            "Photos, dates, and life stories are scattered across devices, platforms, and physical media.",
            "Sharing family data requires careful privacy controls — not everyone should see everything.",
            "Visualizing multi-generational trees at scale is a genuine UX and rendering challenge."
        ],
        goals: [
            "Build an interactive, pannable, zoomable SVG tree visualization.",
            "Implement invite-only authentication for family-level privacy.",
            "Support rich person profiles with photos, life events, and relationship tracking."
        ]
    },

    solution: "A visual ancestry engine with SVG tree rendering, invite-only auth, and rich person profiles.",
    solutionDetails: {
        heading: "Visual Ancestry Engine",
        description: "An interactive SVG canvas where families can map their ancestry, record life events, upload photos, and share their tree with relatives — all secured with invite-only access and row-level security.",
        modules: [
            {
                title: "SVG Tree Canvas",
                icon: "Layers",
                desc: "Pannable, zoomable tree visualization with generation-based color coding (purple → blue → green → amber → pink), touch support, and responsive rendering."
            },
            {
                title: "Rich Person Profiles",
                icon: "Eye",
                desc: "Hero cards with avatar, life facts grid, relationship chips (parent, child, spouse, sibling), photo upload (camera/library/URL), and chronological timeline events."
            },
            {
                title: "Invite-Only Security",
                icon: "Database",
                desc: "No public signups — users are invited by admin. Service role key isolated server-side. All tables protected with per-user RLS policies."
            },
            {
                title: "3-Step Onboarding",
                icon: "Brain",
                desc: "Guided setup flow: name your tree → add yourself as the first member → start exploring. Progressive disclosure reduces cognitive load."
            }
        ]
    },

    processFlow: [
        { step: 1, title: "Get Invited", desc: "Admin sends invite — no public signups allowed." },
        { step: 2, title: "Onboarding", desc: "Name your tree and add yourself as root member." },
        { step: 3, title: "Build the Tree", desc: "Add family members with relationships and events." },
        { step: 4, title: "Share & Explore", desc: "Copy shareable link, search members, export to PDF." }
    ],

    research: {
        heading: "Technical Challenges",
        methodology: "Building a tree visualization that scales across generations required careful consideration of rendering performance and data modeling.",
        findings: [
            { icon: "Layers", title: "Tree Layout Algorithm", desc: "Custom layout engine calculates node positions across generations, handling variable branch depths and sibling spacing." },
            { icon: "Database", title: "Relational Modeling", desc: "5 core tables (profiles, trees, persons, relationships, events) with cascading foreign keys and enum types." },
            { icon: "Eye", title: "Generation Colors", desc: "Automatic color coding: great-grandparents (purple) → grandparents (blue) → parents (green) → self (brand) → children (amber)." },
            { icon: "Brain", title: "Middleware Auth", desc: "Every route is guarded — unauthenticated users redirect to login, first-time users redirect to onboarding." }
        ]
    },

    accessibility: {
        heading: "Privacy & Security First",
        features: [
            "Invite-only authentication — no public signups",
            "Row-Level Security on all 5 database tables",
            "Service role key isolated to server-side API routes",
            "Middleware protection on every application route"
        ]
    },

    features: ["SVG Tree Visualization", "Invite-Only Auth", "Rich Profiles", "Timeline Events"],

    impact: [
        { metric: "SVG", label: "Tree Engine", desc: "Interactive pannable, zoomable canvas with generation-based color coding." },
        { metric: "5", label: "Core Tables", desc: "Profiles, trees, persons, relationships, and events — fully relational with RLS." },
        { metric: "Invite", label: "Only Auth", desc: "Zero public signups — family-level privacy enforced at the authentication layer." },
        { metric: "PDF", label: "Export", desc: "Print-ready tree export via clean print stylesheet and browser dialog." }
    ],
    impactDetails: {
        heading: "Preserving History",
        footer: "Every family has stories worth preserving. Family Tree gives them a permanent, visual home."
    },

    conclusion: {
        text: "The best technology disappears into the experience. Family Tree is about the stories, not the software.",
        callout: "Because every family deserves a place to map where they came from — and who they are."
    },

    visuals: {
        colorTheme: "#185FA5",
        heroMeshParams: "from-blue-900/40 via-background to-background",
        gallery: []
    }
};

// ------------------------------------------------------------------
// ALL PROJECTS
// ------------------------------------------------------------------
export const PROJECTS: Project[] = [
    skillCoreOS,
    vantage,
    pokerNCabo,
    familyTree
];

export function getProjectBySlug(slug: string) {
    return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string) {
    const currentIndex = PROJECTS.findIndex(p => p.slug === currentSlug);
    const nextIndex = (currentIndex + 1) % PROJECTS.length;
    return PROJECTS[nextIndex];
}
