import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export interface DockItem {
  label: string;
  href: string;
  icon: ComponentType<{ size?: number }>;
}

interface AnimatedDockProps {
  items: DockItem[];
  className?: string;
}

const MouseContext = createContext({ x: 0 });

interface DockIconProps {
  item: DockItem;
}

function DockIcon({ item }: DockIconProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mouse = useContext(MouseContext);

  const distance = useMotionValue(Infinity);

  useEffect(() => {
    if (!ref.current || mouse.x === 0) {
      distance.set(Infinity);
      return;
    }

    const iconRect = ref.current.getBoundingClientRect();
    const containerRect =
      ref.current.parentElement?.getBoundingClientRect();

    if (!containerRect) return;

    const iconCenter = iconRect.left + iconRect.width / 2;
    const mouseAbsolute = containerRect.left + mouse.x;

    distance.set(Math.abs(mouseAbsolute - iconCenter));
  }, [mouse.x, distance]);

  const width = useTransform(distance, [0, 100], [62, 48]);

  const springWidth = useSpring(width, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const scale = useTransform(springWidth, [48, 62], [1, 1.2]);

  const springScale = useSpring(scale, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const Icon = item.icon;

  const external =
    item.href.startsWith("http") || item.href.startsWith("mailto:");

  return (
    <motion.a
      ref={ref}
      href={item.href}
      aria-label={item.label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      style={{
        width: springWidth,
      }}
      className="
        aspect-square
        rounded-full
        bg-neutral-700
        grid
        place-items-center
        text-neutral-200
        transition-colors
        hover:bg-neutral-600
      "
    >
      <motion.div
        style={{
          scale: springScale,
        }}
      >
        <Icon size={22} />
      </motion.div>
    </motion.a>
  );
}

export default function AnimatedDock({
  items,
  className = "",
}: AnimatedDockProps) {
  const [mouse, setMouse] = useState({ x: 0 });

  return (
    <MouseContext.Provider value={mouse}>
      <div
        onMouseMove={(e) => {
          const { left } = e.currentTarget.getBoundingClientRect();

          setMouse({
            x: e.clientX - left,
          });
        }}
        onMouseLeave={() => setMouse({ x: 0 })}
       className={`
  inline-flex
  items-end
  gap-3
  ${className}
`}
      >
        {items.map((item) => (
          <DockIcon
            key={item.label}
            item={item}
          />
        ))}
      </div>
    </MouseContext.Provider>
  );
}