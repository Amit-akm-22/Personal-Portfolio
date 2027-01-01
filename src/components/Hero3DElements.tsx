import type { ReactNode } from 'react';

/**
 * Isometric 3D stacked layers SVG representing scalable full-stack architecture.
 */
export const IsometricLayers3DIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
    <defs>
      <linearGradient id="isoTop" x1="12" y1="10" x2="52" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#D7E2EA" />
        <stop offset="100%" stopColor="#8CA4B8" />
      </linearGradient>
      <linearGradient id="isoMid" x1="12" y1="23" x2="52" y2="41" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9EC5EE" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#465A6E" stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id="isoBase" x1="12" y1="36" x2="52" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#5C6C7D" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#232B35" stopOpacity="0.95" />
      </linearGradient>
    </defs>

    {/* Bottom plane */}
    <path d="M32 35L52 44.5L32 54L12 44.5L32 35Z" fill="url(#isoBase)" />
    <path d="M32 35L52 44.5L32 54L12 44.5L32 35Z" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />

    {/* Middle plane */}
    <path d="M32 23L52 32.5L32 42L12 32.5L32 23Z" fill="url(#isoMid)" />
    <path d="M32 23L52 32.5L32 42L12 32.5L32 23Z" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />

    {/* Top machined metallic plane */}
    <path d="M32 10L52 19.5L32 29L12 19.5L32 10Z" fill="url(#isoTop)" />
    <path d="M12 19.5L32 29L52 19.5" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" />
  </svg>
);

/**
 * Isometric 3D faceted crystal core SVG representing AI, LLM & RAG intelligence.
 */
export const IsometricNeuralCore3DIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
    <defs>
      <linearGradient id="coreLeft" x1="14" y1="20" x2="32" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#94A7B8" />
        <stop offset="100%" stopColor="#262F3A" />
      </linearGradient>
      <linearGradient id="coreRight" x1="50" y1="20" x2="32" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#5D6E80" />
        <stop offset="100%" stopColor="#161B22" />
      </linearGradient>
      <linearGradient id="coreTop" x1="16" y1="10" x2="48" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#B8CCE0" />
      </linearGradient>
      <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#E6F2FF" stopOpacity="0.95" />
        <stop offset="55%" stopColor="#7EB8F7" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#7EB8F7" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Subtle orbital ring */}
    <ellipse
      cx="32"
      cy="33"
      rx="24"
      ry="9"
      transform="rotate(-18 32 33)"
      stroke="rgba(215,226,234,0.38)"
      strokeWidth="1.2"
      strokeDasharray="4 3"
    />

    {/* 3D Isometric Cube */}
    <path d="M32 11L49 20.5L32 30L15 20.5L32 11Z" fill="url(#coreTop)" />
    <path d="M15 20.5L32 30V51L15 41.5V20.5Z" fill="url(#coreLeft)" />
    <path d="M49 20.5L32 30V51L49 41.5V20.5Z" fill="url(#coreRight)" />

    {/* Specular edge highlights */}
    <path d="M32 30V51M15 20.5L32 30L49 20.5" stroke="rgba(255,255,255,0.65)" strokeWidth="1.15" />
    <path d="M32 11L49 20.5V41.5L32 51L15 41.5V20.5L32 11Z" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />

    {/* Inner luminous node */}
    <circle cx="32" cy="20.5" r="7" fill="url(#coreGlow)" />
    <circle cx="32" cy="20.5" r="2.2" fill="#FFFFFF" />
  </svg>
);

/**
 * 3D metallic code brackets & bevelled surface SVG representing software engineering.
 */
export const IsometricCode3DIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
    <defs>
      <linearGradient id="codeMetal" x1="16" y1="14" x2="48" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#CFDDE8" />
        <stop offset="100%" stopColor="#6D7E8F" />
      </linearGradient>
      <linearGradient id="codeDepth" x1="16" y1="18" x2="48" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#435262" />
        <stop offset="100%" stopColor="#1B222B" />
      </linearGradient>
    </defs>

    {/* Extruded back depth layer */}
    <g transform="translate(2.5, 3)" stroke="url(#codeDepth)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 22L13 32L23 42" />
      <path d="M41 22L51 32L41 42" />
      <path d="M35 18L29 46" />
    </g>

    {/* Brushed silver foreground glyphs */}
    <g stroke="url(#codeMetal)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 22L13 32L23 42" />
      <path d="M41 22L51 32L41 42" />
      <path d="M35 18L29 46" />
    </g>
  </svg>
);

