import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type CSSProperties,
} from "react";
import {
  FaBolt,
  FaCalendarCheck,
  FaCode,
  FaHandshake,
  FaHeadset,
  FaLayerGroup,
} from "react-icons/fa6";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useNavigationType,
} from "react-router-dom";
import { createPortal } from "react-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
 ChevronDown,
ChevronLeft,
ChevronRight,
  CircleDot,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Menu,
  Plus,
  X,
} from "lucide-react";
import {
  contact,
  faqs,
  legalCopy,
  navLinks,
  projects,
  selectedProjects,
  services,
  technologies,
  type Project,
} from "./data/site";
import { createRevealEngine } from "./lib/reveal";
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  cleanMessage,
  cleanText,
  getRateMessage,
  linkCount,
  recordSend,
  isSubmitDisabled,
  validChoice,
  validEmail,
  validLength,
  validName,
  validPhone,
  validSingleLine,
  validUrl,
} from "./lib/validation";
import { capabilities } from "./lib/capabilities";
import {
  getBreadcrumbs,
  getPageSeo,
  getStructuredData,
  SITE_ORIGIN,
} from "./data/seo";
import { servicePageContent } from "./data/service-content";
import { loadGsap } from "./lib/animation";
import {
  siFiverr,
  siGithub,
  siLinkedin,
  siUpwork,
  siWhatsapp,
} from "simple-icons";

import {
  useIsoLayoutEffect,
  prerenderLiteDevice,
  useDeviceCapabilities,
  AdaptiveOrbit,
  WhyUsObject,
  FullMotionGrid,
  platformLinks,
  usePageMeta,
  Logo,
  Button,
  Eyebrow,
  Accordion,
  PageReveal,
  MaskedHeadline,
  TiltCard,
  BreadcrumbTrail,
  PageHero,
  PageIntro,
  RingGraphic,
  MetaRow,
  ServiceIllustration,
  ServiceHeroTicker,
  AboutHeroVisual,
  ProcessHeroVisual,
  FaqHeroVisual,
  CaseStudyHeroVisual,
  BriefProgressVisual,
  Loader,
  Navigation,
  AmbientLayer,
  ScrollProgress,
  FloatingActions,
  Footer,
  RouteCurtain,
} from "./AppShared";

export function Hero() {
  return (
    <section className="hero" data-reveal="off">
      <div className="hero-grid" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <Eyebrow>Independent digital studio / Rajkot, India</Eyebrow>
          <h1 aria-label="What you imagine, we'll formulate.">
            <MaskedHeadline
              lines={[
                <>
                  What you <em>imagine,</em>
                </>,
                <span>we'll formulate.</span>,
              ]}
            />
          </h1>
          <p className="hero-lede">
            Websites, apps and digital systems shaped directly with the person
            who builds them.
          </p>
          <div className="hero-actions">
            <Button to="/start-project">Start a Project</Button>
            <Button to={contact.whatsapp} variant="ghost" external>
              WhatsApp Me
            </Button>
          </div>
          <div className="hero-note">
            <span className="status-pulse" />
            Available for projects <span className="note-separator">
              ·
            </span>{" "}
            Move your mouse to explore
          </div>
        </div>
        <AmbientLayer />
      </div>
      <div className="hero-scroll">
        <span>Scroll to formulate</span>
        <ArrowDown size={16} />
      </div>
      <div className="hero-corner">SYM / 001</div>
    </section>
  );
}
export function Marquee() {
  return (
    <div className="marquee-wrap">
      <div className="marquee">
        <span>BUILT WITH REACT</span>
        <i>✳</i>
        <span>FLUTTER</span>
        <i>✳</i>
        <span>TYPESCRIPT</span>
        <i>✳</i>
        <span>FIREBASE</span>
        <i>✳</i>
        <span>OPENAI</span>
        <i>✳</i>
        <span>AVAILABLE ON UPWORK, FIVERR & CONTRA</span>
        <i>✳</i>
        <span>BUILT WITH REACT</span>
        <i>✳</i>
      </div>
    </div>
  );
}
const brandIcons = {
  GitHub: siGithub,
  LinkedIn: siLinkedin,
  WhatsApp: siWhatsapp,
  Upwork: siUpwork,
  Fiverr: siFiverr,
} as const;
type BrandName = keyof typeof brandIcons | "Contra";
const contraLogoPath =
  "M8.53257 4.1249C7.3761 5.8885 5.86224 7.39707 4.09025 8.54825C2.83892 9.4038 1.46713 10.0996 0.00488281 10.6031V11.0068H11.0004V0.0055542H10.6134C10.1069 1.47971 9.40224 2.86386 8.53213 4.1249H8.53257ZM12.9974 0.0055542V11.054H23.9942V10.6503C22.5324 10.1468 21.1615 9.45101 19.9089 8.59546C18.1386 7.44428 16.6234 5.93571 15.467 4.17211C14.5876 2.89783 13.8772 1.4978 13.3694 0.0055542H12.9974ZM23.9942 12.946H12.9974V23.9945H13.3694C13.8772 22.5027 14.5872 21.1022 15.467 19.8279C16.6234 18.0643 18.1391 16.5557 19.9089 15.4046C21.1615 14.5486 22.5324 13.8532 23.9942 13.3497V12.946ZM11.0008 23.9945V12.9932H0.00532404V13.3969C1.46713 13.9004 2.83936 14.5962 4.09069 15.4518C5.86224 16.6029 7.3761 18.112 8.53301 19.8751C9.40312 21.1362 10.1073 22.5199 10.6143 23.994H11.0013L11.0008 23.9945Z";
