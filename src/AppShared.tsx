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
  CircleDot,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Menu,
  Plus,
  X,
} from "lucide-react";
import ChromeOrbit from "./components/scene/ChromeOrbit";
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
  FaCartShopping,
  FaDiagramProject,
  FaGithub,
  FaLaptopCode,
  FaLayerGroup,
  FaLinkedin,
  FaMobileScreenButton,
  FaPalette,
  FaPenRuler,
  FaRobot,
  FaScrewdriverWrench,
  FaTableColumns,
  FaUpwork,
  FaWhatsapp,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import {
  siFiverr,
  siGithub,
  siLinkedin,
  siUpwork,
  siWhatsapp,
} from "simple-icons";

export type OrbitInteraction =
  | "idle"
  | "focus"
  | "typing"
  | "invalid"
  | "success";

export const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;
export const prerenderLiteDevice = {
  tier: "LITE" as const,
  lite: true,
  reducedMotion: true,
  coarsePointer: true,
  saveData: false,
  deviceMemory: null,
  hardwareConcurrency: 1,
  connectionType: "unknown",
};
export function useDeviceCapabilities() {
  const prerendered =
    typeof window === "undefined" ||
    (typeof document !== "undefined" &&
      document.documentElement.dataset.prerendered === "true");
  const [device, setDevice] = useState(() =>
    prerendered ? prerenderLiteDevice : capabilities(),
  );
  useEffect(() => {
    setDevice(capabilities());
  }, []);
  return device;
}

export function AdaptiveOrbit({
  theme = "light",
  className = "",
  interaction = "idle",
  interactive = true,
}: {
  theme?: "light" | "dark" | "light-page";
  className?: string;
  interaction?: OrbitInteraction;
  interactive?: boolean;
}) {
  const device = useDeviceCapabilities();
  return (
    <ChromeOrbit
      theme={theme}
      className={className}
      interaction={interaction}
      interactive={interactive}
      isStatic={
        device.lite ||
        device.reducedMotion ||
        device.coarsePointer ||
        typeof window === "undefined" ||
        window.innerWidth < 768 ||
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches
      }
    />
  );
}
export const WhyUsObject = lazy(() => import("./components/scene/WhyUsObject"));
export const FullMotionGrid = lazy(
  () => import("./components/motion/FullMotionGrid"),
);

export const platformLinks = {
  upwork:
    "https://www.upwork.com/freelancers/~0162d4cc7128658e86?mp_source=share",
  fiverr: "https://www.fiverr.com/parvmer/",
  contra:
    "https://contra.com/parv_mer_ua2f7siy?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=parv_mer_ua2f7siy",
};

export function usePageMeta(
  _title?: string,
  noindex = false,
  _service?: (typeof services)[number],
  _metaDescription?: string,
) {
  const location = useLocation();
  useIsoLayoutEffect(() => {
    const route = getPageSeo(location.pathname);
    const pageTitle = route.title;
    const description = route.description;
    const canonicalPath =
      location.pathname === "/" ? "/" : location.pathname.replace(/\/+$/, "");
    const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;
    const upsertMeta = (
      selector: string,
      attrs: Record<string, string>,
      content: string,
    ) => {
      let node = document.head.querySelector(
        selector,
      ) as HTMLMetaElement | null;
      if (!node) {
        node = document.createElement("meta");
        Object.entries(attrs).forEach(([key, value]) =>
          node!.setAttribute(key, value),
        );
        document.head.appendChild(node);
      }
      node.content = content;
    };
    const upsertLink = (
      selector: string,
      attrs: Record<string, string>,
      href: string,
    ) => {
      let node = document.head.querySelector(
        selector,
      ) as HTMLLinkElement | null;
      if (!node) {
        node = document.createElement("link");
        Object.entries(attrs).forEach(([key, value]) =>
          node!.setAttribute(key, value),
        );
        document.head.appendChild(node);
      }
      node.href = href;
    };
    document.title = pageTitle;
    upsertMeta(
      'meta[name="description"]',
      { name: "description" },
      description,
    );
    upsertMeta(
      'meta[property="og:type"]',
      { property: "og:type" },
      route.type || "website",
    );
    upsertMeta(
      'meta[property="og:site_name"]',
      { property: "og:site_name" },
      "Symplyn",
    );
    upsertMeta(
  'meta[property="og:locale"]',
  { property: "og:locale" },
  "en_IN",
);
    upsertMeta(
      'meta[property="og:title"]',
      { property: "og:title" },
      pageTitle,
    );
    upsertMeta(
      'meta[property="og:description"]',
      { property: "og:description" },
      description,
    );
    upsertMeta('meta[property="og:url"]', { property: "og:url" }, canonicalUrl);
    upsertMeta(
      'meta[property="og:image"]',
      { property: "og:image" },
      route.image,
    );
    upsertMeta(
      'meta[property="og:image:width"]',
      { property: "og:image:width" },
      "1200",
    );
    upsertMeta(
      'meta[property="og:image:height"]',
      { property: "og:image:height" },
      "630",
    );
    upsertMeta(
      'meta[property="og:image:alt"]',
      { property: "og:image:alt" },
      `Symplyn social preview: ${pageTitle}`,
    );
    upsertMeta(
      'meta[name="twitter:card"]',
      { name: "twitter:card" },
      "summary_large_image",
    );
    upsertMeta(
      'meta[name="twitter:title"]',
      { name: "twitter:title" },
      pageTitle,
    );
    upsertMeta(
      'meta[name="twitter:description"]',
      { name: "twitter:description" },
      description,
    );
    upsertMeta(
      'meta[name="twitter:image"]',
      { name: "twitter:image" },
      route.image,
    );
    upsertMeta(
      'meta[name="robots"]',
      { name: "robots" },
      noindex || route.noindex
  ? "noindex, nofollow"
  : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );
    upsertLink('link[rel="canonical"]', { rel: "canonical" }, canonicalUrl);
    let script = document.getElementById(
      "symplyn-jsonld",
    ) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = "symplyn-jsonld";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(
      getStructuredData(location.pathname),
    ).replace(/</g, "\\u003c");
  }, [location.pathname, noindex]);
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className={`logo ${light ? "logo-light" : ""}`}
      aria-label="Symplyn home"
    >
      <img src="/logo-128.png" alt="Symplyn logo" />
      <span>SYMPLYN</span>
    </Link>
  );
}