/**
 * 3D extruded metallic briefcase SVG representing Career Experience.
 */
export const IsometricBriefcase3DIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" className="h-8 w-8" aria-hidden="true">
    <defs>
      <linearGradient id="briefFront" x1="12" y1="20" x2="52" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E6EEF5" />
        <stop offset="55%" stopColor="#8CA0B3" />
        <stop offset="100%" stopColor="#3B4856" />
      </linearGradient>
      <linearGradient id="briefTop" x1="12" y1="18" x2="52" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#9DB3C9" />
      </linearGradient>
    </defs>
    <path d="M24 18V14.5C24 13.1 25.1 12 26.5 12H37.5C38.9 12 40 13.1 40 14.5V18" stroke="#D7E2EA" strokeWidth="2.8" strokeLinecap="round" />
    <rect x="11" y="21" width="42" height="30" rx="6" fill="url(#briefFront)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
    <path d="M11 26C11 22.7 13.7 20 17 20H47C50.3 20 53 22.7 53 26V31C46.5 34.2 39.5 35.5 32 35.5C24.5 35.5 17.5 34.2 11 31V26Z" fill="url(#briefTop)" fillOpacity="0.92" />
    <rect x="28" y="31" width="8" height="7" rx="2" fill="#131720" stroke="#FFFFFF" strokeWidth="1.2" />
  </svg>
);

/**
 * 3D isometric academic prism SVG representing Education & CS Foundations.
 */
export const IsometricAcademic3DIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" className="h-8 w-8" aria-hidden="true">
    <defs>
      <linearGradient id="acadCap" x1="10" y1="14" x2="54" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="60%" stopColor="#D7E2EA" />
        <stop offset="100%" stopColor="#6D849C" />
      </linearGradient>
      <linearGradient id="acadBase" x1="18" y1="30" x2="46" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7EB8F7" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#28323F" />
      </linearGradient>
    </defs>
    <path d="M19 31V41.5C19 45.2 24.8 48.5 32 48.5C39.2 48.5 45 45.2 45 41.5V31" fill="url(#acadBase)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
    <path d="M32 13L54 24L32 35L10 24L32 13Z" fill="url(#acadCap)" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" />
    <path d="M51 26V40" stroke="#7EB8F7" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="51" cy="42" r="2.2" fill="#D7E2EA" />
  </svg>
);

/**
 * 3D metallic crest & trophy SVG representing Hackathon Wins & Achievements.
 */
export const IsometricTrophy3DIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" className="h-8 w-8" aria-hidden="true">
    <defs>
      <linearGradient id="trophyCup" x1="18" y1="12" x2="46" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#D7E2EA" />
        <stop offset="100%" stopColor="#5D7084" />
      </linearGradient>
    </defs>
    <path d="M19 18H12C12 25.5 15.5 30 20.5 31" stroke="#9AB0C4" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M45 18H52C52 25.5 48.5 30 43.5 31" stroke="#9AB0C4" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M19 13H45V25C45 32.5 39.2 38.5 32 38.5C24.8 38.5 19 32.5 19 25V13Z" fill="url(#trophyCup)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
    <path d="M32 38.5V47" stroke="#D7E2EA" strokeWidth="3.5" />
    <path d="M22 47H42L45 52H19L22 47Z" fill="#465564" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
    <circle cx="32" cy="23" r="3.5" fill="#7EB8F7" fillOpacity="0.85" />
  </svg>
);

/**
 * 3D isometric verified shield & seal SVG representing Credentials & Certificates.
 */