export function BrandIcon({
  brand,
  size = 20,
}: {
  brand: BrandName;
  size?: number;
}) {
  if (brand === "Contra")
    return (
      <svg
        className="brand-icon brand-contra"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        role="img"
        aria-label="Contra logo"
        focusable="false"
      >
        <title>Contra</title>
        <path
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
          d={contraLogoPath}
        />
      </svg>
    );
  const icon = brandIcons[brand];
  return (
    <svg
      className={`brand-icon brand-${brand.toLowerCase()}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-label={`${brand} logo`}
      focusable="false"
    >
      <title>{brand}</title>
      <path fill="currentColor" d={icon.path} />
    </svg>
  );
}
export function PlatformMark({ name }: { name: BrandName }) {
  return (
    <span className={`platform-mark platform-${name.toLowerCase()}`}>
      <span className="brand-icon-slot brand-icon-slot-card">
        <BrandIcon brand={name} size={24} />
      </span>
      <b>{name}</b>
    </span>
  );
}
export function PlatformSection() {
  const profiles = [
    ["Upwork", platformLinks.upwork, "Direct project work and product builds."],
    [
      "Fiverr",
      platformLinks.fiverr,
      "Focused design, code and digital support.",
    ],
    ["Contra", platformLinks.contra, "Independent work with a clean brief."],
  ] as const;
  return (
    <section className="section-pad platform-section">
      <div className="container">
        <div className="platform-head">
          <div>
            <Eyebrow>Trusted platforms</Eyebrow>
            <h2 data-reveal="headline">
              Hire me where
              <br />
              <em>you already work.</em>
            </h2>
          </div>
          <p>
            Prefer a platform workflow? Find Symplyn on these independent
            profiles.
          </p>
        </div>
        <div className="platform-grid">
          {profiles.map(([name, href, line], i) => (
            <article className="platform-card" key={name} data-reveal="stagger">
              <PlatformMark name={name} />
              <p>{line}</p>
              <a href={href} target="_blank" rel="noopener noreferrer">
                View profile <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
        <div className="platform-links">
          <a href={contact.github} target="_blank" rel="noopener noreferrer">
            <BrandIcon brand="GitHub" size={20} />
            GitHub <ArrowUpRight size={14} />
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            <BrandIcon brand="LinkedIn" size={20} />
            LinkedIn <ArrowUpRight size={14} />
          </a>
          <a href={contact.portfolio} target="_blank" rel="noopener noreferrer">
            <Globe size={20} />
            Portfolio <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
export function Home() {
  usePageMeta("Home");
  return (
    <>
      <Hero />
      <Marquee />
      <section className="section-pad about-tease">
        <div className="container split-grid">
          <div>
            <Eyebrow>01 / Direct access</Eyebrow>
            <h2>
              Less handoff.
              <br />
              <em>More momentum.</em>
            </h2>
          </div>
          <div>
            <p className="lede">
              Symplyn is an independent development and digital studio led by
              Parv Mer. You work directly with the person shaping the product -
              from first sketch to launch and beyond.
            </p>
            <Button to="/about" variant="text">
              Meet the builder
            </Button>
            <div className="tiny-proof">
              <span>Parv Mer</span>
              <span>Flutter + full-stack</span>
              <span>Rajkot → worldwide</span>
            </div>
          </div>
        </div>
      </section>
      <ServicesRail />
      <CurrentActivity />
      <WhySection />
      <ProcessPreview />
      <WorkPreview />
      <Stats />
      <FaqPreview />
      <PlatformSection />
      <FinalCta />
    </>
  );
}

export function ServicesRail() {
  const railRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;

    setCanScrollLeft(rail.scrollLeft > 2);
    setCanScrollRight(
      rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 2
    );
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    updateScrollButtons();

    rail.addEventListener("scroll", updateScrollButtons, {
      passive: true,
    });

    const observer = new ResizeObserver(updateScrollButtons);
    observer.observe(rail);

    return () => {
      rail.removeEventListener("scroll", updateScrollButtons);
      observer.disconnect();
    };
  }, [updateScrollButtons]);

  const scrollCards = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;

    const card = rail.querySelector<HTMLElement>(
      ".service-card-shell"
    );

    if (!card) return;

    const gap =
      parseFloat(window.getComputedStyle(rail).columnGap) || 16;

    const distance = card.offsetWidth + gap;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    rail.scrollBy({
      left: direction * distance,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <section className="section-pad services-section">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>03 / Capabilities</Eyebrow>
            <h2>
              All the pieces
              <br />
              <em>in one place.</em>
            </h2>
          </div>
          <p>
            From launch-ready pages to the systems behind them, Symplyn handles
            all IT-related work.
          </p>
        </div>

        <div className="service-rail-wrapper">

          <button
            type="button"
            className="service-rail-arrow service-rail-prev"
            onClick={() => scrollCards(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous service"
            aria-controls="home-service-rail"
          >
            <ChevronLeft size={24} />
          </button>

          <div
            className="service-rail"
            id="home-service-rail"
            ref={railRef}
          >
            {services.map((service) => (
              <TiltCard
                variant="service"
                className="service-card-shell"
                key={service.slug}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="service-card"
                >
                  <div className="service-card-top">
                    <span>{service.number}</span>
                    <ServiceIllustration kind={service.object} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.short}</p>
                  <span className="card-link">
                    Explore <ArrowUpRight size={16} />
                  </span>
                </Link>
              </TiltCard>
            ))}
          </div>

          <button
            type="button"
            className="service-rail-arrow service-rail-next"
            onClick={() => scrollCards(1)}
            disabled={!canScrollRight}
            aria-label="Next service"
            aria-controls="home-service-rail"
          >
            <ChevronRight size={24} />
          </button>

        </div>

        <div className="rail-note">
          <span>09 ways in</span>
          <span>One partner out</span>
          <Button to="/services" variant="text">
            View all services
          </Button>
        </div>
      </div>
    </section>
  );
}

export function CurrentActivity() {
  return (
    <section className="activity-section">
      <div className="activity-grid" />
      <div className="container">
        <MetaRow>
          <span>PARV MER · CREATIVE WORK · 2026</span>
          <span>
            Currently Working With Supermedia (Creative Agency) since June 2026
          </span>
        </MetaRow>
        <div className="activity-title">
          <p>What I'm doing now</p>
          <h2>
            Keeping the
            <br />
            <span>work current.</span>
          </h2>
        </div>
        <div className="activity-cols">
          {[
            ["01", "Client Design", "Social posts, posters, presentations"],
            ["02", "Content", "AI visuals, reels, video editing"],
            [
              "03",
              "Web",
              "Building websites, refinement, deployment and maintenance",
            ],
          ].map(([num, title, body]) => (
            <div className="activity-col" key={num}>
              <b>{num}</b>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <p className="activity-foot">
          Alongside running Symplyn, I work with a creative agency on live
          client projects across design, content and web, which keeps my skills
          sharp and my work current.
        </p>
      </div>
    </section>
  );
}
const processSteps = [
  {
    title: "Discover",
    body: "We clarify the audience, the goal, the constraints and what success needs to look like.",
    preview: "A short brief that gets to the real goal.",
    gets: ["a clear brief", "a useful scope", "shared priorities"],
  },
  {
    title: "Design",
    body: "We turn the brief into flows, structure and a visual direction before adding expensive complexity.",
    preview: "Flows and visuals before expensive code.",
    gets: ["clickable designs", "a visual direction", "review points"],
  },
  {
    title: "Develop",
    body: "We build in focused pieces, share progress and keep the foundation clean enough to extend.",
    preview: "Build in small, reviewable pieces.",
    gets: ["a tested build", "clean foundations", "visible progress"],
  },
  {
    title: "Deploy",
    body: "We test the details, connect the final pieces and release with a clear handoff.",
    preview: "Release with the details accounted for.",
    gets: ["a live release", "handoff guidance", "launch checks"],
  },
  {
    title: "Maintain",
    body: "We stay available for fixes, improvements, security updates and the next useful version.",
    preview: "Keep improving after launch.",
    gets: ["ongoing fixes", "performance care", "the next useful step"],
  },
];
export function ProcessRoute({ full = false }: { full?: boolean }) {
  const routeRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planetRef = useRef<HTMLSpanElement>(null);
  const [path, setPath] = useState("");
  const [view, setView] = useState({ width: 1000, height: 900, desktop: true });
  const device = useDeviceCapabilities();
  const fullMotion = !device.lite && !device.reducedMotion;
  useIsoLayoutEffect(() => {
    const root = routeRef.current;
    if (!root) return;
    const measure = () => {
      const bounds = root.getBoundingClientRect();
      const nodes = Array.from(
        root.querySelectorAll<HTMLElement>(".route-node"),
      );
      if (!nodes.length) return;
      const points = nodes.map((node) => {
        const rect = node.getBoundingClientRect();
        return {
          x: rect.left - bounds.left + rect.width / 2,
          y: rect.top - bounds.top + rect.height / 2,
        };
      });
      const desktop = window.innerWidth >= 900;
      let d = `M ${points[0].x} 0 L ${points[0].x} ${points[0].y}`;
      points.slice(1).forEach((point, i) => {
        const previous = points[i];
        const middleY = (previous.y + point.y) / 2;
        if (desktop)
          d += ` C ${previous.x} ${middleY}, ${point.x} ${middleY}, ${point.x} ${point.y}`;
        else d += ` L ${points[0].x} ${point.y}`;
      });
      d += ` L ${desktop ? points[points.length - 1].x : points[0].x} ${bounds.height}`;
      setPath((previous) => (previous === d ? previous : d));
      setView((previous) =>
        previous.width === bounds.width &&
        previous.height === bounds.height &&
        previous.desktop === desktop
          ? previous
          : {
              width: Math.max(bounds.width, 1),
              height: Math.max(bounds.height, 1),
              desktop,
            },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("orientationchange", measure, { passive: true });
    let measuring = true;
    void document.fonts.ready.then(() => {
      if (measuring) measure();
    });
    document.fonts.addEventListener("loadingdone", measure);
    return () => {
      measuring = false;
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, [full]);
  useEffect(() => {
    const root = routeRef.current;
    const pathElement = pathRef.current;
    if (!root || !pathElement || !path) return;
    const steps = Array.from(root.querySelectorAll<HTMLElement>(".route-step"));
    if (!fullMotion) {
      if (!("IntersectionObserver" in window)) {
        steps.forEach((step) => step.classList.add("is-visible"));
        return;
      }
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          }),
        { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
      );
      steps.forEach((step) => observer.observe(step));
      return () => observer.disconnect();
    }
    let cancelled = false;
    let cleanup = () => undefined;
    void loadGsap()
      .then(({ gsap, ScrollTrigger }) => {
        if (cancelled) return;
        const length = pathElement.getTotalLength();
        const samples = Array.from({ length: 101 }, (_, index) =>
          pathElement.getPointAtLength((length * index) / 100),
        );
        const dot = planetRef.current;
        gsap.set(pathElement, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        const drawTween = gsap.to(pathElement, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 72%",
            end: "bottom 70%",
            scrub: 1.2,
            onUpdate: (self) => {
              if (!dot) return;
              const position = Math.min(99, Math.max(0, self.progress * 100));
              const index = Math.floor(position);
              const mix = position - index;
              const point = samples[index];
              const next = samples[index + 1];
              dot.style.left = `${point.x + (next.x - point.x) * mix}px`;
              dot.style.top = `${point.y + (next.y - point.y) * mix}px`;
            },
          },
        });
        const stepTweens: Array<{
          kill: () => void;
          scrollTrigger?: { kill: () => void };
        }> = [];
        steps.forEach((step) => {
          const face = step.querySelector<HTMLElement>(".route-node-face");
          const copy = step.querySelector<HTMLElement>(".route-copy-inner");
          if (face)
            stepTweens.push(
              gsap.fromTo(
                face,
                { scale: 0.84, opacity: 0.55 },
                {
                  scale: 1,
                  opacity: 1,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: step,
                    start: "top 84%",
                    end: "top 57%",
                    scrub: 0.6,
                  },
                },
              ),
            );
          if (copy)
            stepTweens.push(
              gsap.fromTo(
                copy,
                { y: 18, opacity: 0.4 },
                {
                  y: 0,
                  opacity: 1,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: copy,
                    start: "top 86%",
                    end: "top 60%",
                    scrub: 0.6,
                  },
                },
              ),
            );
        });
        ScrollTrigger.refresh();
        cleanup = () => {
          drawTween.scrollTrigger?.kill();
          drawTween.kill();
          stepTweens.forEach((tween) => {
            tween.scrollTrigger?.kill();
            tween.kill();
          });
        };
      })
      .catch(() => {
        steps.forEach((step) => step.classList.add("is-visible"));
      });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [path, fullMotion]);
  return (
    <div
      className={`route-layout ${full ? "route-layout-full" : "route-layout-preview"} ${fullMotion ? "route-layout-full-motion" : ""}`}
      ref={routeRef}
    >
      <svg
        className="route-svg"
        viewBox={`0 0 ${view.width} ${view.height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`symplyn-route-gradient-${full ? "page" : "home"}`}
            gradientUnits={
              view.desktop ? "objectBoundingBox" : "userSpaceOnUse"
            }
            x1="0"
            y1="0"
            x2={view.desktop ? "1" : "0"}
            y2={view.desktop ? "1" : view.height}
          >
            <stop stopColor="#5b5ef4" />
            <stop offset="1" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <path ref={pathRef} className="route-path" d={path} />
      </svg>
      <span ref={planetRef} className="route-planet" aria-hidden="true" />
      {processSteps.map((step, i) => (
        <article
          className={`route-step ${i % 2 ? "route-step-right" : "route-step-left"}`}
          key={step.title}
        >
          <div className="route-node">
            <div className="route-node-face">
              <svg
                className="route-node-mark"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="24" cy="24" r="13" />
                <circle cx="24" cy="24" r="6" />
                <path d="M24 4v5M24 39v5M4 24h5M39 24h5" />
              </svg>
            </div>
          </div>
          <div className="route-copy">
            <div className="route-copy-inner">
              <span className="route-copy-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{full ? step.body : step.preview}</p>
              {full && (
                <div className="route-gets">
                  <span>What you get</span>
                  <ul>
                    {step.gets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
export function ProcessPreview() {
  return (
    <section className="section-pad process-section">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>04 / Process</Eyebrow>
            <h2>
              From loose parts
              <br />
              <em>to live product.</em>
            </h2>
          </div>
          <p>
            Every stage has a clear handoff, a useful next step and a reason to
            exist.
          </p>
        </div>
        <ProcessRoute />
        <Button to="/process" variant="text">
          See the full process
        </Button>
      </div>
    </section>
  );
}
const whyReasons = [
  [
    "Direct access to the builder",
    "Ask the technical question and get an answer from the person solving it.",
    "link",
  ],
  [
    "Clean and scalable code",
    "Readable structure now means fewer expensive surprises later.",
    "cubes",
  ],
  [
    "Honest timelines",
    "Plans are clear, assumptions are visible and updates arrive before you chase them.",
    "route",
  ],
  [
    "Design + development under one roof",
    "The visual system and the implementation share one conversation.",
    "blend",
  ],
  [
    "Post-launch support",
    "The launch is not the finish line. Keep the product healthy and useful.",
    "shield",
  ],
  [
    "Fast communication",
    "Small updates, fast replies and a clear next action keep things moving.",
    "chat",
  ],
] as const;
const reasonIcons = {
  link: FaHandshake,
  cubes: FaCode,
  route: FaCalendarCheck,
  blend: FaLayerGroup,
  shield: FaHeadset,
  chat: FaBolt,
} as const;
export function ReasonIcon({
  kind,
  fullTier,
}: {
  kind: string;
  fullTier: boolean;
}) {
  const Icon = reasonIcons[kind as keyof typeof reasonIcons] || FaBolt;
  const onPointerMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (!fullTier || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--icon-x",
      `${((event.clientX - rect.left) / rect.width - 0.5) * 3}px`,
    );
    event.currentTarget.style.setProperty(
      "--icon-y",
      `${((event.clientY - rect.top) / rect.height - 0.5) * 3}px`,
    );
  };
  const reset = (event: React.PointerEvent<HTMLSpanElement>) => {
    event.currentTarget.style.setProperty("--icon-x", "0px");
    event.currentTarget.style.setProperty("--icon-y", "0px");
  };
  return (
    <span
      className="reason-icon-tile"
      aria-hidden="true"
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      <Icon className="reason-icon" focusable="false" />
    </span>
  );
}
export function WhyUsLiteGraphic() {
  return (
    <svg
      className="why-object-lite"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="why-object-lite-gradient"
          x1="10"
          y1="10"
          x2="110"
          y2="110"
        >
          <stop stopColor="#5b5ef4" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <path
        d="m60 10 37 22v44L60 98 23 76V32L60 10Z"
        stroke="url(#why-object-lite-gradient)"
        strokeWidth="1.5"
      />
      <path
        d="m60 10 0 44 37 22M60 54 23 76M23 32l37 22 37-22"
        stroke="url(#why-object-lite-gradient)"
        strokeWidth="1.5"
      />
      <circle cx="60" cy="54" r="5" fill="#7c3aed" />
    </svg>
  );
}
export function WhySection({ full = false }: { full?: boolean }) {
  const Heading = full ? "h1" : "h2";
  const gridRef = useRef<HTMLDivElement>(null);
  const device = useDeviceCapabilities();
  const fullTier = !device.lite && !device.reducedMotion;
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cells = Array.from(grid.querySelectorAll<HTMLElement>(".why-reason"));
    if (device.reducedMotion || !("IntersectionObserver" in window)) {
      cells.forEach((cell) => cell.classList.add("is-in-view"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in-view");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.18, rootMargin: "0px 0px -5% 0px" },
    );
    cells.forEach((cell) => observer.observe(cell));
    return () => observer.disconnect();
  }, [device.reducedMotion]);
  return (
    <section
      className={`section-pad why-editorial ${full ? "why-editorial-full" : ""}`}
    >
      <div className="container">
        <div className="why-scene-stage">
          <div className="why-editorial-head">
            {full && <span className="why-breadcrumb">/HOME</span>}
            <div className="why-editorial-title">
              <Eyebrow>
                {full ? "Why Symplyn / The difference" : "02 / Why Symplyn"}
              </Eyebrow>
              <Heading
                className="why-editorial-heading"
                aria-label={full ? "A sharper way to build." : undefined}
              >
                {full ? (
                  <MaskedHeadline
                    lines={[<>A sharper way</>, <em>to build.</em>]}
                  />
                ) : (
                  <>
                    A sharper way
                    <br />
                    <em>to build.</em>
                  </>
                )}
              </Heading>
            </div>
            <div className="why-editorial-side">
              <p>
                {full
                  ? "No layers of account management between you and the person making the thing. Just clear thinking, solid craft and a working relationship that stays human."
                  : "Clean code, clear communication, and a partner who stays close to the work."}
              </p>
              <Link to="/start-project" className="why-start-pill">
                <span>Start a Project</span>
                <span className="why-start-arrow">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>
            {full && (
              <div className="why-hero-object">
                {fullTier ? (
                  <Suspense fallback={<WhyUsLiteGraphic />}>
                    <WhyUsObject />
                  </Suspense>
                ) : (
                  <WhyUsLiteGraphic />
                )}
              </div>
            )}
          </div>
        </div>
        <div className="why-reason-grid" ref={gridRef}>
          {whyReasons.map(([title, body, kind], i) => (
            <article className="why-reason" key={title}>
              <span className="why-reason-index">
                {String(i + 1).padStart(3, "0")}
              </span>
              <ReasonIcon kind={kind} fullTier={fullTier} />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        {full && <Stats animate />}
        {!full && (
          <Button to="/why-us" variant="dark">
            Why work with us
          </Button>
        )}
      </div>
    </section>
  );
}
export function ProjectArt({
  kind,
  project,
  scrollShot = false,
}: {
  kind?: string;
  project?: Project;
  scrollShot?: boolean;
}) {
  const shotRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const image = shotRef.current;
    const frame = frameRef.current;

    if (!scrollShot || !image || !frame) return;

    const update = () => {
      const rect = frame.getBoundingClientRect();

      const progress = Math.min(
        1,
        Math.max(
          0,
          (window.innerHeight - rect.top) /
            (window.innerHeight + rect.height),
        ),
      );

      const travel = Math.max(
        0,
        image.getBoundingClientRect().height -
          (frame.clientHeight - 27),
      );

      image.style.setProperty("--case-travel", `${travel}px`);
      image.style.setProperty(
        "--case-offset",
        `${travel * progress}px`,
      );
    };

    update();

    image.addEventListener("load", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      image.removeEventListener("load", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [project?.screenshot, project?.siteUrl, scrollShot]);

  /* Mobile application project posters */
  if (project?.screenshot && !project.siteUrl) {
    return (
      <div className={`project-art app-poster-art art-${project.art}`}>
        <img
          className="app-project-poster"
          src={project.screenshot}
          alt={`${project.title} project cover`}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  /* Website project screenshots */
  if (project?.screenshot) {
    return (
      <div className={`project-art live-art art-${project.art}`}>
        <div className="browser-frame" ref={frameRef}>
          <div className="browser-toolbar">
            <span className="browser-dots">
              <i />
              <i />
              <i />
            </span>

            <span>
              {project.siteUrl?.replace("https://", "").replace("/", "")}
            </span>
          </div>

          <img
            ref={scrollShot ? shotRef : undefined}
            className={
              scrollShot ? "case-scroll-shot" : "project-static-shot"
            }
            src={project.screenshot}
            alt={`${project.title} live website screenshot`}
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    );
  }

  /* Fallback artwork for projects without images */
  const artKind = kind || project?.art || "default";

  return (
    <div className={`project-art art-${artKind}`}>
      <span className="art-window" />
      <span className="art-line" />
      <span className="art-chip" />
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link to={`/work/${project.slug}`} className="project-card">
      <div className="project-card-media">
        <span className="project-card-preview">
          <ProjectArt project={project} />
        </span>
      </div>
      <div className="project-meta">
        <span className="project-tech-label">
          {project.category} / {project.tech.slice(0, 2).join(" / ")}
        </span>
        <span className="project-arrow">
          <ArrowUpRight size={15} />
        </span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.type}</p>
    </Link>
  );
}
export function WorkPreview() {
  return (
    <section className="section-pad work-preview">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>05 / Selected work</Eyebrow>
            <h2>
              Proof in the
              <br />
              <em>product.</em>
            </h2>
          </div>
          <p>
            Real shipped work, described with real constraints and outcomes.
          </p>
        </div>
        <div className="project-grid featured">
          {selectedProjects.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
        </div>
        <Button to="/work" variant="text">
          View all work
        </Button>
      </div>
    </section>
  );
}

export function Stats({ animate = false }: { animate?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const device = useDeviceCapabilities();
  const [progress, setProgress] = useState(
    !animate || device.lite || device.reducedMotion ? 1 : 0,
  );
  useEffect(() => {
    const section = sectionRef.current;
    if (!animate || !section || device.lite || device.reducedMotion) {
      setProgress(1);
      return;
    }
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / 1100);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          frame = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [animate, device.lite, device.reducedMotion]);
  const done = progress >= 1;
  const stats = [
    [done ? "2+" : `${Math.floor(progress * 2)}+`, "years experience"],
    [done ? "6–7" : `${Math.floor(progress * 6)}–7`, "live client apps"],
    [
      `${Math.round(progress * 1000).toLocaleString()}+`,
      "active users across shipped apps",
    ],
    [
      done ? "<2s" : `${(progress * 2).toFixed(1)}s`,
      "real-time sync in production",
    ],
  ];
  return (
    <section ref={sectionRef} className="stats-section">
      <div className="container stats-grid">
        {stats.map(([value, label]) => (
          <div className="stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
export function FaqPreview() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section-pad faq-preview">
      <div className="container split-grid">
        <div>
          <Eyebrow>06 / Good questions</Eyebrow>
          <h2>
            Wondering if
            <br />
            <em>we fit?</em>
          </h2>
          <p className="lede">
            Start with the practical answers. Then send the question that is
            specific to your project.
          </p>
          <Button to="/faq" variant="text">
            Read the FAQ
          </Button>
        </div>
        <div className="faq-list">
          {faqs.slice(0, 4).map(([q, a], i) => (
            <Accordion
              key={q}
              id={`home-faq-${i}`}
              index={`0${i + 1}`}
              title={q}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            >
              {a}
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FinalCta() {
  return (
    <section className="final-cta">
      <div className="container final-inner">
        <Eyebrow inverse>One last thing</Eyebrow>
        <h2>
          Have an idea or
          <br />
          <em>need a solution?</em>
        </h2>
        <p>Bring the rough version. We'll formulate the right next step.</p>
        <div className="hero-actions">
          <Button to="/start-project">Start a Project</Button>
          <Button to={contact.whatsapp} variant="ghost" external>
            WhatsApp Me
          </Button>
        </div>
      </div>
    </section>
  );
}

export function AboutStatement() {
  const ref = useRef<HTMLElement>(null);
  const device = useDeviceCapabilities();
  const canTrack =
    !device.lite &&
    !device.reducedMotion &&
    !device.coarsePointer &&
    typeof window !== "undefined" &&
    window.innerWidth >= 768 &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  useEffect(() => {
    const root = ref.current;
    if (!root || !canTrack) return;
    let frame = 0;
    let visible = false;
    let running = false;
    let hasPointer = false;
    let currentX = root.clientWidth * 0.5;
    let currentY = root.clientHeight * 0.5;
    let targetX = currentX;
    let targetY = currentY;
    const updatePointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const bounds = root.getBoundingClientRect();
      hasPointer = true;
      targetX = Math.max(
        0,
        Math.min(bounds.width, event.clientX - bounds.left),
      );
      targetY = Math.max(
        0,
        Math.min(bounds.height, event.clientY - bounds.top),
      );
    };
    const leave = () => {
      hasPointer = false;
    };
    const tick = (now: number) => {
      if (!running || document.hidden || !visible) {
        running = false;
        frame = 0;
        return;
      }
      if (!hasPointer) {
        targetX = root.clientWidth * (0.5 + Math.sin(now * 0.000075) * 0.24);
        targetY = root.clientHeight * (0.5 + Math.cos(now * 0.000061) * 0.18);
      }
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      root.style.setProperty("--mx", `${currentX.toFixed(1)}px`);
      root.style.setProperty("--my", `${currentY.toFixed(1)}px`);
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!running && visible && !document.hidden) {
        running = true;
        frame = requestAnimationFrame(tick);
      }
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        visible ? start() : pause();
      },
      { rootMargin: "80px" },
    );
    observer.observe(root);
    root.addEventListener("pointermove", updatePointer, { passive: true });
    root.addEventListener("pointerleave", leave, { passive: true });
    const onVisibility = () => (document.hidden ? pause() : start());
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      pause();
      observer.disconnect();
      root.removeEventListener("pointermove", updatePointer);
      root.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", onVisibility);
      root.style.removeProperty("--mx");
      root.style.removeProperty("--my");
    };
  }, [canTrack]);
  const statement =
    "Symplyn is led by Parv Mer, a Flutter and full-stack developer and designer building useful digital products from Rajkot, Gujarat.";
  return (
    <section
      className={`section-pad about-statement lum-section ${canTrack ? "lum-motion" : "lum-static"}`}
      ref={ref}
    >
      <div className="container">
        <Eyebrow>About / The person behind the work</Eyebrow>
        <p className="lum-statement" data-reveal="off">
          {statement}
        </p>
      </div>
    </section>
  );
}
export function AboutTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const device = useDeviceCapabilities();
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (device.lite || device.reducedMotion) {
      root.style.setProperty("--timeline-progress", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = root.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(
            1,
            (window.innerHeight * 0.8 - rect.top) /
              (rect.height + window.innerHeight * 0.45),
          ),
        );
        root.style.setProperty("--timeline-progress", String(progress));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [device.lite, device.reducedMotion]);
  return (
    <div className="fact-timeline" ref={ref}>
      <div>
        <b>2022–2025</b>
        <span>BCA · Atmiya University, Rajkot</span>
      </div>
      <div>
        <b>Oct 2025–Feb 2026</b>
        <span>Flutter developer internship</span>
      </div>
      <div>
        <b>2025–2027</b>
        <span>MCA · JAIN University, Bangalore</span>
      </div>
      <div>
        <b>June 2026</b>
        <span>Supermedia creative agency work begins</span>
      </div>
    </div>
  );
}
export function SkillMarquees() {
  const device = useDeviceCapabilities();
  const groups = [
    ["Mobile", "Flutter", "Dart", "Firebase", "SQLite"],
    ["Web", "React.js", "TypeScript", "Node.js", "Tailwind"],
    ["Backend", "REST APIs", "Supabase", "Clean Architecture"],
    ["Design", "Figma", "Material Design 3"],
    ["Tools", "GitHub Actions", "Postman", "Canva"],
  ];
  const first = groups.slice(0, 3),
    second = groups.slice(3);
  const row = (items: string[][], direction: string, key: string) => (
    <div className={`skill-marquee ${direction}`}>
      <div className="skill-marquee-track">
        {[...items, ...items].map((group, i) => (
          <span key={`${key}-${i}`}>
            <b>{group[0]}</b>
            {group.slice(1).map((item) => (
              <i key={item}>{item}</i>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div
      className={`skill-marquees ${device.lite || device.reducedMotion ? "is-static" : "is-full"}`}
    >
      {row(first, "move-left", "one")}
      {row(second, "move-right", "two")}
    </div>
  );
}
export function About() {
  usePageMeta("About");
  return (
    <>
      <PageHero
        visual={<AboutHeroVisual />}
        className="about-page-hero"
        eyebrow="About / The builder"
        title="Product thinking,"
        accent="practical shipping."
        body="Symplyn is led by Parv Mer, a Flutter and full-stack developer and designer building useful digital products from Rajkot, Gujarat."
      />
      <AboutStatement />
      <section className="section-pad about-timeline">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>Timeline / The facts</Eyebrow>
              <h2>
                A foundation that
                <br />
                <em>keeps moving.</em>
              </h2>
            </div>
            <p>
              Education, early production experience and current agency work,
              shown without the filler.
            </p>
          </div>
          <AboutTimeline />
        </div>
      </section>
      <section className="section-pad light-lavender">
        <div className="container skills-layout about-skills">
          <div>
            <Eyebrow>Stack + education</Eyebrow>
            <h2>
              Built to be
              <br />
              <em>understood.</em>
            </h2>
          </div>
          <div className="skill-groups">
            <SkillMarquees />
          </div>
        </div>
      </section>
      <PlatformSection />
      <Stats animate />
      <FinalCta />
    </>
  );
}

export function WhyUs() {
  usePageMeta("Why Symplyn");
  return (
    <>
      <WhySection full />
      <section className="dark-quote">
        <div className="container">
          <p>
            “The best project conversations are the ones where the rough idea
            can get better in public.”
          </p>
          <span>- Symplyn working principle</span>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
export function Process() {
  usePageMeta("Process");
  return (
    <>
      <PageHero
        visual={<ProcessHeroVisual />}
        object="process"
        eyebrow="Process / No mystery steps"
        title="Make the next step"
        accent="obvious."
        body="A simple five-part rhythm designed to keep the work clear, collaborative and moving. Timelines depend on scope."
      />
      <section className="section-pad timeline-section">
        <div className="container">
          <ProcessRoute full />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
export function ServicesShowcase({ fullTier }: { fullTier: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    const root = trackRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const panels = Array.from(
      root.querySelectorAll<HTMLElement>(".service-panel"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - window.innerHeight / 2) -
              Math.abs(b.boundingClientRect.top - window.innerHeight / 2),
          )[0];
        if (current)
          setActiveIndex(panels.indexOf(current.target as HTMLElement));
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );
    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);
  return (
    <section
      className={`service-showcase service-showcase-static ${fullTier ? "service-showcase-full" : "service-showcase-lite"}`}
    >
      <div className="container service-showcase-head">
        <Eyebrow>Services / The full system</Eyebrow>
        <p>
          One clear panel for each part of the work. Choose a service to see its
          scope.
        </p>
      </div>
      <div className="service-track-window" ref={trackRef}>
        <div className="service-panels">
          {services.map((service) => (
            <article
              id={`service-panel-${service.slug}`}
              className="service-panel"
              key={service.slug}
            >
              <div className="service-panel-copy">
                <span className="service-panel-number">
                  {service.number} / 09
                </span>
                <h2>{service.title}</h2>
                <p>{service.short}</p>
                <Button to={`/services/${service.slug}`} variant="text">
                  Explore this service
                </Button>
              </div>
              <ServiceIllustration
                kind={service.object}
                interactive={fullTier}
              />
            </article>
          ))}
        </div>
        <div
          className="service-progress"
          role="group"
          aria-label="Service section progress"
        >
          {services.map((service, index) => (
            <a
              href={`#service-panel-${service.slug}`}
              className={activeIndex === index ? "active" : ""}
              aria-current={activeIndex === index ? "location" : undefined}
              aria-label={`Service ${index + 1}: ${service.title}`}
              key={service.slug}
            >
              {service.number}
            </a>
          ))}
        </div>
      </div>
      <div className="container mini-process-strip">
        <Eyebrow>Next / Process</Eyebrow>
        <Link to="/process">
          Brief <ArrowRight size={15} /> Shape <ArrowRight size={15} /> Build{" "}
          <ArrowRight size={15} /> Launch
        </Link>
      </div>
    </section>
  );
}
export function Services() {
  usePageMeta("Services");
  const device = useDeviceCapabilities();
  const fullTier = !device.lite && !device.reducedMotion;
  return (
    <>
      <PageHero
        visual={<ServiceHeroTicker fullTier={fullTier} />}
        className="services-page-hero"
        eyebrow="Services / All IT-related work"
        title="The right mix of"
        accent="design and code."
        body="One studio for the system around the idea, from the first page to the software behind it and the support after launch."
      />
      <ServicesShowcase fullTier={fullTier} />
      <FinalCta />
    </>
  );
}

export function ServiceObject({ kind }: { kind: string }) {
  return (
    <div className={`service-object object-${kind}`}>
      <ServiceIllustration kind={kind} />
      <div className="object-label">{kind.toUpperCase()} / FORMULATED</div>
    </div>
  );
}
export function ServiceDetail() {
  const { slug: routeSlug } = useParams();
  const location = useLocation();
  const slug = routeSlug || location.pathname.split("/").filter(Boolean).pop();
  const service = services.find((item) => item.slug === slug) || services[0];
  const content = servicePageContent[service.slug];
  const [open, setOpen] = useState(0);
  const related = [
    ...services.slice(services.indexOf(service) + 1),
    ...services.slice(0, services.indexOf(service)),
  ].slice(0, 3);
  const deliverables = [
    ...service.deliverables.slice(0, 4),
    "Clear scope and review points",
    "Launch or handoff guidance",
  ];
  usePageMeta(service.title, false, service);
  return (
    <>
      <PageHero
        object={service.object}
        eyebrow={`${service.number} / Service`}
        title={service.title}
        accent="made useful."
        body={service.description}
      />
      <section
        className="section-pad service-copy"
        aria-labelledby="service-copy-title"
      >
        <div className="container service-copy-container">
          <Eyebrow>{service.title} / Guide</Eyebrow>
          <h2 id="service-copy-title" className="service-copy-intro">
            {content.h1}
          </h2>
          <p className="lede service-copy-lede">{content.intro}</p>
        </div>
      </section>
      <section className="section-pad light-lavender">
        <div className="container service-data-grid">
          <div className="service-data-item service-data-deliverables">
            <Eyebrow>What you get</Eyebrow>
            <h3>Useful from day one</h3>
            <ul className="check-list">
              {deliverables.map((item) => (
                <li key={item}>
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="service-data-item service-data-audience">
            <Eyebrow>Who it is for</Eyebrow>
            <h3>Where it helps</h3>
            <ul className="plain-list">
              {service.useCases.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="service-data-item service-data-tech">
            <Eyebrow>Tech we use</Eyebrow>
            <h3>Under the hood</h3>
            <div className="tech-stack">
              {service.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container split-grid">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2>
              Start with the
              <br />
              <em>real question.</em>
            </h2>
          </div>
          <div className="mini-process">
            {["Brief", "Shape", "Build", "Launch"].map((item, index) => (
              <div key={item}>
                <b>0{index + 1}</b>
                <span>{item}</span>
                <p>
                  {
                    [
                      "Understand what needs to change.",
                      "Choose the clearest path.",
                      "Make it dependable.",
                      "Put it in the hands of users.",
                    ][index]
                  }
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad light-lavender service-faq">
        <div className="container narrow-content">
          <div className="section-head">
            <div>
              <Eyebrow>FAQ / This service</Eyebrow>
              <h2>
                Questions before
                <br />
                <em>the first step?</em>
              </h2>
            </div>
            <p>
              Simple answers first. Scope is always confirmed in a free quote.
            </p>
          </div>
          <div className="faq-page-list">
            {content.faqs.map((item, index) => (
              <Accordion
                key={item.question}
                id={`service-${service.slug}-${index}`}
                index={`0${index + 1}`}
                title={item.question}
                open={open === index}
                onToggle={() => setOpen(open === index ? -1 : index)}
                variant="page"
                icon="chevron"
              >
                {item.answer}
              </Accordion>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad related-services">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>Keep exploring</Eyebrow>
              <h2>
                Related <em>services.</em>
              </h2>
            </div>
          </div>
          <div className="related-grid">
            {related.map((item) => (
              <Link
                className="related-card"
                to={`/services/${item.slug}`}
                key={item.slug}
              >
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.short}</p>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
export function WorkHeroCounter({ count }: { count: number }) {
  return (
    <div className="work-hero-counter" aria-live="polite">
      <strong>{String(count).padStart(2, "0")}</strong>
      <span>
        projects
        <br />
        selected
      </span>
    </div>
  );
}
export function Work() {
  usePageMeta("Work");
  const [filter, setFilter] = useState("All");
  const filters = [
    "All",
    "Web Development",
    "Mobile Apps",
    "ERP & CRM",
    "UI/UX",
    "AI Solutions",
  ];
  const visible =
    filter === "All"
      ? selectedProjects
      : selectedProjects.filter((project) => project.category === filter);
  const device = useDeviceCapabilities();
  const fullTier = !device.lite && !device.reducedMotion;
  const renderProject = (project: Project) => <ProjectCard project={project} />;
  return (
    <>
      <PageHero
        visual={<WorkHeroCounter count={visible.length} />}
        eyebrow="Work / Real shipped things"
        title="A few things we"
        accent="formulated."
        body="A selection of apps, websites and product work. No invented clients, no inflated case studies, just the work and what it solved."
      />
      <section className="section-pad work-index">
        <div className="container">
          <h2 className="sr-only">Project gallery</h2>
          <div
            className="filter-row work-filter-row"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map((item) => (
              <button
                key={item}
                className={filter === item ? "filter active" : "filter"}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
              </button>
            ))}
          </div>
          {fullTier ? (
            <Suspense
              fallback={
                <div className="project-grid">
                  {visible.map((project) => (
                    <div className="project-grid-item" key={project.slug}>
                      <ProjectCard project={project} />
                    </div>
                  ))}
                </div>
              }
            >
              <FullMotionGrid
                projects={visible}
                renderProject={renderProject}
                reducedMotion={device.reducedMotion}
              />
            </Suspense>
          ) : (
            <div className="project-grid">
              {visible.map((project) => (
                <div className="project-grid-item" key={project.slug}>
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
export function CaseStudy() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug) || projects[0];
  const liveSite = Boolean(project.siteUrl);
  const index = Math.max(
    0,
    projects.findIndex((item) => item.slug === project.slug),
  );
  const nextProject = projects[(index + 1) % projects.length];
  const device = useDeviceCapabilities();
  const fullTier = !device.lite && !device.reducedMotion;
  usePageMeta(
    `${project.title} | Symplyn`,
    false,
    undefined,
    project.description,
  );
  return (
    <div className={`case-study ${liveSite ? `case-${project.art}` : ""}`}>
      <PageHero
        visual={<CaseStudyHeroVisual project={project} />}
        eyebrow={`${project.category} / Case study`}
        title={project.title}
        subtitle={`${project.type}.`}
        body={project.description}
      />
      <section className="section-pad case-hero">
        <div className="container">
          <ProjectArt
            project={project}
            kind={project.art}
            scrollShot={Boolean(project.screenshot && fullTier)}
          />
          <div className="case-facts-strip">
            <div>
              <span>Category</span>
              <strong>{project.category}</strong>
            </div>
            <div>
              <span>Tech</span>
              <div className="tech-stack">
                {project.tech.map((item) => (
                  <i key={item}>{item}</i>
                ))}
              </div>
            </div>
            <div>
              <span>Result</span>
              <strong>{project.result}</strong>
            </div>
            <div>
              <span>Links</span>
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                {liveSite ? "Visit live site" : "Open project"}{" "}
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container case-copy">
          <div>
            <Eyebrow>{liveSite ? "About the client" : "The brief"}</Eyebrow>
            <h2>
              {liveSite ? (
                <>
                  Built around
                  <br />
                  <em>the application.</em>
                </>
              ) : (
                <>
                  Make the problem
                  <br />
                  <em>feel smaller.</em>
                </>
              )}
            </h2>
          </div>
          <div>
            <p className="lede">
              {liveSite ? project.about : project.description}
            </p>
            {liveSite ? (
              <>
                <Eyebrow>What the site covers</Eyebrow>
                <ul className="plain-list case-cover-list">
                  {project.covers?.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p>
                Symplyn shaped the product around a clear user path, a reliable
                technical base and the details that make the experience feel
                considered rather than assembled.
              </p>
            )}
            {project.link.startsWith("http") && (
              <a
                className="button button-text case-link"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {liveSite ? (
                  <ExternalLink size={16} />
                ) : project.link.includes("github.com") ? (
                  <BrandIcon brand="GitHub" size={16} />
                ) : (
                  <ExternalLink size={16} />
                )}
                {liveSite ? "Visit live site" : "Open project link"}
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </section>
      <section className="section-pad case-next-section">
        <div className="container">
          <Link className="case-next-card" to={`/work/${nextProject.slug}`}>
            <span>Next project / {nextProject.category}</span>
            <h2>{nextProject.title}</h2>
            <p>{nextProject.type}</p>
            <b>
              Open case study <ArrowUpRight size={18} />
            </b>
          </Link>
        </div>
      </section>
      <FinalCta />
    </div>
  );
}

type FieldErrors = Record<string, string>;
export function FormField({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  value,
  onChange,
  error,
  onBlur,
  onFocus,
  maxLength,
  autoComplete,
  describedBy,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  onBlur?: () => void;
  onFocus?: () => void;
  maxLength?: number;
  autoComplete?: string;
  describedBy?: string;
}) {
  const errorId = `${name}-error`;
  return (
    <label className="form-field">
      <span>
        {label}
        {required && " *"}
      </span>
      {type === "textarea" ? (
        <textarea
          data-reveal="off"
          name={name}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          rows={5}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : describedBy}
        />
      ) : (
        <input
          data-reveal="off"
          name={name}
          type={type}
          inputMode={
            type === "email"
              ? "email"
              : type === "tel"
                ? "tel"
                : type === "url"
                  ? "url"
                  : "text"
          }
          autoComplete={autoComplete}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : describedBy}
        />
      )}
      {error && (
        <small id={errorId} className="form-error" aria-live="polite">
          {error}
        </small>
      )}
    </label>
  );
}
export function Honeypot({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      className="form-honeypot"
      aria-hidden="true"
      tabIndex={-1}
      autoComplete="off"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      name="website_url"
    />
  );
}
export function fieldErrors(
  values: {
    name: string;
    email: string;
    subject: string;
    message: string;
    phone?: string;
    url?: string;
  },
  project = false,
): FieldErrors {
  const errors: FieldErrors = {};
  if (!validName(values.name))
    errors.name =
      "Use 2 to 80 letters, spaces, apostrophes, hyphens or periods. Line breaks are not allowed.";
  if (!validEmail(values.email))
    errors.email = "Enter a valid email address on one line.";
  if (!validSingleLine(values.subject, 3, 120))
    errors.subject = "Use 3 to 120 characters on one line.";
  if (!validLength(values.message, 10, 2000))
    errors.message = "Use 10 to 2000 characters.";
  if (project && values.phone !== undefined && !validPhone(values.phone))
    errors.phone = "Enter a valid phone number, or leave this field blank.";
  if (project && values.url !== undefined && !validUrl(values.url))
    errors.url =
      "Enter a complete http or https URL, or leave this field blank.";
  return errors;
}
async function submitLead({
  name,
  email,
  subject,
  message,
  formType,
  page,
  captchaToken,
}: {
  name: string;
  email: string;
  subject: string;
  message: string;
  formType: "general" | "project";
  page: string;
  captchaToken?: string;
}) {
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  if (!publicKey || !serviceId || !templateId)
    throw new Error("not-configured");
  const params = {
    from_name: name,
    from_email: email,
    user_name: name,
    user_email: email,
    reply_to: email,
    subject,
    message,
    form_type: formType,
    page,
    submitted_at: new Date().toISOString(),
    ...(captchaToken ? { "g-recaptcha-response": captchaToken } : {}),
  };
  const { default: emailjs } = await import("@emailjs/browser");
  const response = await emailjs.send(serviceId, templateId, params, {
    publicKey,
  });
  if (response.status !== 200) throw new Error("send-failed");
  recordSend();
  return response;
}

type RecaptchaApi = {
  ready: (callback: () => void) => void;
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
      theme: "light" | "dark";
    },
  ) => number;
  reset: (widgetId?: number) => void;
};
declare global {
  interface Window {
    grecaptcha?: RecaptchaApi;
  }
}
let recaptchaScriptPromise: Promise<void> | undefined;
export function loadRecaptchaScript() {
  if (window.grecaptcha) return Promise.resolve();
  if (!recaptchaScriptPromise)
    recaptchaScriptPromise = new Promise((resolve, reject) => {
      const existing = document.getElementById(
        "symplyn-recaptcha-api",
      ) as HTMLScriptElement | null;
      const script = existing || document.createElement("script");
      script.id = "symplyn-recaptcha-api";
      script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("captcha-load-failed"));
      if (!existing) document.head.appendChild(script);
    });
  return recaptchaScriptPromise;
}
export function CaptchaField({
  onToken,
}: {
  onToken: (token: string) => void;
}) {
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined;
  const hostRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!siteKey || !hostRef.current) return;
    let cancelled = false;
    let widgetId: number | undefined;
    loadRecaptchaScript()
      .then(() =>
        window.grecaptcha?.ready(() => {
          if (cancelled || !hostRef.current || !window.grecaptcha) return;
          widgetId = window.grecaptcha.render(hostRef.current, {
            sitekey: siteKey,
            theme: "light",
            callback: onToken,
            "expired-callback": () => onToken(""),
            "error-callback": () => {
              onToken("");
              setError(true);
            },
          });
        }),
      )
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
      if (widgetId !== undefined) window.grecaptcha?.reset(widgetId);
      onToken("");
    };
  }, [siteKey, onToken]);
  if (!siteKey) return null;
  return (
    <div className="recaptcha-field">
      <div ref={hostRef} />
      {error && (
        <p className="form-error" role="alert">
          The verification could not load. Check your connection and try again.
        </p>
      )}
    </div>
  );
}

export function SendStatus({
  status,
  onRetry,
}: {
  status: "idle" | "sending" | "sent" | "error";
  onRetry: () => void;
}) {
  if (status !== "error") return null;
  return (
    <div className="form-error" role="alert">
      We could not send that right now. Please try again, email{" "}
      <a href={`mailto:${contact.email}`}>{contact.email}</a>, or{" "}
      <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
        message on WhatsApp
      </a>
      .{" "}
      <button type="button" className="button button-text" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}
export function FormSuccessPanel({
  active,
  onReset,
  className = "",
}: {
  active: boolean;
  onReset: () => void;
  className?: string;
}) {
  return (
    <div
      className={`form-success-panel ${active ? "is-active" : ""} ${className}`}
      role={active ? "status" : undefined}
      aria-live={active ? "polite" : undefined}
      aria-hidden={!active}
      inert={!active}
    >
      <div className="success-mark" aria-hidden="true">
        <span className="success-ripple" />
        <span className="success-ripple success-ripple-late" />
        <span className="success-check">
          <Check size={34} />
        </span>
        <span className="success-particles">
          {Array.from({ length: 14 }, (_, index) => (
            <i key={index} />
          ))}
        </span>
      </div>
      <div className="success-copy">
        <h3>
          <span className="success-heading-mask">
            <span className="success-word">Message</span>{" "}
            <span className="success-word">sent.</span>
          </span>
        </h3>
        <p>I usually reply within one working day.</p>
        <div className="success-actions">
          <button
            className="button button-text"
            type="button"
            onClick={onReset}
          >
            Send another message <ArrowRight size={15} />
          </button>
          <a
            className="button button-ghost"
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
type OrbitInteraction = "idle" | "focus" | "typing" | "invalid" | "success";
export function ContactOrbit({
  interaction: _interaction,
}: {
  interaction: OrbitInteraction;
}) {
  return (
    <div
      className="contact-orbit"
      aria-label="Contact orbit responds to form interaction"
    >
      <AdaptiveOrbit theme="light-page" interactive={false} />
    </div>
  );
}
export function ContactForm({
  project = false,
  onInteraction,
}: {
  project?: boolean;
  onInteraction?: (state: OrbitInteraction) => void;
}) {
  const location = useLocation();
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: project ? "New project enquiry" : "",
    message: "",
    phone: "",
    url: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [captchaToken, setCaptchaToken] = useState("");
  const captchaEnabled = Boolean(import.meta.env.VITE_RECAPTCHA_SITE_KEY);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [honeypot, setHoneypot] = useState("");
  const appeared = useRef(Date.now());
  const resetForm = () => {
    setStatus("idle");
    setTouched({});
    setCaptchaToken("");
    setHoneypot("");
    setValues({
      name: "",
      email: "",
      subject: project ? "New project enquiry" : "",
      message: "",
      phone: "",
      url: "",
    });
    onInteraction?.("idle");
  };
  const set = (key: keyof typeof values) => (value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (value.trim()) onInteraction?.("typing");
  };
  const errors = fieldErrors(values, project);
  const [rateMessage, setRateMessage] = useState(() =>
    typeof document !== "undefined" &&
    document.documentElement.dataset.prerendered === "true"
      ? ""
      : getRateMessage(),
  );
  useEffect(() => {
  setRateMessage(getRateMessage())

  if (!project) return

  const interval = window.setInterval(() => {
    setRateMessage(getRateMessage())
  }, 1000)

  return () => window.clearInterval(interval)
}, [project]);
  const blocked = Boolean(rateMessage) || linkCount(values.message) > 3;
  const valid =
    Object.keys(errors).length === 0 &&
    !blocked &&
    !honeypot &&
    (!captchaEnabled || Boolean(captchaToken));
  const onFocus = () => onInteraction?.("focus");
  const blur = (key: keyof typeof values) => () => {
    setTouched((current) => ({ ...current, [key]: true }));
    if (errors[key]) onInteraction?.("invalid");
  };
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const currentErrors = fieldErrors(values, project);
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
      ...(project ? { phone: true, url: true } : {}),
    });
    if (honeypot) {
      setStatus("sent");
      onInteraction?.("success");
      return;
    }
    if (
      Object.keys(currentErrors).length ||
      Date.now() - appeared.current < 2500 ||
      blocked
    ) {
      onInteraction?.("invalid");
      if (Date.now() - appeared.current < 2500) setStatus("error");
      return;
    }
    setStatus("sending");
    onInteraction?.("typing");
    const projectContext = project
      ? [
          values.phone && `Phone: ${cleanText(values.phone)}`,
          values.url && `Website: ${cleanText(values.url)}`,
        ]
          .filter(Boolean)
          .join("\n")
      : "";
    const message = [cleanMessage(values.message), projectContext]
      .filter(Boolean)
      .join("\n\n");
    try {
      await submitLead({
        name: cleanText(values.name),
        email: cleanText(values.email).toLowerCase(),
        subject: cleanText(values.subject || "General enquiry"),
        message,
        formType: project ? "project" : "general",
        page: location.pathname,
        captchaToken,
      });
      setStatus("sent");
      onInteraction?.("success");
      setCaptchaToken("");
      setValues({
        name: "",
        email: "",
        subject: project ? "New project enquiry" : "",
        message: "",
        phone: "",
        url: "",
      });
    } catch {
      setStatus("error");
      onInteraction?.("invalid");
    }
  };
  return (
    <div
      className={`contact-success-stage ${status === "sent" ? "is-sent" : ""}`}
    >
      <form
        className="lead-form"
        noValidate
        onSubmit={submit}
        aria-hidden={status === "sent"}
        inert={status === "sent"}
      >
        <Honeypot value={honeypot} onChange={setHoneypot} />
        <FormField
          label="Your name"
          name="from_name"
          autoComplete="name"
          maxLength={80}
          placeholder="Parv, founder, team…"
          required
          value={values.name}
          error={touched.name && values.name.trim() ? errors.name : ""}
          onFocus={onFocus}
          onBlur={blur("name")}
          onChange={set("name")}
        />
        <FormField
          label="Email address"
          name="from_email"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder="you@company.com"
          required
          value={values.email}
          error={touched.email && values.email.trim() ? errors.email : ""}
          onFocus={onFocus}
          onBlur={blur("email")}
          onChange={set("email")}
        />
        <FormField
          label={project ? "What are you building?" : "Subject"}
          name="subject"
          maxLength={120}
          placeholder={project ? "A mobile app for…" : "Quick question about…"}
          required
          value={values.subject}
          error={touched.subject && values.subject.trim() ? errors.subject : ""}
          onFocus={onFocus}
          onBlur={blur("subject")}
          onChange={set("subject")}
        />
        {project && (
          <>
            <FormField
              label="Phone (optional)"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={20}
              value={values.phone}
              error={touched.phone && values.phone.trim() ? errors.phone : ""}
              onFocus={onFocus}
              onBlur={blur("phone")}
              onChange={set("phone")}
            />
            <FormField
              label="Website or product URL (optional)"
              name="url"
              type="url"
              autoComplete="url"
              maxLength={200}
              placeholder="https://example.com"
              value={values.url}
              error={touched.url && values.url.trim() ? errors.url : ""}
              onFocus={onFocus}
              onBlur={blur("url")}
              onChange={set("url")}
            />
          </>
        )}
        <FormField
          label="Message"
          name="message"
          type="textarea"
          maxLength={2000}
          placeholder="Tell me what you have in mind, what is not working, or what you need next."
          required
          value={values.message}
          error={touched.message && values.message.trim() ? errors.message : ""}
          onFocus={onFocus}
          onBlur={blur("message")}
          onChange={set("message")}
        />
        <CaptchaField onToken={setCaptchaToken} />
        <div className="form-footer">
          <span id="lead-help">
            {!valid
              ? rateMessage ||
                (linkCount(values.message) > 3
                  ? "Please limit your message to three links."
                  : "Fill in all required fields to send")
              : ""}
          </span>
          <button
            className="button button-primary"
            type="submit"
            disabled={isSubmitDisabled(valid, status === "sending")}
            aria-describedby="lead-help"
          >
            {status === "sending" ? "Sending..." : "Send message"}
            <ArrowUpRight size={16} />
          </button>
        </div>
        <SendStatus status={status} onRetry={() => setStatus("idle")} />
      </form>
      <FormSuccessPanel active={status === "sent"} onReset={resetForm} />
    </div>
  );
}
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <span className="copy-control">
      <button className="copy-button" type="button" onClick={copy}>
        {copied ? "Copied" : `Copy ${label}`}
      </button>
      {copied && (
        <small className="copy-toast" role="status" aria-live="polite">
          Copied to clipboard
        </small>
      )}
    </span>
  );
}
export function LocalTimeChip() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date()),
      );
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="local-time-chip">
      <i /> Rajkot local time {time}
    </span>
  );
}
export function Contact() {
  usePageMeta("Contact");
  const [tab, setTab] = useState<"general" | "project">("general");
  const [interaction, setInteraction] = useState<OrbitInteraction>("idle");
  return (
    <>
      <PageHero
        visual={<ContactOrbit interaction={interaction} />}
        eyebrow="Contact / Say hello"
        title="Let's make the"
        accent="next step clear."
        body="Have a quick question or a product idea? Reach out through any channel. I respond fast and take every message seriously."
      />
      <section className="section-pad contact-section">
        <div className="container contact-grid">
          <div className="contact-sidebar">
            <LocalTimeChip />
            <div className="contact-cards">
              <div className="contact-link-row">
                <Mail />
                <a href={`mailto:${contact.email}`}>
                  <span>
                    Email<strong>{contact.email}</strong>
                  </span>
                  <ArrowUpRight />
                </a>
                <CopyButton value={contact.email} label="email" />
              </div>
              <div className="contact-link-row">
                <BrandIcon brand="WhatsApp" size={20} />
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    WhatsApp<strong>{contact.phone}</strong>
                  </span>
                  <ArrowUpRight />
                </a>
                <CopyButton value={contact.phone} label="phone" />
              </div>
              <a
                className="contact-link-row"
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <BrandIcon brand="GitHub" size={20} />
                <span>
                  GitHub<strong>github.com/Parvmer26</strong>
                </span>
                <ArrowUpRight />
              </a>
              <a
                className="contact-link-row"
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <BrandIcon brand="LinkedIn" size={20} />
                <span>
                  LinkedIn<strong>linkedin.com/in/parvmer26</strong>
                </span>
                <ArrowUpRight />
              </a>
              <a
                className="contact-link-row"
                href={contact.portfolio}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe size={20} />
                <span>
                  Portfolio<strong>parv-portfolio.symplyn.in</strong>
                </span>
                <ArrowUpRight />
              </a>
            </div>
            <div className="location-note">
              <MapPin size={16} />
              Rajkot, Gujarat, India
              <br />
              <span>Working worldwide</span>
            </div>
          </div>
          <div className="contact-form-card">
            <div className="form-tabs">
              <button
                type="button"
                className={tab === "general" ? "active" : ""}
                onClick={() => {
                  setTab("general");
                  setInteraction("idle");
                }}
              >
                General Inquiry
              </button>
              <button
                type="button"
                className={tab === "project" ? "active" : ""}
                onClick={() => {
                  setTab("project");
                  setInteraction("idle");
                }}
              >
                Start Your Project
              </button>
            </div>
            <ContactForm
              key={tab}
              project={tab === "project"}
              onInteraction={setInteraction}
            />
            <div className="contact-card-foot">
              <span>Prefer a quick chat?</span>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function StartProject() {
  const location = useLocation();
  usePageMeta("Start a Project");
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [captchaToken, setCaptchaToken] = useState("");
  const captchaEnabled = Boolean(import.meta.env.VITE_RECAPTCHA_SITE_KEY);
  const [honeypot, setHoneypot] = useState("");
  const [values, setValues] = useState({
    service: SERVICE_OPTIONS[0],
    goal: "",
    budget: BUDGET_OPTIONS[0],
    timeline: TIMELINE_OPTIONS[0],
    name: "",
    email: "",
    phone: "",
    url: "",
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const appeared = useRef(Date.now());
  const set = (key: keyof typeof values) => (value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
  };
  const goalError =
    values.goal.length && !validLength(values.goal, 10, 2000)
      ? "Use 10 to 2000 characters."
      : "";
  const identityErrors = {
    name: !validName(values.name) ? "Enter your name using one line." : "",
    email: !validEmail(values.email)
      ? "Enter a valid email address on one line."
      : "",
    phone: !validPhone(values.phone)
      ? "Enter a valid phone number, or leave this field blank."
      : "",
    url: !validUrl(values.url)
      ? "Enter a complete http or https URL, or leave this field blank."
      : "",
  };
  const stepValid =
    step === 0
      ? validChoice(values.service, SERVICE_OPTIONS) &&
        validLength(values.goal, 10, 2000)
      : step === 1
        ? validChoice(values.budget, BUDGET_OPTIONS) &&
          validChoice(values.timeline, TIMELINE_OPTIONS)
        : !identityErrors.name &&
          !identityErrors.email &&
          !identityErrors.phone &&
          !identityErrors.url &&
          !honeypot &&
          (!captchaEnabled || Boolean(captchaToken));
  const next = async (event: FormEvent) => {
    event.preventDefault();
    if (!stepValid) {
      setTouched({
        name: true,
        email: true,
        phone: true,
        url: true,
        goal: true,
      });
      return;
    }
    if (step < 2) {
      setStep(step + 1);
      return;
    }
    if (honeypot) {
      setDone(true);
      return;
    }
    if (Date.now() - appeared.current < 2500 || getRateMessage()) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const message = [
        `Service: ${cleanText(values.service)}`,
        `Goal: ${cleanMessage(values.goal)}`,
        `Budget: ${cleanText(values.budget)}`,
        `Timeline: ${cleanText(values.timeline)}`,
        values.phone && `Phone: ${cleanText(values.phone)}`,
        values.url && `Website: ${cleanText(values.url)}`,
      ]
        .filter(Boolean)
        .join("\n");
      await submitLead({
        name: cleanText(values.name),
        email: cleanText(values.email).toLowerCase(),
        subject: `New Project Brief: ${cleanText(values.service)} - ${cleanText(values.name)}`,
        message,
        formType: "project",
        page: location.pathname,
        captchaToken,
      });
      setDone(true);
    } catch {
      setStatus("error");
    }
  };
  const resetProject = () => {
    setDone(false);
    setStep(0);
    setStatus("idle");
    setCaptchaToken("");
    setHoneypot("");
    setTouched({});
    setValues({
      service: SERVICE_OPTIONS[0],
      goal: "",
      budget: BUDGET_OPTIONS[0],
      timeline: TIMELINE_OPTIONS[0],
      name: "",
      email: "",
      phone: "",
      url: "",
    });
  };
  return (
    <>
      <PageIntro
        eyebrow={
          done
            ? "Start a project / Sent"
            : `Start a project / Step ${step + 1} of 3`
        }
        title={done ? "The idea is now" : "Give the idea"}
        accent={done ? "in motion." : "some shape."}
        body={
          done
            ? "Thanks for sharing the first version. Parv will follow up with a clear next step."
            : "A short brief is enough. You can always add detail later."
        }
      />
      <section className="section-pad project-form-section">
        <div className="container brief-layout">
          <div className="brief-side">
            <BriefProgressVisual step={step} />
            <div className="step-dots">
              {[0, 1, 2].map((number) => (
                <span className={step >= number ? "active" : ""} key={number}>
                  {String(number + 1).padStart(2, "0")}
                </span>
              ))}
            </div>
          </div>
          <div className={`project-success-stage ${done ? "is-sent" : ""}`}>
            <form
              className="brief-form project-live-form"
              noValidate
              onSubmit={next}
              aria-hidden={done}
              inert={done}
            >
              <Honeypot value={honeypot} onChange={setHoneypot} />
              {step === 0 && (
                <>
                  <Eyebrow>First, the shape</Eyebrow>
                  <h2>
                    What are we
                    <br />
                    <em>formulating?</em>
                  </h2>
                  <label className="form-field">
                    <span>Service</span>
                    <select
                      data-reveal="off"
                      value={values.service}
                      onChange={(event) => set("service")(event.target.value)}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </label>
                  <FormField
                    label="What is the goal?"
                    name="goal"
                    type="textarea"
                    maxLength={2000}
                    autoComplete="off"
                    placeholder="A sentence or two about the product, audience or problem."
                    required
                    value={values.goal}
                    error={touched.goal && values.goal.trim() ? goalError : ""}
                    onBlur={() =>
                      setTouched((current) => ({ ...current, goal: true }))
                    }
                    onChange={set("goal")}
                  />
                </>
              )}
              {step === 1 && (
                <>
                  <Eyebrow>Then, the frame</Eyebrow>
                  <h2>
                    What does the
                    <br />
                    <em>context look like?</em>
                  </h2>
                  <label className="form-field">
                    <span>Budget range</span>
                    <select
                      data-reveal="off"
                      value={values.budget}
                      onChange={(event) => set("budget")(event.target.value)}
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </label>
                  <label className="form-field">
                    <span>Timeline</span>
                    <select
                      data-reveal="off"
                      value={values.timeline}
                      onChange={(event) => set("timeline")(event.target.value)}
                    >
                      {TIMELINE_OPTIONS.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </label>
                </>
              )}
              {step === 2 && (
                <>
                  <Eyebrow>Finally, the line</Eyebrow>
                  <h2>
                    Where should we
                    <br />
                    <em>send the next step?</em>
                  </h2>
                  <FormField
                    label="Your name"
                    name="from_name"
                    autoComplete="name"
                    maxLength={80}
                    required
                    value={values.name}
                    error={
                      touched.name && values.name.trim()
                        ? identityErrors.name
                        : ""
                    }
                    onBlur={() =>
                      setTouched((current) => ({ ...current, name: true }))
                    }
                    onChange={set("name")}
                  />
                  <FormField
                    label="Email address"
                    name="from_email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    value={values.email}
                    error={
                      touched.email && values.email.trim()
                        ? identityErrors.email
                        : ""
                    }
                    onBlur={() =>
                      setTouched((current) => ({ ...current, email: true }))
                    }
                    onChange={set("email")}
                  />
                  <FormField
                    label="Phone (optional)"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={20}
                    value={values.phone}
                    error={
                      touched.phone && values.phone.trim()
                        ? identityErrors.phone
                        : ""
                    }
                    onBlur={() =>
                      setTouched((current) => ({ ...current, phone: true }))
                    }
                    onChange={set("phone")}
                  />
                  <FormField
                    label="Website or product URL (optional)"
                    name="url"
                    type="url"
                    autoComplete="url"
                    maxLength={200}
                    placeholder="https://example.com"
                    value={values.url}
                    error={
                      touched.url && values.url.trim() ? identityErrors.url : ""
                    }
                    onBlur={() =>
                      setTouched((current) => ({ ...current, url: true }))
                    }
                    onChange={set("url")}
                  />
                  <CaptchaField onToken={setCaptchaToken} />
                </>
              )}
              <div className="brief-actions">
                <span className="form-help">
                  {isSubmitDisabled(stepValid, status === "sending")
                    ? "Fill in all required fields to send"
                    : ""}
                </span>
                {step > 0 && (
                  <button
                    className="button button-text"
                    type="button"
                    onClick={() => setStep(step - 1)}
                  >
                    <ChevronLeft size={16} /> Back
                  </button>
                )}
                <button
                  className="button button-primary"
                  type="submit"
                  disabled={isSubmitDisabled(stepValid, status === "sending")}
                >
                  {status === "sending"
                    ? "Sending..."
                    : step === 2
                      ? "Send brief"
                      : "Next step"}{" "}
                  <ArrowRight size={16} />
                </button>
              </div>
              {status === "error" && (
                <SendStatus status="error" onRetry={() => setStatus("idle")} />
              )}
            </form>
            <FormSuccessPanel
              active={done}
              onReset={resetProject}
              className="project-live-success"
            />
          </div>
        </div>
      </section>
    </>
  );
}
export function HighlightText({
  text,
  query,
}: {
  text: string;
  query: string;
}) {
  if (!query.trim()) return <>{text}</>;
  const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "ig"));
  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === query.trim().toLowerCase() ? (
          <mark key={index}>{part}</mark>
        ) : (
          part
        ),
      )}
    </>
  );
}
export function MagneticAskButton({ fullTier }: { fullTier: boolean }) {
  const onPointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (!fullTier || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
    event.currentTarget.style.setProperty("--mag-x", `${x}px`);
    event.currentTarget.style.setProperty("--mag-y", `${y}px`);
  };
  const reset = (event: React.PointerEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty("--mag-x", "0px");
    event.currentTarget.style.setProperty("--mag-y", "0px");
  };
  return (
    <Link
      className="button button-primary magnetic-ask"
      to="/contact"
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      Ask Parv <ArrowUpRight size={16} />
    </Link>
  );
}
export function FAQ() {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("General");
  usePageMeta("FAQ");
  const categories = ["General", "Pricing", "Process", "Support"];
  const assignment = [
    "General",
    "Process",
    "Pricing",
    "General",
    "Pricing",
    "Support",
    "General",
    "Support",
    "Support",
    "Process",
  ];
  const grouped = faqs.map(([q, a], index) => ({
    q,
    a,
    category: assignment[index],
    index,
  }));
  const visible = grouped.filter(
    (item) =>
      item.category === category &&
      (!query.trim() ||
        `${item.q} ${item.a}`
          .toLowerCase()
          .includes(query.trim().toLowerCase())),
  );
  const device = useDeviceCapabilities();
  const fullTier = !device.lite && !device.reducedMotion;
  useEffect(() => {
    if (openKey && !visible.some((item) => item.q === openKey))
      setOpenKey(null);
  }, [category, query]);
  return (
    <>
      <PageHero
        visual={<FaqHeroVisual />}
        eyebrow="FAQ / Clear answers"
        title="The useful answers"
        accent="without the jargon."
        body="A few of the questions that usually arrive before the first call."
      />
      <section className="section-pad faq-interactive">
        <div className="container faq-layout">
          <aside className="faq-side">
            <p>Search a question or filter the kind of answer you need.</p>
            <div
              className="faq-category-chips"
              role="tablist"
              aria-label="FAQ categories"
            >
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={category === item}
                  className={category === item ? "active" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </aside>
          <div>
            <label className="faq-search">
              <span>Search FAQ</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try pricing, process, support..."
              />
            </label>
            <div className="faq-page-list faq-results" aria-live="polite">
              {visible.map((item) => (
                <div className="faq-result" key={item.q}>
                  <Accordion
                    id={`faq-${item.index}`}
                    index={String(item.index + 1).padStart(2, "0")}
                    title={<HighlightText text={item.q} query={query} />}
                    open={openKey === item.q}
                    onToggle={() =>
                      setOpenKey(openKey === item.q ? null : item.q)
                    }
                    variant="page"
                    icon="chevron"
                  >
                    <HighlightText text={item.a} query={query} />
                  </Accordion>
                </div>
              ))}
              {!visible.length && (
                <p className="faq-empty">
                  No matches in {category}. Try another term or category.
                </p>
              )}
            </div>
            <div className="faq-question-card">
              <Eyebrow>Still have a question?</Eyebrow>
              <p>
                Send the specific version. We will make the next step clear.
              </p>
              <MagneticAskButton fullTier={fullTier} />
            </div>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

export function LegalPage({ path }: { path: string }) {
  const doc = legalCopy[path];
  usePageMeta(doc?.title || "Policy");
  if (!doc) return <NotFound />;
  return (
    <>
      <PageIntro
        eyebrow="Legal / Plain English"
        title={doc.title}
        body={doc.intro}
      />
      <section className="section-pad legal-section">
        <div className="container legal-layout">
          <aside>
            <b>On this page</b>
            {doc.sections.map(([heading]) => (
              <Link
                to={`${path}#${heading.toLowerCase().split(" ").join("-")}`}
                key={heading}
              >
                {heading}
              </Link>
            ))}
            <small>Last updated: October 2026</small>
          </aside>
          <article>
            <div className="legal-note">
              These are standard templates and should be reviewed by a legal
              professional for your specific situation.
            </div>
            {doc.sections.map(([heading, body]) => (
              <section
                id={heading.toLowerCase().split(" ").join("-")}
                key={heading}
              >
                <h2>{heading}</h2>
                <p>{body}</p>
              </section>
            ))}
            <p className="legal-contact">
              Symplyn · Parv Mer · {contact.email} · {contact.location}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  usePageMeta("Page not found - Symplyn", true);
  return (
    <section className="not-found">
      <AmbientLayer mode="404" />
      <div className="container">
        <Eyebrow inverse>ERROR / 404</Eyebrow>
        <h1 aria-label="This page drifted out of orbit.">
          <MaskedHeadline
            lines={[<>This page</>, <em>drifted out of orbit.</em>]}
          />
        </h1>
        <p>
          The link may be broken or the page may have moved. Let's get you back
          on track.
        </p>
        <div className="hero-actions">
          <Button to="/">Back home</Button>
          <Button to="/start-project" variant="ghost">
            Start a Project
          </Button>
        </div>
        <div className="quick-links">
          <Link to="/services">Services</Link>
          <Link to="/work">Work</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </section>
  );
}

export function Offline() {
  const navigate = useNavigate();
  usePageMeta("Offline - Symplyn", true);
  const [checking, setChecking] = useState(false);
  const [lastPage, setLastPage] = useState("/");
  useEffect(() => {
    setLastPage(sessionStorage.getItem("symplyn-last-page") || "/");
  }, []);
  const retry = async () => {
    setChecking(true);
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 3000);
      await fetch(`/favicon.png?online=${Date.now()}`, {
        method: "HEAD",
        cache: "no-store",
        signal: controller.signal,
      });
      window.clearTimeout(timer);
      navigate(sessionStorage.getItem("symplyn-last-page") || "/");
    } catch {
      setChecking(false);
    }
  };
  return (
    <section className="not-found offline-page">
      <div className="container">
        <Eyebrow inverse>STATUS / SIGNAL LOST</Eyebrow>
        <p className="offline-pulse">● Waiting for connection...</p>
        <h1 aria-label="You're offline.">
          <MaskedHeadline lines={[<>You're</>, <em>offline.</em>]} />
        </h1>
        <p>
          Check your Wi-Fi or mobile data. This page reloads automatically when
          you're back online.
        </p>
        <button
          className="button button-primary"
          onClick={retry}
          disabled={checking}
        >
          {checking ? "Checking..." : "Try again"}
        </button>
        <p className="not-found-code">Last page: {lastPage}</p>
      </div>
    </section>
  );
}
