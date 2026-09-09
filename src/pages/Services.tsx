import {
  SiReact,
  SiNextdotjs,
  SiFlutter,
  SiFirebase,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiJavascript,
  SiFigma,
  SiGit,
  SiGithub,
  SiVercel,
  SiCloudflare,
  SiDocker,
} from "react-icons/si";

import * as SI from "react-icons/si";
import { useSectionNav } from "@/hooks/useSectionNav";

console.log(SI);
import {
  Globe, Smartphone, LayoutDashboard, Sparkles, PenTool, ShieldCheck,
  Handshake, Gauge, Lock, Repeat, type LucideIcon,
} from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { technologies, whatWeBuild, globalPartnerships, whyPartner } from '@/lib/content';
import { useScrollReveal } from '@/hooks/useScrollReveal';


const BUILD_ICONS: Record<string, LucideIcon> = {
  Globe, Smartphone, LayoutDashboard, Sparkles, PenTool, ShieldCheck,
};
const PARTNER_ICONS: Record<string, LucideIcon> = { Handshake, Gauge, Lock, Repeat };
const TECH_ICONS = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  Flutter: SiFlutter,
  Firebase: SiFirebase,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Supabase: SiSupabase,
  "Tailwind CSS": SiTailwindcss,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Figma: SiFigma,
  Git: SiGit,
  GitHub: SiGithub,
  Vercel: SiVercel,
  Cloudflare: SiCloudflare,
  Docker: SiDocker,
};

export default function ServicesPage() {
  useScrollReveal();
  const { goToSection } = useSectionNav();

  return (
    <>
      <section className="page-hero">
        <div className="hero-mesh" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container">
          <Reveal className="section-label">Services</Reveal>
          <Reveal as="h1">Everything you need to build, launch, and grow.</Reveal>
          <Reveal as="p" className="section-sub">
            From first line of code to long-term support, Symplyn partners with businesses to design, build, and
            scale digital products that actually work.
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-label">Technologies We Work With</Reveal>
          <Reveal as="h2" className="section-title">
            Our Toolkit
          </Reveal>
          <Reveal as="p" className="section-sub">
            A modern, battle-tested stack chosen for reliability, performance, and long-term maintainability.
          </Reveal>
          <div className="logo-marquee">

  {[0, 1, 2].map((row) => (
    <div
      key={row}
      className={`marquee-row ${row % 2 ? "reverse" : ""}`}
    >
      <div className="marquee-track">

        {[...technologies, ...technologies].map((tech, i) => {

          const Icon = TECH_ICONS[tech as keyof typeof TECH_ICONS];

          if (!Icon) return null;

          return (
            <div key={`${tech}-${i}`} className="tech-logo">
              <Icon className="tech-icon" />
              <span>{tech}</span>
            </div>
          );

        })}

      </div>
    </div>
  ))}

</div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-label">What We Build</Reveal>
          <Reveal as="h2" className="section-title">
            Products, Not Just Projects
          </Reveal>
          <Reveal as="p" className="section-sub">
            Every engagement is built around what your business actually needs -not a one-size-fits-all package.
          </Reveal>
          <div className="build-grid">
            {whatWeBuild.map((item, i) => {
              const Icon = BUILD_ICONS[item.icon];
              return (
                <Reveal key={item.title} delay={i % 3} className="build-card">
                  <div className="build-icon">
                    <Icon strokeWidth={1.5} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-label">Global Partnerships</Reveal>
          <Reveal as="h2" className="section-title">
            Built for Working Across Borders
          </Reveal>
          <Reveal as="p" className="section-sub">
            Wherever you're based, our process is designed to work with you -not around a single time zone.
          </Reveal>
          <div className="partnership-grid">
            {globalPartnerships.map((p, i) => (
              <Reveal key={p.num} delay={i} className="partnership-card">
                <span className="card-num">{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-label">Why Partner With Symplyn</Reveal>
          <Reveal as="h2" className="section-title">
            A Studio, Not a Middleman
          </Reveal>
          <Reveal as="p" className="section-sub">
            The advantages that keep clients working with us well past their first project.
          </Reveal>
          <div className="partner-grid">
            {whyPartner.map((item, i) => {
              const Icon = PARTNER_ICONS[item.icon];
              return (
                <Reveal key={item.title} delay={i % 2} className="partner-card">
                  <div className="partner-icon">
                    <Icon strokeWidth={1.75} size={20} />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="services-page-cta">
  <a
    href="/#contact"
    onClick={(e) => goToSection("contact", e)}
    className="btn btn-primary"
  >
    <span>Start a Project</span>
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </a>
</Reveal>
        </div>
      </section>
    </>
  );
}
