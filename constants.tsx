// Import local photos from assets directory
import heroImage from './assets/harry2.jpeg';
import aboutImage from './assets/harry3.jpeg';
import originalPhoto from './assets/MOK_0369 (2).JPG';
import bomaImage from './assets/boma1.png';
const profileImage = originalPhoto;

import { Experience, Project, SkillCategory } from './types';

export const PERSONAL_INFO = {
  name: "Harrison Thiong'o Kuria",
  firstName: "Harrison",
  title: "Mobile (Flutter & Kotlin) & Go Backend Engineer",
  location: "Nairobi, Kenya",
  email: "harrisonkuria254@gmail.com",
  phone: "+254712311209",
  linkedin: "https://linkedin.com/in/harrison-kuria",
  github: "https://github.com/harry-kuria",
  summary:
    "Software Engineer with 5+ years of experience shipping Android & iOS mobile applications (Flutter & native Kotlin) backed by high-concurrency Go microservices. Specialized in offline-first sync, native platform bridges, and low-latency financial & health systems."
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Mobile (Android & iOS)",
    summary:
      "End-to-end delivery across Flutter (Android & iOS) and native Android (Kotlin & Jetpack Compose), including Platform Channels for hardware/SDK access and offline-first sync.",
    skills: [
      "Flutter & Dart (Android / iOS)",
      "Kotlin & Jetpack Compose",
      "Platform Channels & Native SDKs",
      "Offline-First Sync (Room / SQLite)",
      "BLoC / Riverpod / Coroutines & Flow",
      "App Store & Google Play Releases"
    ]
  },
  {
    category: "Backend Engineering (Go)",
    summary:
      "Designing fault-tolerant, concurrent Go services handling real-time payments, idempotent financial ledgers, Protobuf synchronization, and sub-50ms relational queries.",
    skills: [
      "Go (Golang) & Goroutines",
      "gRPC / Protobuf & REST APIs",
      "Microservices & Idempotent Ledgers",
      "PostgreSQL & Query Optimization",
      "Redis & Async Workers",
      "Distributed Systems & Locking"
    ]
  },
  {
    category: "Cloud & Release Ops",
    summary:
      "Automated mobile and backend delivery pipelines from code signing and TestFlight/Play Console tracks to containerized Go deployments.",
    skills: [
      "Docker & Kubernetes",
      "GitHub Actions & Fastlane CI/CD",
      "TestFlight & Play Console Tracks",
      "AWS & Firebase",
      "Unit & Integration Testing",
      "Maven Central Publishing (GPG)"
    ]
  },
  {
    category: "Web & Product Systems",
    summary:
      "Building companion admin dashboards, clinical portals, and responsive web interfaces with strict RBAC and real-time API integration.",
    skills: [
      "React & TypeScript",
      "Next.js & Vite",
      "Tailwind CSS",
      "Redux / Zustand",
      "OAuth2 & RBAC Security",
      "OpenAPI & System Design"
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Craft Silicon",
    role: "Android Engineer",
    period: "Dec 2025 – Present",
    location: "Nairobi, Kenya",
    type: "Full-time",
    stack: ["Kotlin", "Jetpack Compose", "Fintech APIs", "Clean Architecture"],
    description: [
      "Architecting production native Android banking and financial applications using Kotlin, Jetpack Compose, and unidirectional state flows.",
      "Optimizing complex multi-step transaction flows and secure backend API integrations for high-volume financial systems.",
      "Mentoring engineers through architecture reviews, modularization standards, and automated testing practices."
    ]
  },
  {
    company: "Terra Softworks",
    role: "Senior Android & Go Systems Engineer",
    period: "Jun 2024 – Dec 2025",
    location: "Nairobi, Kenya",
    type: "Full-time",
    stack: ["Kotlin", "Go (Golang)", "Protobuf", "Room DB", "NFC"],
    description: [
      "Led Wallet-as-a-Service (WaaS) mobile architecture with offline-first persistence using Kotlin, Room DB, and deterministic conflict queues.",
      "Engineered a high-concurrency Go sync microservice handling asynchronous data reconciliation across distributed edge devices.",
      "Architected bidirectional delta synchronization over Protobuf, cutting transaction failure rates from 40% to <0.1% across unreliable 2G/3G networks.",
      "Implemented native hardware NFC integration for contactless point-of-sale transactions and resilient background retry workers."
    ]
  },
  {
    company: "Clinix-Plus",
    role: "Software Engineer (Go, React)",
    period: "Mar 2023 – Jul 2024",
    location: "Nairobi, Kenya",
    type: "Full-time",
    stack: ["Go (Golang)", "PostgreSQL", "REST APIs", "React", "RBAC"],
    description: [
      "Developed scalable Go REST APIs powering end-to-end hospital workflows from patient registration and triage to pharmacy and billing.",
      "Architected secure medical data storage with granular Role-Based Access Control (RBAC) and automated M-Pesa payment reconciliation.",
      "Tuned PostgreSQL schemas and indexes to sustain millisecond query response times under concurrent clinical load."
    ]
  },
  {
    company: "Afiagate",
    role: "Mobile & Go Backend Engineer",
    period: "Jan 2023 – Jul 2024",
    location: "Nairobi, Kenya",
    type: "Contract",
    stack: ["Flutter", "Android", "Go (Golang)", "OAuth2"],
    description: [
      "Delivered cross-platform mobile experiences and Go backend services end-to-end for healthcare access workflows.",
      "Implemented secure OAuth2 authentication flows, token refresh pipelines, and API gateways connecting mobile clients to backend services."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "BomaPay",
    platform: "Android (Kotlin) · Go Backend · Live on Google Play",
    categories: ["kotlin", "go"],
    description:
      "Full-stack fintech & proptech platform powered by a high-concurrency Go backend and native Kotlin client. Enables tenants to pay rent flexibly in micro-installments ('in bits') with M-Pesa Daraja STK Push, idempotent ledgers, and roommate bill splitting.",
    tags: ["Go", "Kotlin", "Jetpack Compose", "M-Pesa Daraja", "PostgreSQL", "Room DB"],
    link: "https://play.google.com/store/apps/details?id=com.bomapay.app",
    playStore: "https://play.google.com/store/apps/details?id=com.bomapay.app",
    image: bomaImage,
    details: [
      "Concurrent Go Payment Engine: Orchestrates Safaricom M-Pesa Daraja STK Push triggers, asynchronous webhook callbacks, and idempotent double-entry ledgers.",
      "Native Kotlin & Compose Client: Built with Coroutines, Flow, and Room DB for responsive 60fps UI and offline-cached payment histories.",
      "Live Production Distribution: Shipped and maintained on Google Play (com.bomapay.app) with real-time roommate utility splitting and verified digital receipts."
    ],
    caseStudy: {
      title: "BomaPay: Micro-Installment Rent Platform Powered by Go & Native Kotlin",
      image: bomaImage,
      challenge:
        "In Kenya's gig and urban economy, tenants rarely receive lump-sum income aligned with month-end rent deadlines. Paying rent 'in bits' via raw Paybill numbers offered zero transaction visibility—manual bookkeeping led to lost payments, miscalculated balances, and reconciliation disputes.",
      solution:
        "Architected an end-to-end platform combining a concurrent Go backend with a native Kotlin & Jetpack Compose Android app. The Go service handles M-Pesa Daraja STK Push initiation, cryptographic callback validation, and idempotency keys so retried webhooks never double-credit balances. On mobile, Room DB caches verified ledger progress for instant offline visibility.",
      architecture: {
        caption: "End-to-end payment dispatch, webhook verification, and offline-first client sync",
        steps: [
          {
            layer: "Mobile Client",
            title: "Kotlin & Jetpack Compose",
            detail: "Room DB offline cache, Flow state streams, instant STK Push initiation & receipt rendering."
          },
          {
            layer: "API Layer",
            title: "REST / TLS Gateway",
            detail: "JWT auth, request idempotency keys, and structured validation for micro-installment intents."
          },
          {
            layer: "Backend Service",
            title: "Go Concurrency Engine",
            detail: "Goroutine workers processing Safaricom Daraja STK Push requests & asynchronous webhook callbacks."
          },
          {
            layer: "Persistence",
            title: "PostgreSQL Ledger",
            detail: "ACID transactional ledger rows guaranteeing zero duplicate credits and real-time landlord/tenant balance views."
          }
        ]
      },
      results: [
        "Enabled tenants to pay rent in daily/weekly micro-installments with zero manual reconciliation friction.",
        "Handled concurrent M-Pesa STK Push callbacks in Go with zero duplicate ledger entries via strict idempotency.",
        "Delivered real-time balance visibility to both tenants and property managers upon every verified callback.",
        "Published to Google Play (com.bomapay.app) meeting Play Console security, data safety, and target SDK standards."
      ],
      techStack: [
        "Go (Golang)",
        "Goroutines & Channels",
        "Kotlin",
        "Jetpack Compose",
        "Room DB",
        "M-Pesa Daraja STK Push",
        "PostgreSQL"
      ]
    }
  },
  {
    title: "FlutCheck",
    platform: "GitHub Marketplace Action · Flutter & Native Kotlin CI",
    categories: ["flutter", "kotlin"],
    description:
      "Built and maintained by me under Tacit Works (my independent R&D & developer-tooling lab) and published on the GitHub Marketplace. FlutCheck is a headless CI/CD integration smoke tester that validates native Android .aar artifacts inside isolated Flutter build environments to catch KGP, AndroidX, and D8 desugaring collisions before release.",
    tags: ["Flutter", "Kotlin", "GitHub Actions", "Gradle", "Android AAR", "CI/CD"],
    link: "https://github.com/marketplace/actions/flutcheck",
    github: "https://github.com/harry-kuria/FlutCheck",
    marketplace: "https://github.com/marketplace/actions/flutcheck",
    details: [
      "Shift-Left Cross-Platform QA: Catches Kotlin Gradle Plugin (KGP) rules, AndroidX mappings, and D8 desugaring mismatches inside CI long before client Flutter teams hit build failures.",
      "Automated Gradle Surgery: Spins up a sterile headless Flutter Android harness, injects local flatDir repositories, and wires native .aar binaries directly into Flutter's generated Gradle tree.",
      "Multi-Channel Matrix Testing: Supports testing native Android SDKs simultaneously against Flutter stable and beta channels via a single GitHub Composite Action step."
    ],
    caseStudy: {
      title: "FlutCheck: Automated Native Android AAR Validation Against Headless Flutter Builds",
      challenge:
        "A native Android Archive (.aar) that compiles cleanly in Android Studio can still crash or fail Gradle sync when dropped into a Flutter app—because Flutter injects its own opinionated Gradle wrappers, Kotlin Gradle Plugin (KGP) rules, and strict AndroidX version mappings. Waiting for downstream Flutter teams to report compilation regressions is slow and reactive.",
      solution:
        "Built and published FlutCheck on the GitHub Marketplace under Tacit Works as a lightweight GitHub Composite Action. On every push or pull request, FlutCheck provisions a sterile headless Flutter Android harness, maps the newly compiled .aar binary, programmatically patches Flutter's internal build.gradle with flatDir and implementation bindings, and runs a full debug APK compile check across Flutter stable/beta matrices.",
      architecture: {
        caption: "4-stage headless CI pipeline validating native Kotlin/Android AAR artifacts inside Flutter",
        steps: [
          {
            layer: "Native Build",
            title: "Compile Android .aar",
            detail: "Gradle assembles the native Kotlin/Android SDK binary (:sdk:assembleRelease) inside CI."
          },
          {
            layer: "Headless Harness",
            title: "Sterile Flutter Sandbox",
            detail: "Provisions a pristine, Android-isolated Flutter project (headless_harness) decoupled from host config."
          },
          {
            layer: "Gradle Surgery",
            title: "Automated Injection",
            detail: "Copies the .aar artifact and injects flatDir repositories plus binary dependencies into Flutter's Gradle tree."
          },
          {
            layer: "Compile Gate",
            title: "flutter build apk",
            detail: "Executes compile-time verification across stable/beta matrices to block KGP metadata or D8 collisions."
          }
        ]
      },
      results: [
        "Published publicly on the GitHub Marketplace for native Android SDK authors targeting Flutter consumers.",
        "Eliminates reactive bug reports by surfacing KGP metadata clashes, AndroidX conflicts, and D8 desugaring failures on every pull request.",
        "Supports multi-channel CI matrices (Flutter stable & beta) to detect breaking upstream Flutter toolchain changes early."
      ],
      techStack: [
        "Flutter Toolchain",
        "Kotlin & Android AAR",
        "GitHub Composite Actions",
        "Gradle Automation",
        "D8 / AndroidX",
        "CI/CD Matrix Testing"
      ]
    }
  },
  {
    title: "SpotX UI Engine",
    platform: "Open-Source Android SDK · Published on Maven Central",
    categories: ["kotlin"],
    description:
      "Declarative onboarding tours SDK for Jetpack Compose published on Maven Central (io.github.harry-kuria:spotx). Highlights any composable with animated Material 3 overlays in 4 lines of Kotlin.",
    tags: ["Kotlin", "Jetpack Compose", "Maven Central", "SDK Architecture", "Material 3"],
    link: "https://harry-kuria.github.io/SpotX/",
    github: "https://github.com/harry-kuria/SpotX",
    mavenCentral: "https://central.sonatype.com/artifact/io.github.harry-kuria/spotx",
    details: [
      "Maven Central Artifact (io.github.harry-kuria:spotx): Distributed globally via Sonatype OSSRH with GPG signing and strict POM compliance.",
      "4-Line Declarative API: Abstracts layout coordinate bounds and custom Canvas cutout math behind a clean Compose Modifier API.",
      "Zero Legacy View Dependencies: Built purely on Kotlin, Compose Canvas, and Material 3 motion specs."
    ],
    video: "https://youtube.com/shorts/A54Ixhb-FgU?feature=share",
    thumbnail: "https://i.ytimg.com/vi/A54Ixhb-FgU/hqdefault.jpg",
    caseStudy: {
      title: "SpotX: A 4-Line Declarative Onboarding SDK for Jetpack Compose",
      challenge:
        "Building interactive onboarding spotlights in Jetpack Compose forced teams to hand-roll coordinate tracking and Canvas cutouts on every screen, resulting in brittle geometry bugs across screen sizes and inconsistent overlays.",
      solution:
        "Designed SpotX as a lightweight Compose-native library using `onGloballyPositioned` bounds registries and a Fluent DSL. Packaged and automated publishing to Maven Central with GPG artifact signing and documentation via GitHub Pages.",
      architecture: {
        caption: "Declarative Compose modifier pipeline from target measurement to GPU-accelerated overlay",
        steps: [
          {
            layer: "Host UI",
            title: "Modifier.spotXTarget()",
            detail: "Any composable registers its key and live window bounds via Compose layout coordinates."
          },
          {
            layer: "State Controller",
            title: "SpotXState Machine",
            detail: "Tracks active step index, dismissal gestures, and animated transition geometry across screens."
          },
          {
            layer: "Renderer",
            title: "Compose Canvas Cutout",
            detail: "Draws hardware-accelerated scrims, custom spotlight shapes, and adaptive Material 3 tooltip placement."
          },
          {
            layer: "Distribution",
            title: "Maven Central & Gradle",
            detail: "Signed AAR artifact published under io.github.harry-kuria:spotx for single-line team adoption."
          }
        ]
      },
      results: [
        "Published and verified on Maven Central under namespace io.github.harry-kuria.",
        "Cut onboarding tour implementation time from hours of custom Canvas code to under 5 minutes.",
        "Eliminated manual coordinate math across portrait, landscape, and foldable displays.",
        "Adopted across production Android apps and open-source Compose projects."
      ],
      techStack: ["Kotlin", "Jetpack Compose", "Canvas API", "Maven Central", "Gradle", "GPG Signing"]
    }
  },
  {
    title: "Veritalk",
    platform: "Flutter (Android & iOS) · Cross-Platform Mobile",
    categories: ["flutter"],
    description:
      "Cross-platform real-time social messaging application engineered with Flutter & Dart for Android and iOS, featuring reactive state management, native platform integrations, and low-memory optimization for budget devices.",
    tags: ["Flutter", "Dart", "Android & iOS", "Platform Channels", "Firebase", "REST API"],
    link: "https://veritalk.en.uptodown.com/android",
    details: [
      "Unified Android & iOS Codebase: Built adaptive Material & Cupertino UI components in Flutter targeting 60fps scrolling on both platforms.",
      "Native Platform Bridge: Integrated Android/iOS native capabilities (push notifications, media handling, background lifecycle) cleanly via Platform Channels.",
      "Low-End Device Tuning: Engineered aggressive image caching, list virtualization, and lean widget rebuilds supporting thousands of concurrent users."
    ],
    caseStudy: {
      title: "Veritalk: High-Concurrency Cross-Platform Social App Built with Flutter",
      challenge:
        "Shipping a real-time social feed and messaging experience to both Android and iOS users—many on budget 2GB-RAM handsets and spotty mobile data—required native-feeling responsiveness without maintaining two separate client codebases.",
      solution:
        "Built Veritalk with Flutter and Dart using a single shared domain and presentation architecture paired with native Android/iOS Platform Channels for notifications and media pipelines. Tuned widget tree granularity, pagination windows, and offline cache hydration so chat threads open instantaneously.",
      architecture: {
        caption: "Single Flutter codebase targeting Android & iOS with native platform bridges",
        steps: [
          {
            layer: "UI Layer",
            title: "Flutter (Android & iOS)",
            detail: "Adaptive Material & Cupertino widgets with virtualized feed rendering at consistent 60fps."
          },
          {
            layer: "State & Cache",
            title: "Reactive Streams & Local Cache",
            detail: "Decoupled state management with local persistence for instant cold-start thread hydration."
          },
          {
            layer: "Native Bridge",
            title: "Platform Channels (Kotlin / Swift)",
            detail: "Direct bridge to OS push notifications (FCM/APNs), background sync, and native media compression."
          },
          {
            layer: "Real-Time Sync",
            title: "Firebase & REST Services",
            detail: "Event-driven presence, real-time message delivery, and paginated media APIs."
          }
        ]
      },
      results: [
        "Shipped a unified Flutter codebase supporting Android and iOS parity while halving mobile feature delivery effort.",
        "Sustained smooth 60fps feed and chat scrolling across entry-level Android devices and iOS handsets.",
        "Supported thousands of concurrent active users with real-time messaging and resilient offline message queuing."
      ],
      techStack: ["Flutter", "Dart", "Android SDK", "iOS / Cupertino", "Platform Channels", "Firebase", "REST APIs"]
    }
  },
  {
    title: "MediSlot",
    platform: "Go Concurrency Backend · Kotlin Compose Client",
    categories: ["go", "kotlin"],
    description:
      "Greenfield healthcare scheduling and facility reservation engine eliminating double-booking race conditions via optimistic locking in Go, paired with a reactive Jetpack Compose calendar client.",
    tags: ["Go", "Kotlin", "Jetpack Compose", "Concurrency", "Optimistic Locking", "REST API"],
    details: [
      "Zero-Contention Go Scheduler: Transaction-level optimistic locking prevents double-booked rooms and practitioner slots under concurrent demand.",
      "Sub-50ms Query Latency: Lean Go HTTP handlers and indexed slot windows handle burst clinic booking windows cleanly.",
      "Reactive Compose Calendar: Custom multi-entity calendar matrix with instant slot availability updates and cached offline schedules."
    ],
    video: "https://youtube.com/shorts/9sSQPnJcLeE?feature=share",
    caseStudy: {
      title: "MediSlot: Zero-Contention Healthcare Scheduling with Go & Kotlin",
      challenge:
        "Clinic scheduling platforms frequently suffer from race conditions when multiple patients and receptionists attempt to reserve the same doctor or consultation room simultaneously, causing double bookings and clinic bottlenecks.",
      solution:
        "Engineered a greenfield Go backend utilizing database-backed optimistic locking and atomic slot reservation transactions, paired with a native Kotlin & Jetpack Compose client featuring real-time availability sync and offline schedule caching.",
      architecture: {
        caption: "Atomic slot reservation pipeline preventing double-booking under high concurrency",
        steps: [
          {
            layer: "Mobile Client",
            title: "Jetpack Compose Calendar",
            detail: "Multi-entity schedule matrix displaying real-time doctor, patient, and consultation room availability."
          },
          {
            layer: "API Service",
            title: "Go REST Microservice",
            detail: "Context-aware concurrent handlers enforcing slot window validation and retry-safe reservation endpoints."
          },
          {
            layer: "Concurrency Guard",
            title: "Optimistic Locking",
            detail: "Versioned slot rows reject conflicting simultaneous writes cleanly with zero double-bookings."
          },
          {
            layer: "Notifications",
            title: "Async Event Dispatch",
            detail: "Goroutine worker pool broadcasts instant confirmation updates to practitioners and patients."
          }
        ]
      },
      results: [
        "Eliminated double-booking race conditions across shared consultation rooms and practitioner rosters.",
        "Maintained sub-50ms API response times during concurrent booking bursts.",
        "Delivered a 60fps Jetpack Compose scheduling interface with offline-cached daily rosters."
      ],
      techStack: ["Go (Golang)", "Goroutines", "Optimistic Locking", "Kotlin", "Jetpack Compose", "REST APIs", "Material 3"]
    }
  },
  {
    title: "Clinix Plus",
    platform: "Go Backend · PostgreSQL · React Clinical Portal",
    categories: ["go", "web"],
    description:
      "End-to-end Hospital Management System (HMS) built with high-throughput Go REST APIs, strict Role-Based Access Control (RBAC), and automated M-Pesa billing reconciliation.",
    tags: ["Go", "PostgreSQL", "RBAC", "REST API", "React", "M-Pesa"],
    link: "https://clinix-plus.com",
    liveSite: "https://clinix-plus.com",
    details: [
      "Go Clinical API Core: Digitized the entire hospital flow—Registration, Triage, Consultation, Pharmacy, and Billing—in a single unified platform.",
      "Granular RBAC Security: Enforced role-scoped middleware in Go so administrative staff cannot access protected clinical notes.",
      "Automated Financial Reconciliation: M-Pesa billing integration eliminated manual cash-tracking gaps and revenue leakage."
    ],
    caseStudy: {
      title: "Clinix Plus: Digitizing Clinical Operations with Go & Strict RBAC",
      challenge:
        "Medical practices relied on fragmented paper records and spreadsheets, creating dangerous delays retrieving patient history, weak privacy boundaries, and billing leakage.",
      solution:
        "Built Clinix Plus with a modular Go backend and PostgreSQL data store enforcing strict Role-Based Access Control middleware at every endpoint, paired with automated M-Pesa payment tracking and a responsive React clinical UI.",
      architecture: {
        caption: "Role-scoped Go API layer coordinating clinical departments and billing reconciliation",
        steps: [
          {
            layer: "Clinical UI",
            title: "React & TypeScript Portal",
            detail: "Role-tailored workspaces for reception, triage nurses, doctors, pharmacists, and billing teams."
          },
          {
            layer: "Auth & Policy",
            title: "Go RBAC Middleware",
            detail: "Strict per-route permission enforcement isolating clinical notes from front-desk access."
          },
          {
            layer: "Core Services",
            title: "Go Modular APIs",
            detail: "Low-latency REST endpoints managing patient encounters, prescriptions, and M-Pesa webhooks."
          },
          {
            layer: "Data Store",
            title: "PostgreSQL",
            detail: "Indexed relational medical records and immutable billing audit logs."
          }
        ]
      },
      results: [
        "Digitized the full clinical pipeline: Registration → Triage → Consultation → Pharmacy → Billing.",
        "Eliminated unauthorized clinical record exposure through strict RBAC middleware.",
        "Stopped manual billing revenue leakage via automated M-Pesa settlement reconciliation."
      ],
      techStack: ["Go (Golang)", "PostgreSQL", "RBAC Middleware", "REST APIs", "React", "M-Pesa Integration"]
    }
  },
  {
    title: "St. Joseph the Worker Mutonya",
    platform: "Live Community Web Platform · React & TypeScript",
    categories: ["web"],
    description:
      "Production community web platform for St. Joseph the Worker Catholic Church (Mutonya, Ruiru) serving 26 local Jumuiyas with Mass schedules, bilingual prayer resources, and a live KES 10.4M church sanctuary fundraising hub.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Schema.org SEO", "Responsive UX"],
    link: "https://stjosephtheworkermutonya.com/",
    liveSite: "https://stjosephtheworkermutonya.com/",
    image: "/assets/aistudio/image_63e9a736.png",
    details: [
      "Live Fundraising Experience: Built a countdown & live progress header tracking a KES 10.4M sanctuary build campaign with one-click M-Pesa Paybill copying.",
      "Community Information Architecture: Organizes 26 Small Christian Communities (Jumuiyas), parish groups (CWA, CMA, Couples for Christ), Mass schedules, notices, and downloadable bilingual prayers.",
      "Performance & Local SEO: Fast React + Vite bundle featuring Schema.org CatholicChurch JSON-LD structured data, geo-coordinates, and mobile-first accessibility."
    ],
    caseStudy: {
      title: "St. Joseph the Worker Mutonya: Digital Hub & Fundraising Platform",
      image: "/assets/aistudio/image_63e9a736.png",
      challenge:
        "A rapidly growing parish spanning 26 Small Christian Communities relied on Sunday bulletin announcements and scattered WhatsApp messages to share Mass schedules, prayers, and updates for a KES 10.4M church construction drive—making it hard for parishioners and diaspora supporters to track progress or contribute easily.",
      solution:
        "Designed and shipped a fast, mobile-first React & TypeScript web platform under a custom domain. Placed an unobtrusive live countdown and fundraising progress bar at the top with one-click M-Pesa Paybill copying, paired with dedicated sections for Schedules, Bilingual Prayers, Notices, Parish Life, and Giving—backed by Schema.org JSON-LD local discovery metadata.",
      architecture: {
        caption: "Mobile-first React SPA optimized for fast loading, local search discovery, and effortless giving",
        steps: [
          {
            layer: "Visual Experience",
            title: "Responsive Editorial UI",
            detail: "High-contrast navy & gold design system tailored for clarity across mobile handsets and desktop."
          },
          {
            layer: "Fundraising UX",
            title: "Campaign & Paybill Flow",
            detail: "Live countdown banner, KES 10.4M progress indicator, and one-tap M-Pesa Paybill copy for frictionless giving."
          },
          {
            layer: "Community Hub",
            title: "26 Jumuiyas & Prayers",
            detail: "Structured navigation for Mass schedules, parish notices, ministry groups, and bilingual prayer resources."
          },
          {
            layer: "Discovery & Delivery",
            title: "Vite Build & JSON-LD SEO",
            detail: "Lightweight Vite production bundle with Schema.org CatholicChurch metadata and geo-indexed Mass hours."
          }
        ]
      },
      results: [
        "Launched a live, custom-domain digital presence serving 26 community groups and parish ministries.",
        "Streamlined fundraising visibility and M-Pesa Paybill contributions ahead of the KES 10.4M sanctuary drive.",
        "Engineered sub-second mobile page loads with Schema.org local search indexing for Ruiru & Nairobi."
      ],
      techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Schema.org JSON-LD", "OpenGraph", "Mobile-First UX"]
    }
  }
];

export const IMAGES = {
  hero: heroImage,
  about: aboutImage,
  profile: profileImage
};
