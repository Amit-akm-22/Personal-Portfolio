import { motion, useInView, useReducedMotion } from 'framer-motion';
import type { ReactNode, CSSProperties, ComponentType } from 'react';
import { useRef, useState, useEffect } from 'react';

type SupportedTag = 'div' | 'section' | 'article' | 'header' | 'footer' | 'span' | 'p';

const MOTION_COMPONENTS: Record<SupportedTag, ComponentType<any>> = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  footer: motion.footer,
  span: motion.span,
  p: motion.p,
};

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: SupportedTag;
  className?: string;
  style?: CSSProperties;
  immediate?: boolean;
}

const FadeIn = ({
  children,
  delay = 0,
  duration = 0.55,
  x = 0,
  y = 24,
  as = 'div',
  className,
  style,
  immediate = false,
}: FadeInProps) => {
  const MotionComponent = MOTION_COMPONENTS[as] || motion.div;
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, {
    once: true,
    amount: 0,
    margin: '120px 0px 120px 0px',
  });
  const [visible, setVisible] = useState(Boolean(immediate || prefersReducedMotion));

  useEffect(() => {
    if (immediate || prefersReducedMotion || isInView) {
      setVisible(true);
    }
  }, [immediate, prefersReducedMotion, isInView]);

  // Safety guard: check bounding rect and fallback timer so elements can never get stuck at opacity: 0
  useEffect(() => {
    if (visible) return;

    const checkPosition = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 140) {
        setVisible(true);
      }
    };

    checkPosition();

    const cappedDelay = Math.min(delay, 0.35);
    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 1200 + cappedDelay * 1000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [visible, delay]);

  if (prefersReducedMotion) {
    const Tag = as;
    return (
      <Tag className={className} style={style}>
        {children}
      </Tag>
    );
  }

  const effectiveDelay = immediate ? Math.min(delay, 0.4) : Math.min(delay, 0.3);
  const effectiveDuration = Math.min(duration, 0.6);

  return (
    <MotionComponent
      ref={ref}
      initial={immediate ? { opacity: 0, x, y } : { opacity: 0, x, y }}
      animate={visible ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x, y }}
      transition={{
        delay: effectiveDelay,
        duration: effectiveDuration,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </MotionComponent>
  );
};

export default FadeIn;
