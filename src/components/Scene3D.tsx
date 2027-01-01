import { useRef } from 'react';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  accent?: string;
  maxTilt?: number;
  liftY?: number;
  as?: 'div' | 'article';
  style?: CSSProperties;
}

/**
 * Interactive pointer-reactive 3D surface with physical obsidian bevel depth and specular light tracking.
 */
export const Tilt3DCard = ({
  children,
  className = '',
  accent = 'rgba(215, 226, 234, 0.36)',
  maxTilt = 4.5,
  liftY = -6,
  as = 'div',
  style,
}: Tilt3DCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia?.('(pointer: fine)').matches) return;

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const rx = ((0.5 - py) * 2 * maxTilt).toFixed(2);
      const ry = ((px - 0.5) * 2 * maxTilt).toFixed(2);

      el.style.setProperty('--rx', `${rx}deg`);
      el.style.setProperty('--ry', `${ry}deg`);
      el.style.setProperty('--ty', `${liftY}px`);
      el.style.setProperty('--sx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--sy', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--spot-o', '0.1');
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--ty', '0px');
    el.style.setProperty('--spot-o', '0');
  };

  const Tag = as === 'article' ? 'article' : 'div';

  return (
    <Tag
      ref={cardRef as never}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`tilt-3d-surface group/t3d relative rounded-2xl border border-white/[0.08] shadow-[0_24px_54px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-12px_22px_rgba(0,0,0,0.34)] hover:border-white/[0.18] ${className}`}
      style={style}
    >
      {/* Top specular highlight streak */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 z-20 h-px opacity-65 transition-opacity duration-300 group-hover/t3d:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
      {/* Dynamic cursor light reflection */}
      <span
        aria-hidden="true"
        className="tilt-3d-spotlight pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
      />
      {children}
    </Tag>
  );
};

interface SectionBackdrop3DProps {
  glowPosition?: string;
  accentGlow?: string;
}

/**
 * Architectural coordinate grid + subtle ambient spotlight providing 3D spatial depth for content sections.
 */
export const SectionBackdrop3D = ({
  glowPosition = '50% 18%',
  accentGlow = 'rgba(187, 204, 215, 0.085)',
}: SectionBackdrop3DProps) => (
  <>
    <div aria-hidden="true" className="section-grid-surface pointer-events-none absolute inset-0" />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(circle at ${glowPosition}, ${accentGlow} 0%, rgba(126, 184, 247, 0.03) 34%, transparent 66%)`,
      }}
    />
  </>
);

interface SectionHeader3DProps {
  eyebrow: string;
  title: string;
  countLabel?: string;
  emblem: ReactNode;
  flankLeft?: ReactNode;
  flankRight?: ReactNode;
  accent?: string;
  titleStyle?: CSSProperties;
}

/**
 * Executive section header featuring a machined 3D obsidian emblem badge and optional flanking 3D prisms.
 */
export const SectionHeader3D = ({
  eyebrow,
  title,
  countLabel,
  emblem,
  flankLeft,
  flankRight,
  accent = 'rgba(215, 226, 234, 0.65)',
  titleStyle = { fontSize: 'clamp(3rem, 12vw, 120px)' },
}: SectionHeader3DProps) => (
  <div className="relative mb-16 flex flex-col items-center gap-4 sm:mb-20 md:mb-24">
    {flankLeft && (
      <div
        aria-hidden="true"
        className="hero-float-a pointer-events-none absolute left-[4%] top-4 hidden opacity-70 lg:block xl:left-[8%]"
      >
        {flankLeft}
      </div>
    )}
    {flankRight && (
      <div
        aria-hidden="true"
        className="hero-float-b pointer-events-none absolute right-[4%] top-4 hidden opacity-70 lg:block xl:right-[8%]"
      >
        {flankRight}
      </div>
    )}

    {/* 3D Obsidian Emblem Cube */}
    <div className="prism-ambient-tilt relative mb-2 select-none">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-[3px] translate-y-[5px] rounded-2xl bg-[#050608] ring-1 ring-white/[0.06]"
      />
      <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/[0.18] bg-gradient-to-br from-[#232833] via-[#151820] to-[#0D0F14] shadow-[0_18px_36px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.28)]">
        <span
          aria-hidden="true"
          className="absolute inset-x-2.5 top-0 h-px opacity-85"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-[4px] rounded-[0.75rem] border border-white/[0.06] bg-white/[0.02]"
        />
        <div className="relative z-10 drop-shadow-[0_6px_12px_rgba(0,0,0,0.6)]">{emblem}</div>
      </div>
    </div>

    <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#D7E2EA]/35">
      {eyebrow}
    </span>

    <h2
      className="hero-heading text-center font-black uppercase leading-none tracking-tight text-[#D7E2EA]"
      style={titleStyle}
    >
      {title}
    </h2>

    {countLabel && (
      <div className="mt-1 flex items-center gap-4">
        <div className="h-px w-12 bg-[#D7E2EA]/15" />
        <span className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3.5 py-1 text-[10px] uppercase tracking-[0.3em] text-[#D7E2EA]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          {countLabel}
        </span>
        <div className="h-px w-12 bg-[#D7E2EA]/15" />
      </div>
    )}
  </div>
);

/**
 * Compact decorative floating 3D obsidian cube for section header flanks on desktop screens.
 */
export const Flank3DPrism = ({
  icon,
  tilt = '-rotate-6',
}: {
  icon: ReactNode;
  tilt?: string;
}) => (
  <div className={`relative ${tilt} select-none`}>
    <div
      aria-hidden="true"
      className="absolute inset-0 translate-x-[3px] translate-y-[5px] rounded-2xl bg-[#050608] ring-1 ring-white/[0.06]"
    />
    <div className="relative grid h-16 w-16 place-items-center rounded-2xl border border-white/[0.15] bg-gradient-to-br from-[#202530]/90 via-[#13161E]/95 to-[#0B0D12] shadow-[0_20px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.22)]">
      <span
        aria-hidden="true"
        className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-[#D7E2EA]/45 to-transparent"
      />
      <div className="relative z-10 opacity-90 drop-shadow-[0_6px_12px_rgba(0,0,0,0.55)]">{icon}</div>
    </div>
  </div>
);
