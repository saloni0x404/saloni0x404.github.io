import { profile } from '@/data/profile';
import { Reveal, SectionHeading } from '@/components/Reveal';
import { GraduationCap, Shield, Terminal, Users } from 'lucide-react';

const facts = [
  {
    icon: GraduationCap,
    title: 'B.E. Computer Engineering',
    text: 'Smt. Kashibai Navale College of Engineering, Pune — after a diploma in Computer Engineering at Pravara Polytechnic, Loni.',
  },
  {
    icon: Shield,
    title: 'Ethical Hacking Intern',
    text: 'Indian Cyber Club — reconnaissance, enumeration, vulnerability assessment, and network traffic analysis in authorized labs.',
  },
  {
    icon: Terminal,
    title: 'Builds to understand',
    text: 'SOC dashboards, DNS threat hunts, PCAP investigations — practical projects that turn security concepts into working tools.',
  },
  {
    icon: Users,
    title: 'Community',
    text: 'Women Tech Domain member at GDGSKN; former coding club co-organizer and student project mentor.',
  },
];

export function About() {
  return (
    <section id="about" className="border-b border-ink-700">
      <div className="site-container py-24 sm:py-28">
        <SectionHeading
          index="01"
          label="About"
          title="A student who learns by doing the work"
        />
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal className="space-y-5 text-mist-300 leading-relaxed">
            <p>
              I got into cybersecurity the way a lot of engineers do — by wanting to understand
              how systems break, not just how they run. I started with a diploma in computer
              engineering, which is where I learned to build things end to end, and that led me
              into security work: first as a hobby, then as an Ethical Hacking Intern at the
              Indian Cyber Club, and now as a computer engineering student at SKNCOE in Pune.
            </p>
            <p>
              Most of my time goes into hands-on work. In labs I run reconnaissance and
              enumeration with Nmap, TheHarvester, and Recon-ng, assess vulnerable targets with
              Metasploit, test web apps with Burp Suite, and read packet captures in Wireshark.
              On my own I build defensive tooling — the biggest so far is a SOC monitoring
              dashboard with its own detection engine, and alongside it I document investigations
              like a DNS threat hunt across 427,935 Zeek events.
            </p>
            <p>
              What pulls me in is defensive security: SOC operations, threat hunting, digital
              forensics, and network security engineering. I like the discipline of it — forming
              a hypothesis, checking the evidence, and writing down what I actually found rather
              than what I expected to find. I'm currently looking for an internship where I can
              do that kind of work on real telemetry.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {facts.map((fact, i) => (
              <Reveal key={fact.title} delay={i * 0.06}>
                <div className="h-full border border-ink-600 bg-ink-900/70 p-5 transition-colors hover:border-accent-700/60">
                  <fact.icon size={18} className="text-accent-400" aria-hidden="true" />
                  <h3 className="mt-4 text-sm font-medium text-mist-100">{fact.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-mist-500">{fact.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1}>
          <p className="mt-14 border-l-2 border-accent-700/60 pl-5 text-sm italic text-mist-500">
            {profile.objective}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
