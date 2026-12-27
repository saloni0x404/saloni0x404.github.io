import type { CaseStudy } from '@/lib/caseStudyTypes';

/*
 * Offline fallback mirroring the seeded Supabase rows, used only when the
 * database is unreachable — the site must not depend on a live API.
 */
export const caseStudiesFallback: CaseStudy[] = [
  {
    slug: 'soc-dashboard',
    position: 1,
    title: 'AI-Powered SOC Monitoring Dashboard',
    summary:
      'Full-stack SOC platform: log ingestion, a JSON-configurable detection engine, MITRE ATT&CK mapping, and explainable risk scoring over SQLite.',
    role: 'Solo project — design, backend, frontend, testing',
    timeline: '2025',
    status: 'Shipped · Docker-deployable',
    stack: [
      'Node.js',
      'Express',
      'SQLite',
      'Sequelize',
      'Socket.IO',
      'Chart.js',
      'EJS',
      'bcrypt',
      'Docker',
      'Jest',
      'Supertest',
    ],
    github_url: 'https://github.com/saloni0x404/soc-monitoring-dashboard',
    sections: [
      {
        heading: 'Context',
        blocks: [
          {
            type: 'paragraph',
            text: 'Security operations teams need a single place where logs land, detections fire, and analysts can triage what matters. Most tutorials stop at a static dashboard. I wanted to build the workflow end to end: ingestion, detection, scoring, alerting, and audit — as one deployable application.',
          },
        ],
      },
      {
        heading: 'Problem Statement',
        blocks: [
          {
            type: 'paragraph',
            text: 'How do you turn raw security logs into prioritized, explainable alerts without a commercial SIEM — and keep the platform itself hardened with authentication, session controls, CSRF protection, rate limiting, and an audit trail?',
          },
        ],
      },
      {
        heading: 'My Role',
        blocks: [
          {
            type: 'paragraph',
            text: 'I designed and built the entire system myself: the event-processing pipeline, detection engine, risk scoring, the dashboard UI, and the Docker deployment.',
          },
        ],
      },
      {
        heading: 'Technical Approach',
        blocks: [
          {
            type: 'paragraph',
            text: 'A single-process Express app keeps deployment simple: SQLite for persistence, Socket.IO for live event push, and Chart.js for visualization. Every incoming event flows through one centralized processing pipeline (services/pipeline.js) so detection, enrichment, and scoring behave consistently.',
          },
        ],
      },
      {
        heading: 'Implementation',
        blocks: [
          {
            type: 'list',
            items: [
              'JSON-configurable detection engine — thresholds live in rules/ config files, not hardcoded',
              'Ingestion for Linux auth, Apache, Nginx, and CSV logs, plus a demo simulator',
              'Five detection categories covering brute force, port scanning, suspicious PowerShell, privilege escalation, and malware indicators',
              'MITRE ATT&CK mapping (T1110, T1110.003, T1078, T1190, T1595 and more)',
              'Explainable 0–100 risk scoring from severity, repeated activity, and AbuseIPDB reputation',
              'Alert deduplication: one open alert per rule + IP pair',
              'Role-based access, bcrypt hashing, forced password rotation on first login, account lockout, CSRF protection, Helmet, rate limiting, and an audit trail',
              'Optional AI analyst restricted to a read-only function allow-list — it never executes AI-generated SQL',
              'Jest + Supertest suite; Docker Compose with a persistent soc-data volume; render.yaml for Render Blueprints',
            ],
          },
        ],
      },
      {
        heading: 'Results',
        blocks: [
          {
            type: 'paragraph',
            text: 'The dashboard runs as a single container, ingests real log files, and produces deduplicated, ATT&CK-mapped alerts with scores an analyst can trace back to their causes. Synthetic events come from the simulator; real analysis happens on imported logs.',
          },
        ],
      },
    ],
    lessons: [
      'Event-time-based detection: historical events are evaluated by their original timestamps, not server time',
      'Alert deduplication matters — without it the alert queue becomes noise',
      'The AI integration is safest behind an allow-list, never raw generated SQL',
      'Known limitation: sessions of disabled users stay valid until expiry (up to 8 hours) — I would add session revocation',
    ],
  },
  {
    slug: 'dns-threat-hunting',
    position: 2,
    title: 'DNS Threat Hunting with Splunk',
    summary:
      'SOC L1 investigation over 427,935 Zeek DNS events: baselining normal activity, then hunting NXDOMAIN spikes, high-volume clients, and rare domains with SPL.',
    role: 'Solo investigation — SOC L1 analyst role',
    timeline: '2025',
    status: 'Complete · Full report published',
    stack: [
      'Splunk',
      'SPL',
      'Zeek DNS logs',
      'MITRE ATT&CK',
      'Threat intelligence validation',
    ],
    github_url:
      'https://github.com/saloni0x404/dns-log-analysis-splunk-soc-investigation',
    sections: [
      {
        heading: 'Context',
        blocks: [
          {
            type: 'paragraph',
            text: 'DNS is often the first place compromise shows up: beaconing, tunneling, and DGA traffic all look like ordinary queries until you baseline what normal looks like. I used a Zeek-captured DNS dataset and Splunk to run a structured hunt the way an L1 analyst would.',
          },
        ],
      },
      {
        heading: 'Problem Statement',
        blocks: [
          {
            type: 'paragraph',
            text: 'Given a large volume of DNS telemetry with no prior knowledge of the environment, establish a baseline of normal behavior and identify hosts or domains that deviate from it — then validate or rule out each finding.',
          },
        ],
      },
      {
        heading: 'Investigation Process',
        blocks: [
          {
            type: 'list',
            items: [
              'Baseline: profile total query volume, top clients, top domains, and query-type distribution across the dataset',
              'Flag high-volume clients and examine what they were resolving',
              'Hunt NXDOMAIN spikes — a classic DGA / misconfiguration signal',
              'Identify rare domains queried by few clients, then pivot from client to domain and back',
              'Validate findings against threat intelligence before drawing conclusions',
              'Document the full hunt in a SOC investigation report with SPL queries and evidence at each step',
            ],
          },
        ],
      },
      {
        heading: 'Method Example',
        blocks: [
          {
            type: 'code',
            lang: 'spl',
            text: 'index=dns sourcetype=zeek_dns\n| stats count by client, domain\n| eventstats avg(count) as avg_vol, stdev(count) as sd_vol\n| where count > avg_vol + (3 * sd_vol)',
          },
        ],
      },
      {
        heading: 'Outcome',
        blocks: [
          {
            type: 'paragraph',
            text: 'The investigation identified reconnaissance behavior originating from one internal host, validated against threat intelligence, and was written up as a complete SOC report — queries, evidence, and conclusions included.',
          },
        ],
      },
    ],
    lessons: [
      'Baselining comes before hunting — without a normal pattern, anomalies are just opinions',
      'A finding is not a conclusion until threat intelligence validates it',
      'Documenting the query behind every step is what makes the hunt repeatable',
    ],
  },
  {
    slug: 'pcap-investigation',
    position: 3,
    title: 'PCAP Network Traffic Investigation',
    summary:
      'Packet-level analysis of 8 captures in Wireshark: DNS, TLS SNI, TCP retransmissions, resets, zero-window stalls, and Nmap scan detection.',
    role: 'Solo investigation',
    timeline: '2025',
    status: 'Complete · Evidence published',
    stack: ['Wireshark', 'TCP/IP', 'DNS', 'TLS', 'Display filters'],
    github_url:
      'https://github.com/saloni0x404/wireshark-pcap-investigation',
    sections: [
      {
        heading: 'Context',
        blocks: [
          {
            type: 'paragraph',
            text: 'Packet captures are the ground truth of a network investigation. I worked through 8 PCAP files to build the habit of reading traffic directly — before trusting any tool summary.',
          },
        ],
      },
      {
        heading: 'Problem Statement',
        blocks: [
          {
            type: 'paragraph',
            text: 'For each capture, determine what actually happened on the wire: which conversations occurred, where performance degraded, and whether any traffic resembles scanning or covert resolution.',
          },
        ],
      },
      {
        heading: 'Investigation Process',
        blocks: [
          {
            type: 'list',
            items: [
              'DNS analysis: query patterns, unusual resolvers, and suspicious name lookups',
              'TLS SNI extraction to identify destinations hidden inside encrypted sessions',
              'TCP handshake analysis: SYN / SYN-ACK ratios to spot half-open connections',
              'Retransmission and duplicate-ACK analysis to locate loss and stalls',
              'RST examination to distinguish resets from middleboxes versus application failures',
              'Zero-window detection to identify receiver-side bottlenecking',
              'Nmap scan fingerprinting from packet patterns (SYN scans, sweep behavior)',
            ],
          },
        ],
      },
      {
        heading: 'Method Example',
        blocks: [
          {
            type: 'code',
            lang: 'wireshark',
            text: 'tcp.flags.syn == 1 && tcp.flags.ack == 0\ntcp.analysis.retransmission\ntcp.analysis.zero_window',
          },
        ],
      },
      {
        heading: 'Outcome',
        blocks: [
          {
            type: 'paragraph',
            text: 'Each capture produced a written finding with the exact display filter and packet numbers as evidence — the same packet-level proof format an incident report expects.',
          },
        ],
      },
    ],
    lessons: [
      'Display filters are an analyst vocabulary — the faster you write them, the faster you investigate',
      'Retransmissions alone are not an attack; context separates performance problems from hostile activity',
      'Stream reassembly (Follow TCP Stream) turns thousands of packets into a readable conversation',
    ],
  },
  {
    slug: 'rdrs',
    position: 4,
    title: 'Ransomware Detection and Response System (RDRS)',
    summary:
      'Defensive local application that monitors explicitly configured folders for suspicious file activity, with sampled entropy-based detection and explainable incident alerts.',
    role: 'Solo project',
    timeline: '2025',
    status: 'In progress · Local defensive application',
    stack: ['Python', 'FastAPI', 'SQLite', 'Watchdog', 'React', 'TypeScript'],
    github_url: 'https://github.com/saloni0x404',
    sections: [
      {
        heading: 'Context',
        blocks: [
          {
            type: 'paragraph',
            text: 'Signature-based antivirus misses new ransomware. Behavioral detection — watching how files change rather than what they contain — can catch encryption in progress. RDRS is my exploration of that idea.',
          },
        ],
      },
      {
        heading: 'Problem Statement',
        blocks: [
          {
            type: 'paragraph',
            text: 'Detect ransomware-style file activity early enough to matter, explain why an alert fired, and preserve evidence for response — without relying on malware signatures.',
          },
        ],
      },
      {
        heading: 'Technical Approach',
        blocks: [
          {
            type: 'list',
            items: [
              'Watchdog filesystem monitoring watches for rapid create / rename / modify patterns across explicitly configured folders',
              'Sampled entropy analysis flags files whose content suddenly looks encrypted',
              'A FastAPI backend coordinates detection state and exposes it to a React + TypeScript security dashboard with live event updates',
              'SQLite stores incidents, file events, and detector state',
              'Alerts are explainable: each one lists the signals that fired (event burst rate, entropy delta, extension churn)',
              'Evidence preservation: flagged files are quarantined and hashed before further modification',
            ],
          },
        ],
      },
      {
        heading: 'Status and Boundaries',
        blocks: [
          {
            type: 'paragraph',
            text: 'The application combines local file monitoring, sampled entropy-based detection, explainable alerts, incident records, evidence preservation, and a React security dashboard with live event updates. The repository link points to my GitHub profile until the code is published.',
          },
        ],
      },
    ],
    lessons: [
      'Entropy sampling needs a baseline per file type — text files and media files look completely different at rest',
      'Alert explainability is not optional: a detector you cannot interrogate is a detector you cannot trust',
      'Filesystem events arrive in storms; rate-based evaluation beats single-event rules',
    ],
  },
];