export const IsometricShield3DIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" className="h-8 w-8" aria-hidden="true">
    <defs>
      <linearGradient id="shieldFace" x1="14" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#B8CADB" />
        <stop offset="100%" stopColor="#3B4958" />
      </linearGradient>
    </defs>
    <path
      d="M32 10L50 17.5V31.5C50 43.2 42.2 51.4 32 55C21.8 51.4 14 43.2 14 31.5V17.5L32 10Z"
      fill="url(#shieldFace)"
      stroke="rgba(255,255,255,0.5)"
      strokeWidth="1.3"
    />
    <path d="M32 14.5L45.5 20.2V31.5C45.5 40.4 39.6 46.8 32 49.8V14.5Z" fill="rgba(16,20,28,0.32)" />
    <path d="M25 32.5L30 37.5L40 26.5" stroke="#0C0F14" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M25 32L30 37L40 26" stroke="#7EB8F7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * 3D isometric connected nodes SVG representing Digital Profiles & Network.
 */
export const IsometricNetwork3DIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" className="h-8 w-8" aria-hidden="true">
    <defs>
      <linearGradient id="netSphere" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#B4C7D8" />
        <stop offset="100%" stopColor="#3B4958" />
      </linearGradient>
    </defs>
    <path d="M20 20L45 18M20 20L24 46M45 18L44 42M24 46L44 42M20 20L44 42" stroke="rgba(215,226,234,0.45)" strokeWidth="1.8" />
    <circle cx="20" cy="20" r="6" fill="url(#netSphere)" stroke="rgba(255,255,255,0.5)" />
    <circle cx="45" cy="18" r="5" fill="#7EB8F7" fillOpacity="0.88" stroke="rgba(255,255,255,0.55)" />
    <circle cx="44" cy="42" r="5.5" fill="url(#netSphere)" stroke="rgba(255,255,255,0.4)" />
    <circle cx="24" cy="46" r="4.5" fill="#5D7084" stroke="rgba(255,255,255,0.35)" />
  </svg>
);

/**
 * 3D extruded glass envelope prism SVG representing Contact / Messaging.
 */
export const IsometricMessage3DIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" className="h-8 w-8" aria-hidden="true">
    <defs>
      <linearGradient id="msgBody" x1="12" y1="18" x2="52" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#C1D2E1" />
        <stop offset="100%" stopColor="#3E4D5D" />
      </linearGradient>
    </defs>
    <rect x="10" y="17" width="44" height="30" rx="6" fill="url(#msgBody)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
    <path d="M12 20L32 35L52 20" stroke="#11151D" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 19L32 34L52 19" stroke="#7EB8F7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface Obsidian3DModuleProps {
  icon: ReactNode;
  label: string;
  tiltClass: string;
  floatClass: string;
  positionClass: string;
  accent?: string;
}

/**
 * Tactile 3D-extruded obsidian glass icon module with physical bevel thickness and soft ambient float.
 */
export const Obsidian3DModule = ({
  icon,
  label,
  tiltClass,
  floatClass,
  positionClass,
  accent = 'rgba(215, 226, 234, 0.55)',
}: Obsidian3DModuleProps) => {
  return (
    <div className={`pointer-events-none absolute z-20 select-none ${positionClass}`}>
      <div className={floatClass}>
        <div
          className={`relative flex flex-col items-center gap-2 ${tiltClass}`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* 3D extruded base depth plate */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-[4px] translate-y-[6px] rounded-[1.15rem] bg-[#06070A] ring-1 ring-white/[0.06] blur-[0.3px]"
            />

            {/* Primary machined obsidian prism face */}
            <div className="relative grid h-16 w-16 place-items-center rounded-[1.15rem] border border-white/[0.18] bg-gradient-to-br from-[#232732]/90 via-[#151820]/95 to-[#0D0F14]/98 shadow-[0_24px_45px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-10px_18px_rgba(0,0,0,0.5)] backdrop-blur-xl">
              {/* Top specular light streak */}
              <span
                aria-hidden="true"
                className="absolute inset-x-3 top-0 h-px opacity-80"
                style={{
                  background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
                }}
              />
              {/* Inner recessed bezel */}
              <span
                aria-hidden="true"
                className="absolute inset-[5px] rounded-[0.85rem] border border-white/[0.06] bg-white/[0.02]"
              />
              <div className="relative z-10 drop-shadow-[0_8px_16px_rgba(0,0,0,0.65)]">
                {icon}
              </div>
            </div>
          </div>

          {/* Crisp architectural micro-label */}
          <span className="rounded-full border border-white/10 bg-[#101218]/85 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D7E2EA]/75 shadow-[0_8px_20px_rgba(0,0,0,0.45)] backdrop-blur-md">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};
