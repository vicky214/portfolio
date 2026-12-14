export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  role: string;
  category: "Distributed Systems" | "FinTech" | "Full Stack" | "AI & Cloud";
  techStack: string[];
  metrics: string[];
  highlights: string[];
  folderName?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  type: string;
  summary: string;
  bullets: string[];
  technologies: string[];
}

export interface SkillCategory {
  title: string;
  icon: string;
  description: string;
  skills: {
    name: string;
    level: string;
    tags?: string[];
  }[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Vicky Kumar",
    nickname: "Vicky",
    title: "Senior Software Engineer & Team Lead",
    experienceYears: "6+ Years",
    availability: "Immediate Joiner",
    badge: "Immediate Joiner • Senior Software Engineer & Team Lead",
    location: "Gurgaon, Haryana, India",
    phone: "+91-8826055628",
    email: "vicky214kumar@gmail.com",
    website: "https://vickykumar-mu.vercel.app",
    github: "https://github.com/vicky214",
    linkedin: "https://www.linkedin.com/in/vicky-kumar-01932115a",
    resumeUrl: "/contact",
    heroHeading: "Senior Software Engineer & Team Lead",
    heroSubheading:
      "Senior Software Engineer and Team Lead with 6+ years of experience architecting, scaling, and operating high-throughput, low-latency distributed systems and event-driven microservices across FinTech, Real-Time Gaming, and E-Commerce platforms. Proven track record scaling real-time platforms from 2,000 to 20,000+ concurrent users with zero downtime, leading engineering pods of 6 developers, and cutting database load by 90%.",
    stats: [
      { label: "Years Experience", value: "6+", detail: "FinTech, Gaming & E-Commerce" },
      { label: "Concurrent Users", value: "20K+", detail: "Scaled 2k to 20k+ CCU, 0 downtime" },
      { label: "DB Read Load Cut", value: "90%", detail: "Multi-tier Redis & query tuning" },
      { label: "Production Uptime", value: "99.9%", detail: "10+ FinTech microservices & 6-dev pod" },
    ],
  },
  about: {
    headline: "Architecting High-Throughput Distributed Systems & Leading Engineering Pods",
    bio: [
      "I am a Senior Software Engineer and Team Lead with 6+ years of experience architecting, scaling, and operating high-throughput, low-latency distributed systems and event-driven microservices across FinTech, Real-Time Gaming, and E-Commerce platforms.",
      "At RUPYY (CarDekho Group), I led an engineering pod of 6 developers owning 10+ production FinTech microservices on AWS ECS/ECR with 99.9% uptime across Loan Origination (LOS), Loan Management (LMS), Balance Transfer Top-Up, Digital KYC, Credit Bureau Underwriting, Financial Ledger, Dealership Partner Portal (1,000+ dealers), and Co-Lending Hub—reducing servicing API latency by 35% and cutting database read load by 90%.",
      "Previously at Passion Gaming, I scaled real-time multiplayer gaming platforms from 2,000 to 20,000+ concurrent active players with sub-second latency and zero downtime, decomposed monoliths into NestJS microservices over RabbitMQ and Apache Kafka, and built sub-10ms Redis state synchronization. Deep expertise across Node.js, NestJS, TypeScript, React.js, Next.js, Kafka, RabbitMQ, AWS, and AI/RAG multi-agent workflows.",
    ],
    principles: [
      {
        title: "High Concurrency & Sub-10ms Sync",
        desc: "Scaling WebSocket clusters (Socket.IO), Redis hashes, Redlock distributed locks, and BullMQ/Kafka pipelines.",
      },
      {
        title: "Distributed Transaction Resilience",
        desc: "Enforcing idempotent boundaries, circuit breakers, exponential backoff, and zero-loss event-driven workflows.",
      },
      {
        title: "Pod Leadership & Delivery Governance",
        desc: "Leading 6-developer pods, PRD-to-system-design execution, Jest/Supertest CI/CD quality gates, and RCAs.",
      },
      {
        title: "Database & Multi-Tier Caching",
        desc: "MySQL/PostgreSQL connection pooling, indexing, partitioning, stored procedures, and multi-tier Redis caching.",
      },
    ],
  },
  education: [
    {
      degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
      institution: "Rawal Institute of Engineering and Technology",
      location: "Faridabad",
      graduationYear: "Graduated 2020",
    },
  ] as Education[],
  experiences: [
    {
      id: "rupyy",
      company: "RUPYY (CarDekho Group)",
      location: "Gurgaon, India",
      role: "Senior Software Engineer & Pod Lead",
      period: "Jan 2025 – Dec 2026",
      type: "Full-time",
      summary:
        "Led a 6-developer FinTech engineering pod owning 10+ mission-critical lending microservices on AWS ECS/ECR with 99.9% uptime.",
      bullets: [
        "Engineering Leadership & Architecture: Led an engineering pod of 6 developers owning 10+ production FinTech microservices deployed on AWS ECS/ECR with 99.9% uptime across Loan Origination (LOS), Loan Management (LMS), Balance Transfer (BT) Top-Up, Digital KYC, Credit Bureau Underwriting, Financial Ledger, Dealership Partner Portal (1,000+ dealers), and Co-Lending Hub.",
        "Database & API Performance Optimization: Re-engineered MySQL connection pooling, indexing strategies, and execution paths alongside multi-tier Redis caching, reducing core servicing API latency by 35% and cutting database read load by 90%.",
        "Distributed Transaction Resilience: Enforced idempotent transaction boundaries, exponential retry policies, and circuit breakers across inter-service and NBFC partner APIs to eliminate duplicate loan disbursements and isolate external downtimes.",
        "Debt Collection & Notice Automation Engine: Architected an event-driven communication pipeline handling 10,000+ daily borrowers using streaming CSV ingestion, AWS SQS queue chunking, and rate-controlled workers dispatching multi-channel notices (WhatsApp, SMS, Email).",
        "Real-Time Delivery Telemetry: Integrated Socket.IO and Redis Pub/Sub to stream live webhook delivery and read-receipt states to collection dashboards, achieving 95% delivery visibility without polling overhead.",
        "Delivery Governance & Code Quality: Owned PRD-to-system-design execution, sprint planning, code reviews, and automated Jest/Supertest CI/CD quality gates—cutting production regressions by 40% and streamlining incident root-cause analyses (RCAs).",
      ],
      technologies: [
        "Node.js",
        "NestJS",
        "TypeScript",
        "React.js",
        "Microservices",
        "MySQL",
        "Redis",
        "AWS (ECS, ECR, ALB, SQS, SNS, Lambda, RDS, S3)",
        "Socket.IO",
        "Docker",
        "Jenkins",
        "CI/CD",
        "Jest",
      ],
    },
    {
      id: "passion-gaming",
      company: "PASSION GAMING PVT LTD",
      location: "Gurgaon, India",
      role: "Software Engineer — Real-Time Gaming Platform (Rummy Passion)",
      period: "Mar 2023 – Jan 2025",
      type: "Full-time",
      summary:
        "Scaled pan-India real-time cash and tournament gaming systems from 2,000 to 20,000+ CCU with sub-second latency and zero downtime.",
      bullets: [
        "High-Concurrency Platform Scaling: Architected distributed WebSocket and backend services scaling concurrent active players from 2,000 to 20,000+ CCU across pan-India cash and tournament tables with sub-second latency and zero downtime.",
        "Monolith-to-Microservices & Event Streaming: Decomposed legacy monolithic services into 5 modular NestJS and TypeScript microservices using RabbitMQ for decoupled inter-service workflows and Apache Kafka for high-throughput gameplay telemetry and audit event streaming.",
        "Distributed State & Race-Condition Prevention: Engineered sub-10ms game state synchronization using Redis in-memory hashes, Redlock distributed locking to prevent concurrent card-turn race conditions, and Bull Queue for asynchronous prize settlements.",
        "Admin Telemetry & Replay Engine: Built a live table spectator and move-by-move telemetry replay service enabling support and engineering teams to diagnose client disconnects, sync anomalies, and gameplay disputes rapidly.",
        "MySQL Concurrency Tuning: Optimized high-frequency wallet and gameplay tables using stored procedures and indexed partitioning, eliminating lock contention during peak tournament traffic.",
      ],
      technologies: [
        "Node.js",
        "NestJS",
        "TypeScript",
        "Apache Kafka",
        "RabbitMQ",
        "Socket.IO",
        "Redis (Hashes, Redlock)",
        "Bull Queue",
        "MySQL",
        "Docker",
        "Kubernetes",
        "AWS",
      ],
    },
    {
      id: "sparx-it",
      company: "SPARX IT SOLUTIONS PVT LTD",
      location: "Noida, India",
      role: "Software Engineer — Full-Stack & Cloud Applications",
      period: "Dec 2020 – Mar 2023",
      type: "Full-time",
      summary:
        "Architected and delivered full-stack e-commerce, live video streaming, real-time negotiation, and enterprise recruitment platforms.",
      bullets: [
        "Bazaar Multi-Vendor Marketplace: Architected a modular retail marketplace supporting 500+ merchants and 10,000+ SKUs using GraphQL APIs and REST services across Catalog Search, Order Processing, Escrow Ledger, and Dispute Resolution; paired RBAC with Redis and AWS ElastiCache to cut database read load by 40%.",
        "Real-Time Price Negotiation Micro-App: Engineered a WebSocket-based live counter-offer engine that temporarily locks negotiated prices and reserved inventory in Redis prior to automated checkout execution.",
        "iTrend Live Video Streaming Platform: Built low-latency live broadcasting and synchronized chat/tipping rooms using Agora.io RTC and Socket.IO, implementing idempotent Stripe webhook processing and AWS S3 presigned URLs for zero-loss transactions and secure media uploads.",
        "JobBook Enterprise Recruitment Portal: Developed end-to-end recruitment workflows (Resume Builder, ATS, Automated Job-Alert Matching) backed by PostgreSQL relational schemas, indexed MongoDB aggregation pipelines, Redis caching, and AWS SES notifications.",
      ],
      technologies: [
        "Node.js",
        "Express.js",
        "React.js",
        "GraphQL",
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "Redis",
        "AWS ElastiCache",
        "Socket.IO",
        "Agora.io RTC",
        "Stripe",
        "AWS (EC2, S3, SES)",
      ],
    },
  ] as Experience[],
  projects: [
    {
      id: "multi-agent-ai-platform",
      title: "Multi-Agent AI Automation Platform",
      tagline: "Autonomous collaborative AI agent framework with specialized Research, Coding, Data Analysis, Email, and Planning agents.",
      description:
        "Engineered a collaborative AI agent orchestration platform featuring specialized Research, Coding, Data Analysis, Email, and Planning agents capable of structured inter-agent communication, dynamic task delegation, shared context persistence in Redis and Vector DB, and multi-step workflow execution.",
      role: "Creator & AI Systems Architect",
      category: "AI & Cloud",
      techStack: ["Node.js", "TypeScript", "LLM APIs", "Vector DB", "Redis", "Multi-Agent Orchestration"],
      metrics: ["5 Specialized Agents", "Dynamic Delegation", "Multi-Step Workflows"],
      highlights: [
        "Structured inter-agent messaging protocol coordinating Research, Coding, Data Analysis, Email, and Planning agents",
        "Dynamic task decomposition and delegation router for autonomous multi-step execution",
        "Redis state coordination paired with Vector DB semantic memory for contextual agent handoffs",
      ],
      githubUrl: "https://github.com/vicky214?tab=repositories",
      featured: true,
    },
    {
      id: "ai-meeting-intelligence",
      title: "AI Meeting Intelligence Platform",
      tagline: "Automated audio/video transcription, executive summaries, action item extraction, and RAG semantic search.",
      description:
        "Built an end-to-end meeting intelligence pipeline that processes uploaded audio and video recordings to generate full transcripts, executive summaries, extracted action items, and key decisions—backed by Vector DB embeddings for semantic Retrieval-Augmented Generation (RAG) search across historical meetings.",
      role: "Creator & Full-Stack AI Engineer",
      category: "AI & Cloud",
      techStack: ["Node.js", "TypeScript", "RAG", "Vector DB", "Generative AI APIs", "Embeddings"],
      metrics: ["End-to-End Pipeline", "Semantic RAG Search", "Action Item Extraction"],
      highlights: [
        "Automated media ingestion pipeline transforming audio/video recordings into structured transcripts and executive summaries",
        "LLM-powered extraction of actionable tasks, owners, and key architectural or business decisions",
        "Vector DB embedding store enabling fast semantic RAG querying across historical meeting archives",
      ],
      githubUrl: "https://github.com/vicky214?tab=repositories",
      featured: true,
    },
    {
      id: "gaming-scale-engine",
      title: "Real-Time Multiplayer Concurrency Engine",
      tagline: "Scaled real-time gaming backend from 2k to 20k+ CCU with sub-10ms Redis state sync, Redlock, Kafka & RabbitMQ.",
      description:
        "High-performance distributed WebSocket cluster engineered for pan-India real-time gaming tables. Decomposed monolithic logic into 5 modular NestJS microservices using RabbitMQ and Apache Kafka, achieved sub-10ms game state sync via Redis in-memory hashes and Redlock distributed mutexes, offloaded settlements to Bull Queue, and built a live telemetry replay engine.",
      role: "Lead Backend Architect",
      category: "Distributed Systems",
      folderName: "realtime-gaming-engine",
      techStack: ["Node.js", "NestJS", "TypeScript", "Socket.IO", "Apache Kafka", "RabbitMQ", "Redis & Redlock", "Bull Queue"],
      metrics: ["20k+ CCU (10x Scale)", "<10ms State Sync", "Zero Downtime"],
      highlights: [
        "Decomposed monolith into 5 NestJS microservices with RabbitMQ workflows and Kafka telemetry streaming",
        "Sub-10ms state synchronization via Redis hashes and Redlock preventing concurrent card-turn race conditions",
        "Live table spectator and move-by-move telemetry replay service for rapid disconnect and dispute diagnosis",
      ],
      liveUrl: "#case-study",
      githubUrl: "https://github.com/vicky214/realtime_gaming_engine",
      featured: true,
    },
    {
      id: "fintech-microservices",
      title: "Idempotent FinTech Payment & Loan Disbursement Pipeline",
      tagline: "Enterprise lending architecture with idempotent boundaries, circuit breakers, Transactional Outbox, and Saga rollbacks.",
      description:
        "Mission-critical financial pipeline built for digital lending and automated NBFC/bank disbursement. Solves duplicate disbursement vulnerabilities through idempotent transaction boundaries, exponential retry policies, and circuit breakers, alongside Transactional Outbox event reliability and double-entry ledger reconciliation.",
      role: "Senior Engineer & Pod Lead",
      category: "FinTech",
      folderName: "fintech-disbursement-pipeline",
      techStack: ["TypeScript", "Node.js", "NestJS", "Saga Pattern", "Transactional Outbox", "Double-Entry Ledger", "MySQL & Redis"],
      metrics: ["99.9% Uptime", "0 Duplicate Debits", "90% DB Load Cut"],
      highlights: [
        "Idempotent transaction boundaries and SHA-256 payload fingerprinting preventing duplicate loan disbursements",
        "Saga Orchestrator and circuit breakers isolating external NBFC partner downtimes with automated rollbacks",
        "Multi-tier Redis caching and MySQL connection pooling cutting servicing API latency by 35% and DB load by 90%",
      ],
      githubUrl: "https://github.com/vicky214/loan_disbursment",
      featured: true,
    },
    {
      id: "distributed-rate-limiter",
      title: "Distributed Sliding-Window Rate Limiter & Circuit Breaker Gateway",
      tagline: "High-throughput API Gateway resilience engine with atomic Redis Lua sliding windows and 3-state Circuit Breaker.",
      description:
        "Production-grade resilience layer engineered to protect downstream microservices from thundering herds, noisy neighbors, and cascade outages. Features an atomic Redis Lua sliding-window counter, multi-tier API key quotas, and a self-healing 3-state Circuit Breaker (CLOSED -> OPEN -> HALF-OPEN) with fast-fail fallback responses.",
      role: "Infrastructure Architect",
      category: "Distributed Systems",
      folderName: "distributed-rate-limiter",
      techStack: ["TypeScript", "Redis Lua Scripting", "Sliding Window", "Circuit Breaker", "API Gateway", "RFC RateLimit Headers"],
      metrics: ["100% Burst Immune", "<1ms Lua Overhead", "3-State Breaker"],
      highlights: [
        "Atomic Redis Lua script executing sliding-log calculations in sub-millisecond time without distributed locks",
        "Multi-tiered quota management enforcing separate limits for Anonymous IPs, Free, Pro, and Enterprise tiers",
        "3-state Circuit Breaker preventing downstream thread pool exhaustion and cascading system crashes",
      ],
      githubUrl: "https://github.com/vicky214/distributed_rate_limiter",
      featured: true,
    },
    {
      id: "distributed-task-broker",
      title: "Resilient Distributed Task Broker & Worker Engine",
      tagline: "Fault-tolerant background job orchestrator with priority scheduling, Full Jitter backoff, and OOM crash recovery.",
      description:
        "Distributed asynchronous worker engine designed to execute high-volume background jobs without task loss during container preemption. Solves priority inversion through multi-tier priority scheduling, prevents downstream retry spikes using exponential backoff with Full Jitter, quarantines poison pills in a Dead Letter Queue (DLQ), and recovers stalled worker jobs.",
      role: "Creator & Maintainer",
      category: "Distributed Systems",
      folderName: "distributed-task-broker",
      techStack: ["TypeScript", "Priority Queues", "Exponential Backoff", "Full Jitter", "DLQ", "Crash Recovery Watchdog"],
      metrics: ["Zero Task Loss", "O(1) Priority Dispatch", "Full Jitter Retries"],
      highlights: [
        "Multi-level priority scheduler preventing low-priority batch starvation of critical transactions",
        "Full Jitter exponential backoff algorithm spreading retries to eliminate downstream thundering herds",
        "Heartbeat-driven Stalled Job Watchdog and Dead Letter Queue (DLQ) for automatic worker crash recovery",
      ],
      githubUrl: "https://github.com/vicky214/distributed_task_broker",
      featured: true,
    },
    {
      id: "bookmyshow-concurrency-engine",
      title: "BookMyShow High-Concurrency Ticketing & B2B API Platform",
      tagline: "Enterprise ticketing engine with atomic 10-minute hold leases, MySQL 8 compound indexing, and HMAC B2B Gateway.",
      description:
        "Horizontally scalable movie ticketing platform built to eliminate double-booking race conditions during flash ticket sales. Engineered around a two-phase seat reservation state machine (Redis Distributed Mutex + MySQL InnoDB SELECT FOR UPDATE), an atomic lock sweeper for 10-minute holds, Company Admin backoffice, and secure B2B HMAC SHA-256 API Gateway.",
      role: "Principal Systems Architect",
      category: "Full Stack",
      folderName: "bookmyshow",
      techStack: ["Node.js", "Express", "TypeScript", "MySQL 8.0", "Redis Distributed Mutex", "React", "Tailwind CSS", "HMAC SHA-256"],
      metrics: ["0 Double Bookings", "10-Min Hold Leases", "<10ms Queries"],
      highlights: [
        "Two-phase seat locking (Redis distributed mutex + MySQL InnoDB row-level locking) under concurrent racers",
        "Stateless background sweeper worker executing atomic SQL range updates to auto-restore expired holds",
        "Secure B2B Partner API Gateway with HMAC SHA-256 signature verification and distributed Token Bucket rate limiting",
      ],
      githubUrl: "https://github.com/vicky214/bookmyshow",
      featured: true,
    },
    {
      id: "amazon-scale-ecommerce",
      title: "Amazon-Scale Microservices E-Commerce Platform (Zero-REST)",
      tagline: "12 Decoupled Microservices connected via Sockets & Kafka/AMQP queues with Saga Orchestrator and Transactional Outbox.",
      description:
        "Amazon-scale distributed e-commerce platform architected without internal synchronous REST dependencies. Inter-service communication operates over partitioned message queues (Kafka/AMQP) and bidirectional socket streams, featuring a Distributed Saga Orchestrator, Transactional Outbox with CDC, 3-state Circuit Breaker, and live GPS delivery tracking.",
      role: "Principal Systems Architect",
      category: "Distributed Systems",
      folderName: "ecommerce-platform",
      techStack: [
        "12 Microservices",
        "Pure Sockets (Zero REST)",
        "Apache Kafka",
        "Distributed Saga",
        "Transactional Outbox (CDC)",
        "Circuit Breaker",
        "Redis",
        "React & WebSockets",
      ],
      metrics: ["12 Microservices", "0 Internal REST", "100% Event Delivery"],
      highlights: [
        "Strict Zero-REST inter-service constraint: commands over socket streams and events over partitioned topic queues",
        "Distributed Saga Orchestrator with automated reverse compensation rollbacks upon downstream failures",
        "Transactional Outbox pattern with CDC poller daemon ensuring zero event loss during broker downtime",
      ],
      githubUrl: "https://github.com/vicky214/distributed_ecommerce",
      featured: true,
    },
  ] as Project[],
  skillsCategories: [
    {
      title: "Languages & Backend Architecture",
      icon: "Server",
      description: "Architecting modular, event-driven microservices and low-latency distributed APIs.",
      skills: [
        { name: "TypeScript", level: "Expert", tags: ["Strict Typing", "ES6+"] },
        { name: "JavaScript (ES6+)", level: "Expert", tags: ["Async I/O", "Event Loop"] },
        { name: "Node.js", level: "Expert", tags: ["High Concurrency", "Streams"] },
        { name: "NestJS", level: "Expert", tags: ["Microservices", "DI", "Modules"] },
        { name: "Express.js", level: "Expert", tags: ["RESTful APIs", "Middleware"] },
        { name: "System Design & Event-Driven Architecture", level: "Expert", tags: ["HLD/LLD", "Microservices"] },
        { name: "GraphQL & RESTful APIs", level: "Advanced", tags: ["Schema Design", "B2B Gateways"] },
        { name: "WebSockets (Socket.IO)", level: "Expert", tags: ["Sub-10ms Sync", "Telemetry"] },
      ],
    },
    {
      title: "Distributed Messaging & Queues",
      icon: "Workflow",
      description: "Decoupling high-throughput workloads with streaming event buses and resilient job queues.",
      skills: [
        { name: "Apache Kafka", level: "Expert", tags: ["Event Streaming", "Telemetry", "Audit"] },
        { name: "RabbitMQ", level: "Expert", tags: ["AMQP", "Service Workflows"] },
        { name: "AWS SQS & SNS", level: "Expert", tags: ["Queue Chunking", "Fan-out"] },
        { name: "Redis Pub/Sub", level: "Expert", tags: ["Live Webhooks", "Socket Mesh"] },
        { name: "BullMQ / Bull Queue", level: "Expert", tags: ["Async Settlements", "Workers"] },
      ],
    },
    {
      title: "Databases & Caching",
      icon: "Database",
      description: "Eliminating lock contention and cutting database read loads by up to 90%.",
      skills: [
        { name: "MySQL & Amazon RDS", level: "Expert", tags: ["Pooling", "Stored Procedures", "Partitioning"] },
        { name: "PostgreSQL", level: "Advanced", tags: ["Relational Schemas", "ACID", "Indexing"] },
        { name: "Redis & AWS ElastiCache", level: "Expert", tags: ["In-Memory Hashes", "Redlock", "Multi-Tier Cache"] },
        { name: "MongoDB", level: "Advanced", tags: ["Aggregation Pipelines", "Indexing"] },
        { name: "Amazon DynamoDB", level: "Advanced", tags: ["NoSQL", "Low Latency"] },
        { name: "Vector DB", level: "Advanced", tags: ["Embeddings", "RAG Search"] },
        { name: "Query Tuning & Partitioning", level: "Expert", tags: ["Execution Plans", "Composite Indexes"] },
      ],
    },
    {
      title: "Cloud, DevOps & Testing",
      icon: "Cloud",
      description: "Operating 99.9% uptime AWS infrastructure with automated CI/CD quality gates.",
      skills: [
        { name: "AWS Compute & Networking", level: "Expert", tags: ["ECS", "ECR", "EC2", "ALB", "Auto Scaling", "Lambda"] },
        { name: "AWS Storage & Edge", level: "Expert", tags: ["S3", "API Gateway", "CloudFront", "SES"] },
        { name: "AWS Observability & Secrets", level: "Advanced", tags: ["CloudWatch", "IAM", "Secrets Manager"] },
        { name: "Docker & Kubernetes", level: "Advanced", tags: ["Containers", "Orchestration"] },
        { name: "Jenkins & CI/CD Pipelines", level: "Advanced", tags: ["Quality Gates", "Zero-Downtime"] },
        { name: "Jest & Supertest", level: "Expert", tags: ["Unit Testing", "Integration Testing"] },
        { name: "Linux & Git", level: "Expert", tags: ["Shell", "Production Diagnostics"] },
      ],
    },
    {
      title: "Security & Compliance",
      icon: "Shield",
      description: "Hardening FinTech and enterprise APIs with strict auth, rate limiting, and transport security.",
      skills: [
        { name: "OAuth 2.0 & OpenID Connect (OIDC)", level: "Expert", tags: ["Federated Auth", "SSO"] },
        { name: "JWT, Cookies & Sessions", level: "Expert", tags: ["Stateless Auth", "Token Rotation"] },
        { name: "Role-Based Access Control (RBAC)", level: "Expert", tags: ["Multi-Tenant", "Permissions"] },
        { name: "Rate Limiting & Throttling", level: "Expert", tags: ["Sliding Window", "Abuse Prevention"] },
        { name: "SQL Injection Prevention & TLS/SSL", level: "Expert", tags: ["Parameterized Queries", "HTTPS"] },
      ],
    },
    {
      title: "Frontend & AI Integration",
      icon: "Sparkles",
      description: "Building modern React/Next.js interfaces and production RAG / Multi-Agent AI workflows.",
      skills: [
        { name: "React.js & Next.js", level: "Expert", tags: ["App Router", "SSR", "Dashboards"] },
        { name: "Redux & Tailwind CSS", level: "Expert", tags: ["State Management", "Responsive UI"] },
        { name: "Retrieval-Augmented Generation (RAG)", level: "Advanced", tags: ["Vector Search", "Knowledge Base"] },
        { name: "Generative AI APIs & LLM Workflows", level: "Advanced", tags: ["Summarization", "Extraction"] },
        { name: "Multi-Agent Systems", level: "Advanced", tags: ["Inter-Agent Delegation", "Orchestration"] },
      ],
    },
  ] as SkillCategory[],
  caseStudy: {
    title: "Case Study: Scaling Real-Time Multiplayer Gaming from 2k to 20k+ Concurrent Users",
    subtitle: "How monolith-to-microservices decomposition, RabbitMQ/Kafka event streaming, and Redis sub-10ms state sync scaled Rummy Passion 10x with zero downtime.",
    challenge:
      "The legacy real-time gaming platform operated on tightly coupled monolithic services, causing database lock contention on high-frequency wallet and gameplay tables, race conditions on concurrent card turns, and bottlenecks above ~2,000 concurrent active players.",
    solution: [
      {
        step: "Monolith-to-Microservices & Event Streaming",
        detail: "Decomposed legacy monolithic services into 5 modular NestJS & TypeScript microservices using RabbitMQ for decoupled inter-service workflows and Apache Kafka for high-throughput gameplay telemetry and audit event streaming.",
      },
      {
        step: "Sub-10ms State Sync & Redlock Mutexes",
        detail: "Engineered sub-10ms game state synchronization using Redis in-memory hashes, Redlock distributed locking to prevent concurrent card-turn race conditions, and Bull Queue for asynchronous prize settlements.",
      },
      {
        step: "MySQL Concurrency & Partition Tuning",
        detail: "Optimized high-frequency wallet and gameplay tables using stored procedures and indexed partitioning, eliminating lock contention during peak pan-India tournament traffic.",
      },
      {
        step: "Live Telemetry & Replay Engine",
        detail: "Built a live table spectator and move-by-move telemetry replay service enabling support and engineering teams to diagnose client disconnects, sync anomalies, and gameplay disputes rapidly.",
      },
    ],
    results: [
      { label: "Concurrent Active Players", before: "2,000 CCU", after: "20,000+ CCU", change: "10x Scale" },
      { label: "Game State Sync", before: "Monolith Contention", after: "< 10ms Redis Sync", change: "Sub-Second E2E" },
      { label: "Service Architecture", before: "Legacy Monolith", after: "5 NestJS Services", change: "Kafka + RabbitMQ" },
      { label: "Tournament Availability", before: "Peak Lock Delays", after: "Zero Downtime", change: "Lock-Free Tuning" },
    ],
  },
};