export function Button({
  to,
  children,
  variant = "primary",
  external = false,
  onClick,
  type = "button",
}: {
  to?: string;
  children: ReactNode;
  variant?: "primary" | "dark" | "ghost" | "text";
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const className = `button button-${variant}`;
  if (to && external)
    return (
      <a
        className={className}
        href={to}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <ArrowUpRight size={16} />
      </a>
    );
  if (to)
    return (
      <Link className={className} to={to}>
        {children}
        <ArrowUpRight size={16} />
      </Link>
    );
  return (
    <button type={type} className={className} onClick={onClick}>
      {children}
      {variant !== "text" && <ArrowUpRight size={16} />}
    </button>
  );
}

export function Eyebrow({
  children,
  inverse = false,
}: {
  children: ReactNode;
  inverse?: boolean;
}) {
  return (
    <p className={`eyebrow ${inverse ? "eyebrow-inverse" : ""}`}>
      <span className="eyebrow-dot" />
      {children}
    </p>
  );
}

export function Accordion({
  id,
  index,
  title,
  open,
  onToggle,
  children,
  variant = "faq",
  icon = "plus",
}: {
  id: string;
  index?: string;
  title: ReactNode;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
  variant?: "faq" | "page" | "menu";
  icon?: "plus" | "chevron";
}) {
  const answerId = `${id}-answer`;
  const [hidden, setHidden] = useState(!open);
  const fallbackRef = useRef<number | null>(null);
  const refreshTimer = useRef<number | null>(null);
  useEffect(() => {
    if (open) {
      setHidden(false);
      return;
    }
    const timer = window.setTimeout(() => setHidden(true), 480);
    return () => window.clearTimeout(timer);
  }, [open]);
  useEffect(
    () => () => {
      if (fallbackRef.current) window.clearTimeout(fallbackRef.current);
      if (refreshTimer.current) window.clearTimeout(refreshTimer.current);
    },
    [],
  );
  const refresh = () => {
    if (refreshTimer.current) window.clearTimeout(refreshTimer.current);
    refreshTimer.current = window.setTimeout(() => {
      if (!capabilities().lite && !capabilities().reducedMotion)
        void loadGsap()
          .then(({ ScrollTrigger }) => ScrollTrigger.refresh())
          .catch(() => undefined);
    }, 80);
  };
  const onTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.propertyName !== "grid-template-rows") return;
    if (fallbackRef.current) window.clearTimeout(fallbackRef.current);
    if (!open) setHidden(true);
    refresh();
  };
  const startFallback = () => {
    if (fallbackRef.current) window.clearTimeout(fallbackRef.current);
    fallbackRef.current = window.setTimeout(() => {
      if (!open) setHidden(true);
      refresh();
    }, 600);
  };
  return (
    <div className={`accordion accordion-${variant} ${open ? "is-open" : ""}`}>
      <button
        id={`${id}-trigger`}
        type="button"
        className="accordion-trigger"
        aria-expanded={open}
        aria-controls={answerId}
        onClick={onToggle}
      >
        {index && <span>{index}</span>}
        <b>{title}</b>
        {icon === "chevron" ? <ChevronDown size={18} /> : <Plus size={18} />}
      </button>
      <div
        id={answerId}
        className="accordion-panel"
        role="region"
        aria-labelledby={`${id}-trigger`}
        onTransitionEnd={onTransitionEnd}
        onTransitionStart={startFallback}
      >
        <div className="accordion-inner" aria-hidden={hidden}>
          {children}
        </div>
      </div>
    </div>
  );
}
export function PageReveal({
  children,
  routeKey,
}: {
  children: ReactNode;
  routeKey?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const engine = createRevealEngine({ root, armed: false });
    engine.prepare();
    let started = false;
    const tryArm = () => {
      const main = root.closest("main");
      const loaderReady =
        !main?.classList.contains("is-loading") &&
        !document.querySelector(".loader");
      const curtainReady = document.body.dataset.routeReady === "true";
      const sequenceReady = document.body.dataset.heroSequenceDone === "true";
      if (loaderReady && curtainReady && sequenceReady && !started) {
        started = true;
        engine.init();
        engine.arm();
      }
    };
    const onReady = () => requestAnimationFrame(tryArm);
    window.addEventListener("symplyn:intro-ready", onReady);
    window.addEventListener("symplyn:route-ready", onReady);
    window.addEventListener("symplyn:hero-sequence-done", onReady);
    requestAnimationFrame(tryArm);
    return () => {
      window.removeEventListener("symplyn:intro-ready", onReady);
      window.removeEventListener("symplyn:route-ready", onReady);
      window.removeEventListener("symplyn:hero-sequence-done", onReady);
      engine.destroy();
    };
  }, [routeKey]);
  return (
    <div ref={ref} className="page-reveal">
      {children}
    </div>
  );
}
export function RouteHeroSequence({
  rootRef,
  routeKey,
}: {
  rootRef: { current: HTMLDivElement | null };
  routeKey: string;
}) {
  useIsoLayoutEffect(() => {
    let cancelled = false;
    let frame = 0;
    let readyFrame = 0;
    let dispose = () => {};
    const initialize = () => {
      if (cancelled) return;
      const root = rootRef.current;
      if (!root) {
        frame = requestAnimationFrame(initialize);
        return;
      }
      let active = true;
      let started = false;
      let finished = false;
      let routeReady = false;
      let timeline: any;
      let rootObserver: MutationObserver | undefined;
      let readinessObserver: MutationObserver | undefined;
      let headingObserver: MutationObserver | undefined;
      let safetyTimer = 0;
      let hardTimer = 0;
      let fallbackStarted = false;
      const fallbackAnimations: Animation[] = [];
      let activeHero: HTMLElement | null = null;
      let activeHeading: HTMLElement | null = null;
      let heroTargets:
        | {
            eyebrow: HTMLElement[];
            lines: HTMLElement[];
            copy: HTMLElement[];
            ctas: HTMLElement[];
            visual: HTMLElement[];
          }
        | undefined;
      let headingTween: any;
      let headingStarted = false;
      let headingDone = false;
      let otherDone = false;
      let playHeading: (() => void) | undefined;
      const finishIfReady = () => {
        if (headingDone && otherDone) complete();
      };
      const finishHeading = () => {
        headingDone = true;
        finishIfReady();
      };
      const finishOthers = () => {
        otherDone = true;
        finishIfReady();
      };
      const tryHeading = () => {
        if (
          !active ||
          finished ||
          headingStarted ||
          !playHeading ||
          document.body.classList.contains("route-transition")
        )
          return;
        headingStarted = true;
        playHeading();
      };
      document.body.dataset.heroSequenceDone = "false";
      document.body.dataset.heroSequenceKey = routeKey;

      const clearHeroStyles = () => {
        activeHero?.removeAttribute("data-seq-pending");
        const elements: HTMLElement[] = [
          ...(heroTargets?.eyebrow || []),
          ...(heroTargets?.lines || []),
          ...(heroTargets?.copy || []),
          ...(heroTargets?.ctas || []),
          ...(heroTargets?.visual || []),
        ];
        if (activeHeading) elements.push(activeHeading);
        elements.forEach((element) => {
          element.style.removeProperty("opacity");
          element.style.removeProperty("visibility");
          element.style.removeProperty("transform");
          element.style.removeProperty("will-change");
        });
      };
      const complete = () => {
        if (finished) return;
        finished = true;
        window.clearTimeout(safetyTimer);
        window.clearTimeout(hardTimer);
        timeline?.kill();
        headingTween?.kill();
        fallbackAnimations.forEach((animation) => animation.cancel());
        fallbackAnimations.length = 0;
        clearHeroStyles();
        if (active && document.body.isConnected) {
          document.body.dataset.heroSequenceDone = "true";
          window.dispatchEvent(new Event("symplyn:hero-sequence-done"));
        }
      };
      const observeHeading = (heading: HTMLElement) => {
        headingObserver?.disconnect();
        headingObserver = new MutationObserver(() => {
          if (!active || finished || started) return;
          activeHero?.removeAttribute("data-seq-pending");
          heroTargets = undefined;
          activeHeading = null;
          headingObserver?.disconnect();
          prepare();
        });
        headingObserver.observe(heading, {
          childList: true,
          subtree: true,
          characterData: true,
        });
      };
      const animateFallback = () => {
        if (!active || finished || fallbackStarted) return;
        fallbackStarted = true;
        if (!heroTargets) {
          complete();
          return;
        }
        const { eyebrow, lines, copy, ctas, visual } = heroTargets;
        const easing = "cubic-bezier(0.22, 1, 0.36, 1)";
        const play = (
          elements: HTMLElement[],
          frames: Keyframe[],
          duration: number,
          delay = 0,
          stagger = 0,
        ) => {
          elements.forEach((element, index) => {
            if (typeof element.animate !== "function") return;
            fallbackAnimations.push(
              element.animate(frames, {
                duration,
                delay: delay + index * stagger,
                easing,
                fill: "both",
              }),
            );
          });
        };
        play(
          eyebrow,
          [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          500,
        );
        playHeading = () => {
          const before = fallbackAnimations.length;
          play(
            lines,
            [
              { transform: "translate3d(0,110%,0)" },
              { transform: "translate3d(0,0,0)" },
            ],
            900,
            50,
            120,
          );
          void Promise.all(
            fallbackAnimations
              .slice(before)
              .map((animation) => animation.finished.catch(() => undefined)),
          ).then(() => {
            if (active && !finished) finishHeading();
          });
        };
        play(
          copy,
          [
            { opacity: 0, transform: "translateY(24px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          700,
          450,
          40,
        );
        play(
          ctas,
          [
            { opacity: 0, transform: "translateY(20px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          600,
          600,
          80,
        );
        play(
          visual,
          [
            { opacity: 0, transform: "scale(.94)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          1100,
          250,
        );
        void Promise.all(
          fallbackAnimations.map((animation) =>
            animation.finished.catch(() => undefined),
          ),
        ).then(() => {
          if (active && !finished) finishOthers();
        });
        tryHeading();
      };
      const start = async () => {
        if (!active || finished || started || !routeReady || !heroTargets)
          return;
        started = true;
        activeHero?.setAttribute("data-seq-pending", "true");
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          complete();
          return;
        }
        safetyTimer = window.setTimeout(animateFallback, 1400);
        hardTimer = window.setTimeout(complete, 6500);
        try {
          const { gsap } = await loadGsap();
          if (!active || finished || fallbackStarted) return;
          window.clearTimeout(safetyTimer);
          safetyTimer = 0;
          const { eyebrow, lines, copy, ctas, visual } = heroTargets;
          timeline = gsap.timeline({ onComplete: finishOthers });
          if (eyebrow.length)
            timeline.fromTo(
              eyebrow,
              { autoAlpha: 0, y: 12 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.5,
                ease: "power4.out",
                overwrite: "auto",
              },
              0,
            );
          playHeading = () => {
            if (!lines.length) {
              finishHeading();
              return;
            }
            headingTween = gsap.fromTo(
              lines,
              { y: 0, yPercent: 110 },
              {
                y: 0,
                yPercent: 0,
                duration: 0.9,
                delay: 0.05,
                stagger: 0.12,
                ease: "expo.out",
                overwrite: "auto",
                onComplete: finishHeading,
              },
            );
          };
          if (copy.length)
            timeline.fromTo(
              copy,
              { autoAlpha: 0, y: 24 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.04,
                ease: "power4.out",
                overwrite: "auto",
              },
              0.45,
            );
          if (ctas.length)
            timeline.fromTo(
              ctas,
              { autoAlpha: 0, y: 20 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.08,
                ease: "power4.out",
                overwrite: "auto",
              },
              0.6,
            );
          if (visual.length)
            timeline.fromTo(
              visual,
              { autoAlpha: 0, scale: 0.94 },
              {
                autoAlpha: 1,
                scale: 1,
                duration: 1.1,
                ease: "power4.out",
                overwrite: "auto",
              },
              0.25,
            );
          if (!eyebrow.length && !copy.length && !ctas.length && !visual.length)
            finishOthers();
          tryHeading();
        } catch {
          animateFallback();
        }
      };
      const prepare = () => {
        if (!active || finished || heroTargets) return;
        const candidate =
          root.querySelector<HTMLElement>(
            "section.page-hero, section.hero, section.why-editorial-full, .not-found, .offline-page",
          ) || root;
        const heading =
          candidate.querySelector<HTMLElement>("h1") ||
          root.querySelector<HTMLElement>("h1");
        if (!heading) return;
        activeHero = candidate;
        activeHero.classList.add("seq-hero");
        activeHero.setAttribute("data-seq-pending", "true");
        activeHeading = heading;
        heading.classList.add("seq-headline");
        const lines = Array.from(
          heading.querySelectorAll<HTMLElement>(".seq-headline-line"),
        );
        if (!lines.length) lines.push(heading);
        const inHero = (selector: string) =>
          Array.from(candidate.querySelectorAll<HTMLElement>(selector));
        const eyebrow = inHero(".eyebrow,.breadcrumbs,.page-hero-scroll");
        const copy = inHero(".hero-lede,.lede,.page-hero-subtitle");
        const ctas = inHero(".hero-actions");
        const visual = inHero(
          ".ambient-layer,.page-hero-object,.why-hero-object",
        );
        eyebrow.forEach((element) => element.classList.add("seq-eyebrow"));
        copy.forEach((element) => element.classList.add("seq-copy"));
        ctas.forEach((element) => element.classList.add("seq-cta"));
        visual.forEach((element) => element.classList.add("seq-visual"));
        heroTargets = { eyebrow, lines, copy, ctas, visual };
        observeHeading(heading);
        if (routeReady) void start();
      };
      const checkReady = () => {
        if (!active || finished) return;
        const main = root.closest("main");
        const introReady =
          document.body.dataset.introReady === "true" ||
          !document.querySelector(".loader");
        if (
          document.body.dataset.routeReady !== "true" ||
          !introReady ||
          main?.classList.contains("is-loading")
        )
          return;
        routeReady = true;
        tryHeading();
        if (!heroTargets) prepare();
        void start();
      };
      const requestReadyCheck = () => {
        if (cancelled || finished || readyFrame) return;
        readyFrame = requestAnimationFrame(() => {
          readyFrame = 0;
          checkReady();
        });
      };

      window.addEventListener("symplyn:route-ready", requestReadyCheck);
      window.addEventListener("symplyn:curtain-exited", tryHeading);
      window.addEventListener("symplyn:intro-ready", requestReadyCheck);
      window.addEventListener("load", requestReadyCheck);
      window.addEventListener("pageshow", requestReadyCheck);
      window.addEventListener("popstate", requestReadyCheck);
      window.addEventListener("resize", requestReadyCheck);
      window.addEventListener("scrollend", requestReadyCheck);
      document.addEventListener("visibilitychange", requestReadyCheck);
      if (document.fonts?.ready)
        void document.fonts.ready
          .then(requestReadyCheck)
          .catch(() => undefined);
      rootObserver = new MutationObserver(() => {
        if (!heroTargets) {
          prepare();
          return;
        }
        if (activeHeading && !activeHeading.isConnected) {
          if (started) {
            complete();
            return;
          }
          activeHero?.removeAttribute("data-seq-pending");
          heroTargets = undefined;
          activeHeading = null;
          headingObserver?.disconnect();
          prepare();
        }
      });
      rootObserver.observe(root, { childList: true, subtree: true });
      readinessObserver = new MutationObserver(requestReadyCheck);
      readinessObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class", "data-route-ready", "data-intro-ready"],
      });
      prepare();
      requestReadyCheck();

      dispose = () => {
        active = false;
        window.clearTimeout(safetyTimer);
        window.clearTimeout(hardTimer);
        window.cancelAnimationFrame(readyFrame);
        rootObserver?.disconnect();
        readinessObserver?.disconnect();
        headingObserver?.disconnect();
        window.removeEventListener("symplyn:route-ready", requestReadyCheck);
        window.removeEventListener("symplyn:curtain-exited", tryHeading);
        window.removeEventListener("symplyn:intro-ready", requestReadyCheck);
        window.removeEventListener("load", requestReadyCheck);
        window.removeEventListener("pageshow", requestReadyCheck);
        window.removeEventListener("popstate", requestReadyCheck);
        window.removeEventListener("resize", requestReadyCheck);
        window.removeEventListener("scrollend", requestReadyCheck);
        document.removeEventListener("visibilitychange", requestReadyCheck);
        timeline?.kill();
        headingTween?.kill();
        fallbackAnimations.forEach((animation) => animation.cancel());
        fallbackAnimations.length = 0;
        clearHeroStyles();
      };
    };
    initialize();
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      dispose();
    };
  }, [routeKey, rootRef]);
  return null;
}

export function TiltCard({
  children,
  className = "",
  variant = "work",
}: {
  children: ReactNode;
  className?: string;
  variant?: "work" | "service";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const device = useDeviceCapabilities();
  const target = useRef({ x: 0, y: 0, scale: 1, lift: 0, hx: 50, hy: 50 });
  const current = useRef({ x: 0, y: 0, scale: 1, lift: 0, hx: 50, hy: 50 });
  const frame = useRef(0);
  const active = useRef(false);
  const canTilt =
    !device.lite &&
    !device.reducedMotion &&
    !device.coarsePointer &&
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const tick = () => {
    const inner = innerRef.current;
    if (!inner || !active.current || !canTilt) {
      frame.current = 0;
      return;
    }
    const a = current.current,
      b = target.current;
    a.x += (b.x - a.x) * 0.17;
    a.y += (b.y - a.y) * 0.17;
    a.scale += (b.scale - a.scale) * 0.17;
    a.lift += (b.lift - a.lift) * 0.17;
    a.hx += (b.hx - a.hx) * 0.17;
    a.hy += (b.hy - a.hy) * 0.17;
    inner.style.transform = `perspective(1000px) rotateX(${a.x.toFixed(2)}deg) rotateY(${a.y.toFixed(2)}deg) translateY(${-a.lift.toFixed(2)}px) scale(${a.scale.toFixed(4)})`;
    inner.style.setProperty("--tilt-light-x", `${a.hx.toFixed(1)}%`);
    inner.style.setProperty("--tilt-light-y", `${a.hy.toFixed(1)}%`);
    const settled =
      Math.abs(a.x - b.x) < 0.08 &&
      Math.abs(a.y - b.y) < 0.08 &&
      Math.abs(a.scale - b.scale) < 0.001 &&
      Math.abs(a.lift - b.lift) < 0.08 &&
      Math.abs(a.hx - b.hx) < 0.3 &&
      Math.abs(a.hy - b.hy) < 0.3;
    if (settled) {
      a.x = b.x;
      a.y = b.y;
      a.scale = b.scale;
      a.lift = b.lift;
      a.hx = b.hx;
      a.hy = b.hy;
      inner.style.transform = `perspective(1000px) rotateX(${b.x}deg) rotateY(${b.y}deg) translateY(${-b.lift}px) scale(${b.scale})`;
      if (b.scale === 1 && b.lift === 0 && b.x === 0 && b.y === 0)
        inner.classList.remove("is-tilting");
      frame.current = 0;
      return;
    }
    frame.current = requestAnimationFrame(tick);
  };
  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(
      -0.5,
      Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5),
    );
    const y = Math.max(
      -0.5,
      Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5),
    );
    target.current = {
      x: -y * 12,
      y: x * 12,
      scale: 1.02,
      lift: 4,
      hx: (x + 0.5) * 100,
      hy: (y + 0.5) * 100,
    };
    innerRef.current?.classList.add("is-tilting");
    active.current = true;
    if (!frame.current) frame.current = requestAnimationFrame(tick);
  };
  const reset = () => {
    target.current = { x: 0, y: 0, scale: 1, lift: 0, hx: 50, hy: 50 };
    active.current = true;
    if (!frame.current && canTilt) frame.current = requestAnimationFrame(tick);
  };
  useEffect(
    () => () => {
      active.current = false;
      cancelAnimationFrame(frame.current);
    },
    [],
  );
  return (
    <div
      ref={ref}
      className={`tilt-card tilt-${variant} ${className}`}
      data-reveal={variant === "service" ? "off" : undefined}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <div ref={innerRef} className="tilt-card-inner">
        {children}
      </div>
    </div>
  );
}
export function BreadcrumbTrail() {
  const { pathname } = useLocation();
  const items = getBreadcrumbs(pathname);
  if (!items.length || pathname === "/offline") return null;
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={`${item.path}-${index}`}>
          {index > 0 && <span aria-hidden="true"> / </span>}
          {index === items.length - 1 ? (
            <span aria-current="page">{item.name}</span>
          ) : (
            <Link to={item.path}>{item.name}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}
export function MaskedHeadline({ lines }: { lines: ReactNode[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <span className="seq-headline-mask" key={index}>
          <span className="seq-headline-line">
            {index > 0 && " "}
            {line}
          </span>
        </span>
      ))}
    </>
  );
}
export function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  body,
  object,
  visual,
  compact = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  body: string;
  object?: string;
  visual?: ReactNode;
  compact?: boolean;
  className?: string;
}) {
  const accessibleTitle = `${title}${accent ? ` ${accent}` : ""}`;
  return (
    <section
      className={`page-intro page-hero section-pad ${compact ? "page-hero-compact" : ""} ${className}`}
    >
      <div className="container">
        <BreadcrumbTrail />
        <div
          className={`intro-grid ${!compact && visual ? "has-hero-visual" : ""}`}
        >
          <div className="page-hero-main">
            <div>
              <Eyebrow>{eyebrow}</Eyebrow>
              {!compact && (
                <span className="page-hero-scroll">
                  Scroll to explore <ArrowDown size={13} />
                </span>
              )}
            </div>
            <div className="page-hero-copy">
              <h1 aria-label={accessibleTitle}>
                <MaskedHeadline
                  lines={accent ? [title, <em>{accent}</em>] : [title]}
                />
              </h1>
              {subtitle && <p className="page-hero-subtitle">{subtitle}</p>}
              <p className="lede">{body}</p>
              {!compact && (
                <div className="hero-actions">
                  <Button to="/start-project">Start a Project</Button>
                  <Button to={contact.whatsapp} variant="ghost" external>
                    WhatsApp Me
                  </Button>
                </div>
              )}
            </div>
          </div>
          {!compact && visual && (
            <div className="page-hero-object has-custom-visual">{visual}</div>
          )}
        </div>
      </div>
    </section>
  );
}
export function PageIntro(
  props: Omit<Parameters<typeof PageHero>[0], "compact">,
) {
  return <PageHero {...props} compact />;
}

