export const repositories = [
  {
    name: 'soc-monitoring-dashboard',
    description:
      'SOC monitoring web application: centralized view of security alerts, incidents, logs, and threat activity with rule-based detection and live updates.',
    language: 'JavaScript',
    tech: ['Node.js', 'Express', 'SQLite', 'Socket.IO'],
    url: 'https://github.com/saloni0x404/soc-monitoring-dashboard',
    readme: 'https://github.com/saloni0x404/soc-monitoring-dashboard#readme',
    featured: true,
  },
  {
    name: 'dns-log-analysis-splunk-soc-investigation',
    description:
      'Splunk-based DNS threat hunting project (SOC L1). Baselines 427,935 Zeek events and identifies reconnaissance behaviour from one internal host. Includes SPL searches, evidence and full report.',
    language: 'SPL / Splunk',
    tech: ['Splunk', 'SPL', 'Zeek'],
    url: 'https://github.com/saloni0x404/dns-log-analysis-splunk-soc-investigation',
    readme:
      'https://github.com/saloni0x404/dns-log-analysis-splunk-soc-investigation#readme',
    featured: true,
  },
  {
    name: 'wireshark-pcap-investigation',
    description:
      'Wireshark analysis of 8 PCAP captures: DNS, TLS SNI, TCP retransmissions, resets, zero-window stalls and Nmap scan detection, with packet-level evidence and filters.',
    language: 'PCAP / Wireshark',
    tech: ['Wireshark', 'TCP/IP', 'DNS'],
    url: 'https://github.com/saloni0x404/wireshark-pcap-investigation',
    readme:
      'https://github.com/saloni0x404/wireshark-pcap-investigation#readme',
    featured: true,
  },
  {
    name: 'CheatSheetSeries',
    description:
      'Fork of the OWASP Cheat Sheet Series — a concise collection of high-value information on specific application security topics. Kept as a working reference.',
    language: 'Fork · OWASP',
    tech: ['AppSec', 'OWASP'],
    url: 'https://github.com/saloni0x404/CheatSheetSeries',
    readme: 'https://github.com/saloni0x404/CheatSheetSeries#readme',
    featured: false,
  },
  {
    name: 'wazuh-documentation',
    description:
      'Fork of the Wazuh project documentation — used while learning open-source XDR and SIEM platforms.',
    language: 'Fork · Wazuh',
    tech: ['Wazuh', 'SIEM', 'XDR'],
    url: 'https://github.com/saloni0x404/wazuh-documentation',
    readme: 'https://github.com/saloni0x404/wazuh-documentation#readme',
    featured: false,
  },
] as const;
