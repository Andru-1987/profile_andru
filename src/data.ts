import { Project, JournalLog, TechItem } from './types';

export const projects: Project[] = [
  {
    id: 'clean-architecture-boilerplate',
    title: 'Clean Architecture Boilerplate',
    description: 'Full-stack system integrating JWT authentication and PostgreSQL, built for high structural integrity.',
    tags: ['Node.js', 'PostgreSQL'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQJ0oGo_LDyqgAnitUigWWpVUMGIiFd6dkeVAi5tnq3xX85oj4z2Qd91AT1ddxLHEZjgA72AXwlvgy273v5B7tSjqYKoF6Z9tlqccUwD1UdghuSMYOJ26Q7cc-jS5wGfl3NEifUd2G6gWJIYhe6pGmFyHtlf8Ae5hgtWWVCoud2cngjaVr6jEVY8td7ehVwB-DAXogbrqiVAzxwzIvA2pDze5UlWl-uRZfq6rXD5P3eVDkOzbCFh7vKF6MtNVuOvb0pM3wgovm5BWG',
    githubUrl: 'https://github.com/andru-oca/clean-architecture-boilerplate',
    liveUrl: '#',
    category: 'systems',
    keyFeatures: [
      'Strict separation of concerns using Domain-Driven Design (DDD) principles',
      'Secure JSON Web Tokens (JWT) access & refresh rotation flow with Redis blacklist',
      'Database schema management using Knex migrations and continuous seeding',
      'Comprehensive integration and unit test suite achieving 92% coverage',
      'Optimized connection pooling and raw SQL optimizations for high concurrent workloads'
    ],
    architectureNotes: 'Built around a pure onion-architecture pattern, ensuring the core business entity logic remains completely decoupled from external adapters like HTTP delivery or DB persistance mechanisms.'
  },
  {
    id: 'automation-suite',
    title: 'Automation Suite',
    description: 'Python-driven ecosystem for file management and advanced web scraping, delegating repetitive tasks to precision scripts.',
    tags: ['Python', 'Automation'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnxLmA3c74rKPfx2PL-Lf-mMl-wHWfxRSJjCsHCHLZQx_vofDqA1RyJrm1FxrZq5C8BYEh7BDYkoNbiNjOfdnI2bzvC0MYv4hJYbKtObhvlUwJCYX_cdPLVtTEwnRbOaSjKXIAT9tSWnKGbYUUqBSoEB3sUEuYKc6jeJdCDSn_1VLOli3vsWqpsCRt6fiXQwu87iZ6KQt6m8bFsRrU04hnZu8s-uihbY7_EG1tTU88q43rRcINIrQi_rC2R0UFYK4jfEf6K2YeM9db',
    githubUrl: 'https://github.com/andru-oca/python-automation-suite',
    liveUrl: '#',
    category: 'automation',
    keyFeatures: [
      'Distributed scraping cluster utilizing proxy networks and smart rate-limiting algorithms',
      'Autonomous system monitor with active filesystem watchers for auto-categorization',
      'Custom text parser capable of processing multiple raw log formats (IIS, Nginx, Custom)',
      'Scheduled data backups to decentralized Object Storage bucket via S3 API',
      'Slack and Telegram notifications informing administrators of automation exceptions'
    ],
    architectureNotes: 'The scraper relies on a task queue pattern. It registers jobs into a master channel where worker nodes execute parallel processes securely.'
  },
  {
    id: 'system-integration-bots',
    title: 'System Integration Bots',
    description: 'Automated community management ecosystem for Telegram and Discord, ensuring seamless API communication.',
    tags: ['TypeScript', 'APIs'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbQpImsiyoEdJUM8ZWf6IQKRb5WooQvv9aPgz4K5rWGEgaVf4pPLNmtkp3_IiTJW62Yzz2WogGff2eFMPR6BE4q2d0I7l2x358JQn4UK4gC7ikw6N7VaUfq3SIukkeNK592yy5AxxJdT7AgV3K33WQiIpO7d-cdGozd4UYPjQYcfN4gdnlRJpmWzsc_icRuRNKEPscHoh7ewtona24zy1vGjkwdFOdKT-8-H84QLYP38l7d43KVttnJ6PuoR_ksSNQYmO3ZNKRT1BC',
    githubUrl: 'https://github.com/andru-oca/system-integration-bots',
    liveUrl: '#',
    category: 'automation',
    keyFeatures: [
      'Unified bot runner core supporting multi-chat network abstract layers',
      'Server-health dashboard telemetry broadcasted directly to secure command channels',
      'Role-based moderation tools and rate-limiter defense against flood attacks',
      'Web-hook event synchronization pipeline communicating with corporate API systems',
      'Interactive command dispatcher with dynamic runtime module loading capabilities'
    ],
    architectureNotes: 'Written on standard event buffers, maintaining absolute message sequence and preventing server blockages during high event frequencies.'
  }
];

export const journalLogs: JournalLog[] = [
  {
    id: 'pg-query-opt',
    timestamp: '2026-05-28',
    category: 'optimization',
    title: 'Optimizing SQL Queries for Complex IoT Metadata Relational Joins',
    description: 'Reduced raw relational report latencies from 1,480ms down to 85ms on a 15-million record telemetry table.',
    details: 'While profiling the bottlenecks of our core automation reports, I noticed heavy sequential scans occurring due to incorrect composite indexes on timestamps and foreign keys. This post documents the refactoring process—from running EXPLAIN ANALYZE, modifying indexes, and restructuring subquery schemas to use efficient inner joins and materialized cache tables.',
    stats: [
      { label: 'Original Latency', value: '1480 ms' },
      { label: 'Optimized Latency', value: '85 ms' },
      { label: 'Speed Improvement', value: '17.4x faster' },
      { label: 'Index Size Reduction', value: '34%' }
    ]
  },
  {
    id: 'system-rust-vs-node',
    timestamp: '2026-04-15',
    category: 'system',
    title: 'Rust vs. Node.js: Designing a High-Concurrency Task Executor Engine',
    description: 'Unbiased performance benchmarks, thread footprint analysis, and type-safety review when designing CLI tool systems.',
    details: 'We analyzed the operational efficiency of Rust versus Node.js in high-speed, parallel background scripts. While Node.js shines in immediate JSON-rich IO-bound routines due to the sheer velocity of the v8 engine and easy package ecosystems, Rust is highly superior in memory allocation precision and predictable low cpu/memory footprints. We concluded with an architecture that wraps core scraper queues in Node.js while feeding heavy stream manipulations into Rust DLL binaries.',
    stats: [
      { label: 'Node.js Memory', value: '142 MB' },
      { label: 'Rust Memory', value: '4.8 MB' },
      { label: 'Execution Speed', value: 'Rust wins by 3.8x' }
    ]
  },
  {
    id: 'schema-zod-runtime-pipeline',
    timestamp: '2026-03-11',
    category: 'automation',
    title: 'Building Type-Safe API Web-Hook Receivers with Zod Payload Validation',
    description: 'Securing web-hook ingestion handlers from malformed third-party schemas using strict runtime assertions.',
    details: 'Third-party web-hooks are notoriously flaky. API payloads from Telegram, Stripe, or GitHub can mutate slightly with negligible version bumps, breaking native handlers downstream. I built an autonomous error-capturing pipeline utilizing Zod schemas that automatically intercepts, verifies, and reformats incoming payloads, alerting me with precise field diffs on error with zero service interruption.',
    stats: [
      { label: 'Payload Integrity', value: '100% Guaranteed' },
      { label: 'Validation Overhead', value: '< 2 ms' },
      { label: 'Automation Faults', value: 'Reduced by 94%' }
    ]
  }
];

export const techSkills: TechItem[] = [
  // Languages
  { name: 'TypeScript', level: 'Expert', category: 'languages', description: 'Advanced structural type systems, decorators, complex generics, and compiler optimizations.', metrics: '95% of active systems' },
  { name: 'Node.js / JavaScript (ESNext)', level: 'Expert', category: 'languages', description: 'Asynchronous event loops, cluster management, native worker threads, and memory head profiling.', metrics: 'Production-ready servers' },
  { name: 'Python', level: 'Expert', category: 'languages', description: 'Data scraping clusters, advanced automation bots, custom micro-services, and parsing.', metrics: '12M records parsed' },
  { name: 'SQL', level: 'Expert', category: 'languages', description: 'PostgreSQL dialeting, analytical recursive CTA, composite multi-key indexes, and performance optimization.', metrics: 'Complex relational databases' },
  { name: 'Rust', level: 'Intermediate', category: 'languages', description: 'Low-level memory optimization, memory borrowing, CLI tools, and binding integrations.', metrics: 'High-speed IO pipelines' },
  { name: 'Bash Shell / Unix Commands', level: 'Advanced', category: 'languages', description: 'System setup scripting, automated cron pipelines, task-triggers, and process maintenance.', metrics: '100% terminal-native' },

  // Databases
  { name: 'PostgreSQL', level: 'Expert', category: 'databases', description: 'Active replication, optimized connection filters, materialized view configurations, and complex indexing.', metrics: 'Relational data models' },
  { name: 'Redis', level: 'Expert', category: 'databases', description: 'Sub-millisecond key-value caching, Pub/Sub channels, session tracking, and rate limiter rules.', metrics: 'Access tokens storage' },
  { name: 'SQLite', level: 'Advanced', category: 'databases', description: 'Lightweight serverless transactional application databases, embedded file persistence and logging systems.', metrics: 'Edge devices' },

  // Frameworks & Libs
  { name: 'Express / Fastify', level: 'Expert', category: 'frameworks', description: 'Sleek backend REST APIs, router controllers, telemetry integrations, middleware pipeline creations.', metrics: '45+ micro-services deployed' },
  { name: 'React / Vite', level: 'Advanced', category: 'frameworks', description: 'Declarative component architecture, custom custom-hooks state-engines, and highly responsive styling structures.', metrics: 'Modern dashboards client-app' },
  { name: 'Playwright / Selenium', level: 'Expert', category: 'automation', description: 'Complex headless browser scrapers, end-to-end integration flows, human-like activity simulation.', metrics: '100+ scraping routines' }
];