export function RingGraphic({
  variant = "default",
  large = false,
}: {
  variant?: string;
  large?: boolean;
}) {
  return (
    <div
      className={`ring-graphic ring-${variant} ${large ? "ring-large" : ""}`}
      aria-hidden="true"
    >
      <span />
      <span />
      <i />
      <b />
    </div>
  );
}
export function MetaRow({ children }: { children: ReactNode }) {
  return <div className="meta-row">{children}</div>;
}
const serviceIcons: Record<string, IconType> = {
  browser: FaLaptopCode,
  phone: FaMobileScreenButton,
  layers: FaPenRuler,
  spark: FaPalette,
  blocks: FaDiagramProject,
  network: FaRobot,
  pulse: FaScrewdriverWrench,
  dashboard: FaTableColumns,
  cart: FaCartShopping,
};
export function ServiceGlyph({
  kind,
  className = "",
}: {
  kind: string;
  className?: string;
}) {
  const Icon = serviceIcons[kind] || FaLayerGroup;
  return (
    <Icon
      className={`service-glyph ${className}`}
      aria-hidden="true"
      focusable="false"
    />
  );
}
export function ServiceIllustration({
  kind,
  interactive = false,
}: {
  kind: string;
  interactive?: boolean;
}) {
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || capabilities().lite || event.pointerType !== "mouse")
      return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--object-tx", `${x * 20}px`);
    event.currentTarget.style.setProperty("--object-ty", `${y * 20}px`);
    event.currentTarget.style.setProperty("--object-x", `${-y * 8}deg`);
    event.currentTarget.style.setProperty("--object-y", `${x * 8}deg`);
  };
  const reset = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--object-tx", "0px");
    event.currentTarget.style.setProperty("--object-ty", "0px");
    event.currentTarget.style.setProperty("--object-x", "0deg");
    event.currentTarget.style.setProperty("--object-y", "0deg");
  };
  return (
    <div
      className={`service-illustration service-illustration-${kind}`}
      aria-hidden="true"
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      <ServiceGlyph kind={kind} />
    </div>
  );
}
export function ServiceHeroTicker({
  fullTier: _fullTier,
}: {
  fullTier: boolean;
}) {
  return (
    <div className="service-hero-ticker" aria-label="Nine Symplyn services">
      {services.map((service) => (
        <span key={service.slug}>
          <small>{service.number}</small>
          {service.title}
        </span>
      ))}
    </div>
  );
}
export function AboutHeroVisual() {
  return (
    <div className="about-hero-visual">
      <span>PARV MER</span>
      <b>
        RAJKOT
        <br />
        GUJARAT
        <br />
        INDIA
      </b>
      <i>FLUTTER / FULL STACK</i>
    </div>
  );
}
export function ProcessHeroVisual() {
  return (
    <div className="process-hero-visual">
      <svg viewBox="0 0 360 180" aria-hidden="true">
        <path d="M12 28 C 120 28, 66 150, 174 150 S 230 28, 348 28" />
        <circle cx="12" cy="28" r="5" />
        <circle cx="174" cy="150" r="5" />
        <circle cx="348" cy="28" r="5" />
      </svg>
      <span>
        01 DISCOVER <i>02 DESIGN</i> 03 SHIP
      </span>
    </div>
  );
}
export function FaqHeroVisual() {
  return (
    <div className="faq-hero-visual">
      <span>Q</span>
      <b>
        Clear answers.
        <br />
        Useful next steps.
      </b>
      <small>10 QUESTIONS / 4 TOPICS</small>
    </div>
  );
}
export function CaseStudyHeroVisual({ project }: { project: Project }) {
  return (
    <div className={`case-hero-mark art-${project.art}`}>
      <span>{project.category}</span>
      <b>{project.title}</b>
      <small>{project.tech.slice(0, 2).join(" / ")}</small>
    </div>
  );
}
export function BriefProgressVisual({ step }: { step: number }) {
  return (
    <div className="brief-progress-visual">
      <span>BRIEF / 0{step + 1}</span>
      <b>{["Shape", "Frame", "Send"][step]}</b>
      <div>
        {[0, 1, 2].map((item) => (
          <i className={step >= item ? "active" : ""} key={item} />
        ))}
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

export function Loader({ onDone }: { onDone: () => void }) {
  const prerendered =
    typeof document === "undefined" ||
    document.documentElement.dataset.prerendered === "true";
  const preview =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("intro") === "1";
  const [visible, setVisible] = useState(
    () =>
      prerendered ||
      preview ||
      (typeof window !== "undefined" &&
        !sessionStorage.getItem("symplyn-loaded")),
  );
  const loaderRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLElement>(null);
  const completeRef = useRef(false);
  const skipRef = useRef<() => void>(() => undefined);
  const signalIntroReady = () => {
    if (document.body.dataset.introReady === "true") return;
    document.body.dataset.introReady = "true";
    window.dispatchEvent(new Event("symplyn:intro-ready"));
  };

  useEffect(() => {
    if (prerendered && !preview && sessionStorage.getItem("symplyn-loaded")) {
      signalIntroReady();
      setVisible(false);
      onDone();
    }
  }, []);

  useEffect(() => {
    if (!visible) {
      signalIntroReady();
      onDone();
      return;
    }
    document.body.dataset.introReady = "false";
    const caps = capabilities();
    const panel = loaderRef.current;
    const reduced = caps.reducedMotion;
    let raf = 0;
    let finishTimer = 0;
    let exitTimer = 0;
    let watchdogTimer = 0;
    let started = performance.now();
    let displayed = 0;
    let real = 0;
    const statuses = [
      "Formulating your experience…",
      "Aligning the moving parts…",
      "Bringing the idea into focus…",
      "Ready to formulate.",
    ];
    const lock = () => {
      document.documentElement.classList.add("loader-lock");
      document.body.classList.add("loader-lock");
    };
    const unlock = () => {
      document.documentElement.classList.remove("loader-lock");
      document.body.classList.remove("loader-lock");
    };
    lock();
    const render = (now: number) => {
      real = Math.min(100, ((now - started) / (caps.lite ? 1700 : 2200)) * 100);
      displayed += (real - displayed) * 0.12;
      if (displayed < real) displayed = Math.min(real, displayed + 0.18);
      if (progressRef.current)
        progressRef.current.textContent = String(
          Math.round(displayed),
        ).padStart(3, "0");
      if (statusRef.current)
        statusRef.current.textContent =
          statuses[Math.min(3, Math.floor(displayed / 27))];
      if (lineRef.current)
        lineRef.current.style.transform = `scaleX(${displayed / 100})`;
      if (real < 100 && !completeRef.current)
        raf = requestAnimationFrame(render);
      else if (!completeRef.current)
        finishTimer = window.setTimeout(() => finish(), 120);
    };
    const finish = () => {
      if (completeRef.current) return;
      completeRef.current = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(finishTimer);
      if (progressRef.current) progressRef.current.textContent = "100";
      if (statusRef.current)
        statusRef.current.textContent = "Ready to formulate.";
      if (lineRef.current) lineRef.current.style.transform = "scaleX(1)";
      if (!panel) {
        unlock();
        sessionStorage.setItem("symplyn-loaded", "1");
        signalIntroReady();
        setVisible(false);
        return;
      }
      panel.classList.add("is-exiting");
      exitTimer = window.setTimeout(
        () => {
          unlock();
          sessionStorage.setItem("symplyn-loaded", "1");
          signalIntroReady();
          setVisible(false);
        },
        reduced ? 220 : caps.lite ? 720 : 980,
      );
    };
    skipRef.current = finish;
    const onVisibility = () => {
      if (document.hidden) finish();
    };
    document.addEventListener("visibilitychange", onVisibility);
    watchdogTimer = window.setTimeout(finish, 5000);
    if (document.hidden) finish();
    if (reduced) {
      started = performance.now() - 1000;
      finishTimer = window.setTimeout(finish, 80);
    } else raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(finishTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(watchdogTimer);
      document.removeEventListener("visibilitychange", onVisibility);
      unlock();
      skipRef.current = () => undefined;
    };
  }, [visible, onDone]);

  if (!visible) return null;
  return (
    <div className="loader" ref={loaderRef} role="status" aria-live="polite">
      <div className="loader-grid" />
      <div className="loader-top">
        <span>FORMULATING / 2026</span>
        <span ref={progressRef} suppressHydrationWarning>
          000
        </span>
      </div>
      <div className="loader-center">
        <AdaptiveOrbit
          theme="dark"
          className="loader-orbit"
          interactive={false}
        />
        <div className="loader-wordmark">SYMPLYN</div>
      </div>
      <div className="loader-bottom">
        <span ref={statusRef} suppressHydrationWarning>
          Formulating your experience…
        </span>
        <div className="loader-line">
          <i ref={lineRef} />
        </div>
        <button onClick={() => skipRef.current()}>
          Skip intro <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

export function Navigation({ activePath }: { activePath?: string } = {}) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate()
  const [serviceOpen, setServiceOpen] = useState(false);
  const [menuReady, setMenuReady] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const location = useLocation()

useIsoLayoutEffect(() => {
  setOpen(false)
  setServiceOpen(false)
  setMenuReady(false)
}, [location.key])

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (open && event.key === "Tab" && menuRef.current) {
        const focusables =
          menuRef.current.querySelectorAll<HTMLElement>("a,button");
        if (!focusables.length) return;
        const first = focusables[0],
          last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("menu-open");
      document.documentElement.style.scrollbarGutter = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  useEffect(() => {
    if (open) {
      setMenuReady(false);
      const timer = window.setTimeout(() => setMenuReady(true), 540);
      window.setTimeout(
        () => menuRef.current?.querySelector<HTMLElement>("a")?.focus(),
        80,
      );
      return () => window.clearTimeout(timer);
    }
    setMenuReady(false);
  }, [open]);
  return (
    <>
      <header className="nav-wrap" aria-hidden={open}>
        <div className="container nav">
          <Logo />
          <div className="desktop-nav">
            {navLinks.slice(0, 3).map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => {
                  const matchesDisplayed = activePath
                    ? activePath === to || activePath.startsWith(`${to}/`)
                    : isActive;
                  return matchesDisplayed ? "nav-link active" : "nav-link";
                }}
              >
                {label}
              </NavLink>
            ))}
          </div>
          <div className="nav-actions">
           <Button to="/start-project">Start a Project</Button>
            <button
              className={`menu-toggle ${open ? "is-open" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      {open &&
        createPortal(
          <div
            className={`menu-overlay ${menuReady ? "is-ready" : ""}`}
            ref={menuRef}
          >
            <div className="menu-inner container">
              <div className="menu-head">
                <Logo light />
                <button className="menu-close" onClick={() => setOpen(false)}>
                  <X size={18} /> Close
                </button>
              </div>
              <div className="menu-columns">
                <div className="menu-links">
                  {[
                    ["/", "01", "Home"],
                    ["/about", "02", "About"],
                    ["/services", "03", "Services"],
                    ["/work", "04", "Work"],
                    ["/why-us", "05", "Why Us"],
                    ["/process", "06", "Process"],
                    ["/faq", "07", "FAQ"],
                    ["/contact", "08", "Contact"],
                  ].map(([to, number, label]) => (
                    <div className="menu-link-row" key={to}>
                      <Link to={to} onClick={() => setOpen(false)}>
                        <small>{number}</small>
                        <span>{label}</span>
                        <ArrowUpRight size={19} />
                      </Link>
                      {label === "Services" && (
                        <Accordion
                          id="menu-services"
                          title=""
                          open={serviceOpen}
                          onToggle={() => setServiceOpen(!serviceOpen)}
                          variant="menu"
                        >
                          {" "}
                          <div className="menu-services">
                            {services.map((service) => (
                              <Link
                                key={service.slug}
                                to={`/services/${service.slug}`}
                                onClick={() => setOpen(false)}
                              >
                                <ServiceGlyph
                                  kind={service.object}
                                  className="service-menu-icon"
                                />
                                {service.title}
                              </Link>
                            ))}
                          </div>
                        </Accordion>
                      )}
                    </div>
                  ))}
                </div>
                <div className="menu-aside">
                  <p className="menu-tagline">
                    What you
                    <br />
                    <span>imagine,</span>
                    <br />
                    we'll
                    <br />
                    <span>formulate.</span>
                  </p>
                  <div className="menu-orbit-wrap">
                    <div className="menu-backdrop">
                      {menuReady && (
                        <AdaptiveOrbit
                          theme="dark"
                          className="menu-orbit"
                          interactive={false}
                        />
                      )}
                    </div>
                  </div>
                  <div className="menu-bottom">
                    <div>
                      <Button to="/start-project">Start a Project</Button>
                      <a
                        href={contact.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="menu-action"
                      >
                        Chat on WhatsApp <ArrowUpRight size={15} />
                      </a>
                    </div>
                    <div className="menu-socials">
                      <a
                        href={contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <BrandIcon brand="GitHub" size={13} />
                        GitHub
                      </a>
                      <i>/</i>
                      <a
                        href={contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <BrandIcon brand="LinkedIn" size={13} />
                        LinkedIn
                      </a>
                      <i>/</i>
                      <a
                        href={contact.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <BrandIcon brand="WhatsApp" size={13} />
                        WhatsApp
                      </a>
                      <i>/</i>
                      <a href={`mailto:${contact.email}`}>Email</a>
                      <span>
                        {contact.email}
                        <br />
                        {contact.phone}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

export function AmbientLayer({
  mode = "hero",
}: {
  mode?: "hero" | "menu" | "404";
}) {
  const homeHero = mode === "hero";
  const theme = mode === "menu" ? "dark" : homeHero ? "light-page" : "light";
  return (
    <div className={`ambient-layer ambient-${mode}`}>
      <AdaptiveOrbit theme={theme} interactive={!homeHero} />
    </div>
  );
}

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () =>
      setProgress(
        window.scrollY /
          Math.max(
            document.documentElement.scrollHeight - window.innerHeight,
            1,
          ),
      );
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div
      className="scroll-progress"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
}
export function FloatingActions() {
  const [top, setTop] = useState(false);
  useEffect(() => {
    const f = () => setTop(window.scrollY > 500);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <a
        className="floating-whatsapp"
        href={contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <BrandIcon brand="WhatsApp" size={21} />
      </a>
      {top && (
        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <ArrowDown size={17} />
        </button>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo light />
            <p>
              One direct partner for design, code and the support that keeps
              your product moving.
            </p>
            <div className="social-row">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <BrandIcon brand="GitHub" size={20} />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <BrandIcon brand="LinkedIn" size={20} />
              </a>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <BrandIcon brand="WhatsApp" size={20} />
              </a>
              <a href={`mailto:${contact.email}`} aria-label="Email Symplyn">
                <Mail size={20} />
              </a>
            </div>
          </div>
          <div className="footer-links">
            <div>
              <b>Company</b>
              <Link to="/about">About</Link>
              <Link to="/why-us">Why Us</Link>
              <Link to="/process">Process</Link>
              <Link to="/work">Work</Link>
            </div>
            <div>
              <b>Services</b>
              {services.slice(0, 5).map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`}>
                  {s.title}
                </Link>
              ))}
            </div>
            <div>
              <b>More services</b>
              {services.slice(5).map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`}>
                  {s.title}
                </Link>
              ))}
            </div>
            <div>
              <b>Contact</b>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.phone}
              </a>
              <span>{contact.location}</span>
              <a
                href={platformLinks.upwork}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="brand-icon-slot">
                  <BrandIcon brand="Upwork" size={20} />
                </span>
                Upwork ↗
              </a>
              <a
                href={platformLinks.fiverr}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="brand-icon-slot">
                  <BrandIcon brand="Fiverr" size={20} />
                </span>
                Fiverr ↗
              </a>
              <a
                href={platformLinks.contra}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="brand-icon-slot">
                  <BrandIcon brand="Contra" size={20} />
                </span>
                Contra ↗
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom" data-reveal="off">
  <span>© 2026 Symplyn. All rights reserved.</span>

  <div>
    <Link to="/privacy-policy">Privacy Policy</Link>
    <Link to="/terms-and-conditions">Terms & Conditions</Link>
    <Link to="/cookie-policy">Cookie Policy</Link>
    <Link to="/refund-policy">Refund Policy</Link>
    <Link to="/disclaimer">Disclaimer</Link>
  </div>

  <span>Rajkot → Worldwide</span>
</div>
      </div>
    </footer>
  );
}

type RouteCurtainProps = {
  requestId: number | null;
  onCovered: (id: number) => Promise<boolean>;
  onComplete: (id: number) => void;
};
export function RouteCurtain({
  requestId,
  onCovered,
  onComplete,
}: RouteCurtainProps) {
  const curtainRef = useRef<HTMLDivElement>(null);
  const runId = useRef(0);
  const handlers = useRef({ onCovered, onComplete });
  useIsoLayoutEffect(() => {
    handlers.current = { onCovered, onComplete };
  }, [onCovered, onComplete]);
  useIsoLayoutEffect(() => {
    const panel = curtainRef.current;
    if (!panel) return;
    if (requestId === null) {
      delete document.body.dataset.routeCoveredAt;
      panel.style.visibility = "hidden";
      panel.style.pointerEvents = "none";
      panel.style.transform = "translate3d(-100%,0,0)";
      document.documentElement.classList.remove("route-transition");
      document.body.classList.remove("route-transition");
      if (document.body.dataset.routeReady !== "true") {
        document.body.dataset.routeReady = "true";
        window.dispatchEvent(new Event("symplyn:route-ready"));
      }
      return;
    }

    const run = ++runId.current;
    let cancelled = false;
    let completed = false;
    let routeReadySignalled = false;
    let failsafe = 0;
    let animation: Animation | undefined;
    let swapPromise: Promise<boolean> | null = null;
    const live = () => !cancelled && run === runId.current;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? 300
      : 550;
    const easing = "cubic-bezier(0.76, 0, 0.24, 1)";
    const markRouteReady = () => {
      if (routeReadySignalled) return;
      routeReadySignalled = true;
      document.body.dataset.routeReady = "true";
      window.dispatchEvent(new Event("symplyn:route-ready"));
    };

    const release = () => {
      if (!live() || completed) return;
      completed = true;
      window.clearTimeout(failsafe);
      document.removeEventListener("visibilitychange", onVisibility);
      delete document.body.dataset.routeCoveredAt;
      markRouteReady();
      document.documentElement.classList.remove("route-transition");
      document.body.classList.remove("route-transition");
      panel.style.visibility = "hidden";
      panel.style.pointerEvents = "none";
      panel.style.transform = "translate3d(-100%,0,0)";
      window.dispatchEvent(new Event("symplyn:curtain-exited"));
      handlers.current.onComplete(requestId);
    };

    const swapAtCover = () => {
      if (swapPromise) return swapPromise;
      swapPromise = (async () => {
        let accepted = true;
        try {
          accepted = await handlers.current.onCovered(requestId);
        } catch {
          accepted = true;
        }
        if (!live() || !accepted) return false;
        document.body.dataset.routeCoveredAt = String(performance.now());
        markRouteReady();
        window.dispatchEvent(new Event("symplyn:route-covered"));
        return true;
      })();
      return swapPromise;
    };

    const uncover = async () => {
      if (!live() || completed) return;
      if (document.hidden) {
        release();
        return;
      }
      try {
        animation = panel.animate(
          [
            { transform: "translate3d(0,0,0)" },
            { transform: "translate3d(-100%,0,0)" },
          ],
          { duration, easing, fill: "both" },
        );
        await animation.finished;
      } catch {
        /* Fail open if the browser cancels a curtain animation. */
      }
      if (!live()) return;
      release();
    };

    const forceFinish = async () => {
      if (!live() || completed) return;
      window.clearTimeout(failsafe);
      animation?.cancel();
      animation = undefined;
      panel.style.visibility = "visible";
      panel.style.pointerEvents = "auto";
      panel.style.transform = "translate3d(0,0,0)";
      const accepted = await swapAtCover();
      if (!accepted || !live()) return;
      await uncover();
    };

    const onVisibility = () => {
      if (document.hidden) void forceFinish();
    };
    delete document.body.dataset.routeCoveredAt;
    document.body.dataset.routeReady = "false";
    document.documentElement.classList.add("route-transition");
    document.body.classList.add("route-transition");
    const currentTransform = getComputedStyle(panel).transform;
    panel.getAnimations().forEach((item) => item.cancel());
    panel.style.visibility = "visible";
    panel.style.pointerEvents = "auto";
    if (!panel.style.transform)
      panel.style.transform =
        currentTransform === "none"
          ? "translate3d(-100%,0,0)"
          : currentTransform;
    document.addEventListener("visibilitychange", onVisibility);
    failsafe = window.setTimeout(() => {
      void forceFinish();
    }, 4700);

    const wipe = async () => {
      try {
        const from = getComputedStyle(panel).transform;
        animation = panel.animate(
          [
            { transform: from === "none" ? "translate3d(-100%,0,0)" : from },
            { transform: "translate3d(0,0,0)" },
          ],
          { duration, easing, fill: "both" },
        );
        await animation.finished;
        if (!live()) return;
        panel.style.transform = "translate3d(0,0,0)";
        animation.cancel();
        const accepted = await swapAtCover();
        if (!accepted || !live()) return;
        await uncover();
      } catch {
        if (live()) void forceFinish();
      }
    };
    void wipe();
    return () => {
      cancelled = true;
      ++runId.current;
      window.clearTimeout(failsafe);
      document.removeEventListener("visibilitychange", onVisibility);
      if (panel.isConnected && !completed) {
        const position = getComputedStyle(panel).transform;
        animation?.cancel();
        if (position !== "none") panel.style.transform = position;
      } else animation?.cancel();
    };
  }, [requestId]);
  return (
    <div ref={curtainRef} className="route-curtain" aria-hidden="true">
      <RingGraphic large variant="menu" />
    </div>
  );
}
export function Shell({
  children,
  activePath,
  routeKey,
  routeTransitionId,
  onRouteCovered,
  onRouteComplete,
}: {
  children: ReactNode;
  activePath: string;
  routeKey: string;
  routeTransitionId: number | null;
  onRouteCovered: (id: number) => Promise<boolean>;
  onRouteComplete: (id: number) => void;
}) {
  const prerendered =
    typeof document !== "undefined" &&
    document.documentElement.dataset.prerendered === "true";
  const forceIntro =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("intro") === "1";
  const visited =
    typeof window !== "undefined" &&
    Boolean(sessionStorage.getItem("symplyn-loaded"));
  const initiallyLoaded = !prerendered && !forceIntro && visited;
  const [loaded, setLoaded] = useState(initiallyLoaded);
  const [repeatVisit, setRepeatVisit] = useState(initiallyLoaded);
  useEffect(() => {
    if (!prerendered) return;
    if (!forceIntro && sessionStorage.getItem("symplyn-loaded")) {
      setLoaded(true);
      setRepeatVisit(true);
    }
    document.documentElement.removeAttribute("data-prerendered");
  }, []);
  const finishIntro = useCallback(() => setLoaded(true), []);
  const mainClass = loaded
    ? `intro-ready ${repeatVisit ? "repeat-visit" : ""}`
    : "is-loading";
  return (
    <>
      <Loader onDone={finishIntro} />
      <NetworkGuard />
      <Navigation activePath={activePath} />
      <RouteCurtain
        requestId={routeTransitionId}
        onCovered={onRouteCovered}
        onComplete={onRouteComplete}
      />
      <main className={mainClass}>
        <PageReveal routeKey={routeKey}>{children}</PageReveal>
      </main>
      <PageReveal routeKey={routeKey}>
        <Footer />
      </PageReveal>
    </>
  );
}

export function NetworkGuard() {
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    const goOffline = () => {
      if (location.pathname !== "/offline") {
        sessionStorage.setItem("symplyn-last-page", location.pathname);
        navigate("/offline");
      }
    };
    const goOnline = async () => {
      try {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 3000);
        await fetch(`/favicon.png?online=${Date.now()}`, {
          method: "HEAD",
          cache: "no-store",
          signal: controller.signal,
        });
        window.clearTimeout(timer);
        if (location.pathname === "/offline")
          navigate(sessionStorage.getItem("symplyn-last-page") || "/");
      } catch {}
    };
    if (!navigator.onLine) goOffline();
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, [location.pathname, navigate]);
  return null;
}
