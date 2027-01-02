import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileText, Github, Linkedin, Mail, Phone, X } from 'lucide-react';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import {
  IsometricCode3DIcon,
  IsometricLayers3DIcon,
  IsometricNeuralCore3DIcon,
  Obsidian3DModule,
} from './Hero3DElements';
import { useContent } from '../lib/ContentContext';
import { normalizeExternalUrl } from '../lib/api';

const RESUME_URL =
  'https://drive.google.com/file/d/1V8h4PXEaCsn7WHSqZ62XAPbtZoB26Ue9/view?usp=sharing';

const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '/projects' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Certificates', href: '/certificates' },
  { label: 'Contact', href: '#contact' },
];

const HeroSection = () => {
  const { content } = useContent();
  const profile = content.profile;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  // Subtle GPU-friendly pointer depth parallax on desktop pointers
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (reduced || !finePointer) return;

    let rafId = 0;
    const handlePointerMove = (e: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        setPointer({ x: nx, y: ny });
      });
    };

    const handleMouseLeave = () => setPointer({ x: 0, y: 0 });

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const githubHref = normalizeExternalUrl(profile?.githubUrl) || 'https://github.com/Amit-akm-22';
  const linkedinHref = normalizeExternalUrl(profile?.linkedinUrl) || 'https://www.linkedin.com/in/amit-manmode-5b1a23328';
  const emailValue = profile?.email || 'amit.akm.work@gmail.com';
  const phoneValue = profile?.phone || '+91 6264677098';
  const telHref = `tel:${phoneValue.replace(/[^\d+]/g, '')}`;

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: githubHref, external: true },
    { icon: Linkedin, label: 'LinkedIn', href: linkedinHref, external: true },
    { icon: Mail, label: 'Email', href: `mailto:${emailValue}`, external: false },
    { icon: Phone, label: 'Phone', href: telHref, external: false },
  ];

  const scrollToSection = (sectionId: string) => {
    const targetEl = document.getElementById(sectionId);
    if (!targetEl) return;
    setMobileMenuOpen(false);
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Fixed Navigation Bar (remains pinned to the viewport top while scrolling) */}
      <div
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.07] bg-[#090B0E]/82 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'bg-transparent'
        }`}
      >
        <header
          id="hero-navbar"
          className={`relative mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 transition-all duration-300 md:px-10 ${
            scrolled ? 'py-3 md:py-3.5' : 'pt-5 pb-3 md:pt-7 md:pb-3.5'
          }`}
        >
          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#141720]/90 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white shadow-[0_8px_20px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl transition hover:border-white/35 hover:bg-white/15 lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-hero-menu"
          >
            {mobileMenuOpen ? (
              <X size={15} strokeWidth={2} />
            ) : (
              <span className="flex h-3 w-4 flex-col justify-between" aria-hidden="true">
                <span className="h-[1.5px] w-full rounded-full bg-current" />
                <span className="h-[1.5px] w-3/4 rounded-full bg-current" />
                <span className="h-[1.5px] w-full rounded-full bg-current" />
              </span>
            )}
            Menu
          </button>

          {/* Frosted Obsidian Glass Navigation Capsule */}
          <nav
            aria-label="Primary navigation"
            className="relative hidden items-center gap-1 rounded-full border border-white/[0.13] bg-[#12151C]/88 p-2 shadow-[0_16px_36px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl lg:flex"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#D7E2EA]/40 to-transparent"
            />
            {NAV_LINKS.map((link) => {
              const itemClasses =
                'relative rounded-full px-3.5 xl:px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#D7E2EA]/80 transition-all duration-200 hover:bg-white/[0.09] hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]';
              return link.href.startsWith('#') ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => scrollToSection(link.href.slice(1))}
                  className={itemClasses}
                >
                  {link.label}
                </button>
              ) : (
                <Link key={link.label} to={link.href} className={itemClasses}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: 3D Bevelled Contact CTA Pill */}
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="group relative inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-gradient-to-b from-[#202530]/95 to-[#11141B]/95 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EEF4F8] shadow-[0_12px_28px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.24)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:text-white sm:px-5 sm:py-2.5 sm:text-xs"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#D7E2EA]/50 to-transparent"
            />
            <span>Email me</span>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-white/[0.1] text-[#D7E2EA] transition duration-300 group-hover:bg-white/[0.2] group-hover:text-white">
              <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
            </span>
          </button>

          {mobileMenuOpen && (
            <div
              id="mobile-hero-menu"
              className="absolute left-6 right-6 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-2xl border border-white/15 bg-[#0E1117]/95 shadow-[0_28px_80px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl lg:hidden"
            >
              <div className="grid divide-y divide-white/[0.08]">
                {NAV_LINKS.map((link, index) => {
                  const rowContent = (
                    <>
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-[#7EB8F7]/70">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{link.label}</span>
                      </span>
                      <ArrowUpRight size={14} className="text-[#D7E2EA]/45" />
                    </>
                  );
                  const rowClasses =
                    'flex w-full items-center justify-between px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-[0.18em] text-[#D7E2EA]/85 transition hover:bg-white/[0.08] hover:text-white';
                  return link.href.startsWith('#') ? (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => scrollToSection(link.href.slice(1))}
                      className={rowClasses}
                    >
                      {rowContent}
                    </button>
                  ) : (
                    <Link
                      key={link.label}
                      to={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={rowClasses}
                    >
                      {rowContent}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </header>
      </div>

      <section
        id="hero"
        className="relative flex min-h-screen w-full flex-col overflow-hidden bg-gradient-to-br from-[#0d0f14] via-[#0b0b0e] to-black md:h-screen md:min-h-[640px]"
      >
        {/* Subtle architectural coordinate grid & atmospheric studio lighting */}
        <div className="hero-grid-surface pointer-events-none absolute inset-0" />
        <div
          className="hero-aura-pulse pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 74% 55%, rgba(187, 204, 215, 0.16) 0%, rgba(126, 184, 247, 0.06) 28%, rgba(100, 105, 115, 0.04) 48%, transparent 72%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 45%, rgba(215, 226, 234, 0.05) 0%, transparent 45%)',
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-transparent to-black/35" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/55 to-transparent" />

        {/* Fixed navbar height spacer so hero content starts strictly below the navbar */}
        <div aria-hidden="true" className="h-[74px] shrink-0 md:h-[92px]" />

      {/* Hero Body (flex-1 min-h-0 guarantees portrait fits inside remaining hero height below navbar) */}
      <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col justify-between px-6 pt-3 md:grid md:grid-cols-12 md:items-stretch md:gap-4 md:px-10 md:pt-2">
        {/* Left Column: Status Pill + Heading + Subtitle + CTAs + 3D Tactile Social Keycaps */}
        <div className="relative z-20 shrink-0 md:col-span-6 md:flex md:flex-col md:justify-center md:pt-8 lg:pt-12 md:pb-6">
          <div className="hero-settle pt-7 sm:pt-8 md:pt-0">
            {/* Subtle availability indicator pill */}
            <div className="mb-3.5 md:mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#D7E2EA]/85">
                Full-Stack &amp; AI Systems
              </span>
            </div>

            <FadeIn immediate delay={0.08} y={20}>
              <h1
                className="font-black uppercase leading-[0.88] tracking-tight text-white drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
                style={{ fontSize: 'clamp(2.65rem, 7.4vw, 7.6rem)' }}
              >
                Amit<br />
                <span className="hero-name-metallic">Manmode</span>
              </h1>
            </FadeIn>

            <FadeIn immediate delay={0.16} y={14}>
              <p className="mt-3.5 md:mt-5 text-sm sm:text-base md:text-lg font-semibold tracking-wide text-[#D7E2EA]">
                B.Tech CSE Student | Full-Stack Developer &amp; AI Engineer
              </p>
              <div className="relative mt-2 md:mt-3 max-w-xl pl-4">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0.5 left-0 w-[2px] rounded-full bg-gradient-to-b from-[#D7E2EA]/75 via-[#7EB8F7]/45 to-transparent"
                />
                <p className="text-xs sm:text-sm md:text-base font-light leading-relaxed text-[#D7E2EA]/68">
                  Building intelligent applications with MERN Stack, LLMs, RAG, LangChain, and modern AI technologies.
                </p>
              </div>
            </FadeIn>

            {/* Primary CTA Buttons (3D specular glass & ice-silver pill aesthetic) */}
            <FadeIn immediate delay={0.2} y={14}>
              <div className="mt-5 md:mt-6 flex flex-nowrap sm:flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3">
                <Magnet padding={55} strength={7}>
                  <Link
                    to="/projects"
                    className="group relative inline-flex shrink-0 items-center gap-1.5 sm:gap-2 overflow-hidden whitespace-nowrap rounded-full bg-gradient-to-b from-[#EEF4F8] to-[#CFDCE6] px-3.5 sm:px-6 py-2.5 sm:py-3 text-[10px] sm:text-xs font-bold uppercase tracking-[0.11em] sm:tracking-[0.18em] text-[#0C0C0C] shadow-[0_14px_32px_rgba(215,226,234,0.22),inset_0_1px_0_#FFFFFF] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(215,226,234,0.3),inset_0_1px_0_#FFFFFF]"
                  >
                    Projects
                    <ArrowRight size={13} className="sm:w-[14px] sm:h-[14px] transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Magnet>
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-white/20 bg-white/[0.07] px-3.5 sm:px-6 py-2.5 sm:py-3 text-[10px] sm:text-xs font-medium uppercase tracking-[0.11em] sm:tracking-[0.18em] text-white/90 shadow-[0_12px_26px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.13] hover:text-white"
                >
                  About Me
                </button>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex shrink-0 items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/[0.07] px-3.5 sm:px-5 py-2.5 sm:py-3 text-[10px] sm:text-xs font-medium uppercase tracking-[0.11em] sm:tracking-[0.18em] text-white/90 shadow-[0_12px_26px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.13] hover:text-white"
                >
                  <FileText size={13} className="sm:w-[14px] sm:h-[14px] text-[#D7E2EA] transition-transform duration-300 group-hover:scale-110" />
                  Resume
                </a>
              </div>
            </FadeIn>

            {/* 3D Bevelled Obsidian Social Keycaps */}
            <FadeIn immediate delay={0.24} y={12}>
              <div className="mt-4 md:mt-6 flex items-center justify-center md:justify-start gap-3">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Magnet key={item.label} padding={40} strength={7}>
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        aria-label={item.label}
                        title={item.label}
                        className="group relative grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-gradient-to-b from-[#1E222B] to-[#111318] text-[#D7E2EA]/80 shadow-[0_14px_26px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.24),inset_0_-8px_14px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:rotate-[-3deg] hover:border-white/35 hover:from-[#262B36] hover:to-[#151820] hover:text-white hover:shadow-[0_20px_32px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.34)]"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-2.5 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent opacity-70"
                        />
                        <Icon
                          size={17}
                          strokeWidth={1.75}
                          className="relative drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110"
                        />
                      </a>
                    </Magnet>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Right / Bottom Portrait Container (keeps original portrait size, adds subtle orbital depth & floating 3D prisms) */}
        <div className="relative flex min-h-0 flex-1 items-end justify-center pt-4 md:col-span-6 md:h-full md:justify-end md:pt-4">
          {/* Concentric slow-rotating architectural orbit rings behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex"
            style={{
              transform: `translate3d(${pointer.x * -10}px, ${pointer.y * -8}px, 0)`,
              transition: 'transform 0.35s ease-out',
            }}
          >
            <div className="hero-orbit-cw relative h-[430px] w-[430px] rounded-full border border-dashed border-white/[0.07] lg:h-[510px] lg:w-[510px]">
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#D7E2EA]/45 shadow-[0_0_10px_rgba(215,226,234,0.6)]" />
            </div>
            <div className="hero-orbit-ccw absolute h-[320px] w-[320px] rounded-full border border-white/[0.05] lg:h-[385px] lg:w-[385px]">
              <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#7EB8F7]/50" />
            </div>
          </div>

          {/* Studio rim spotlight behind subject */}
          <div
            className="hero-aura-pulse pointer-events-none absolute bottom-10 left-1/2 h-[72%] w-[82%] -translate-x-1/2 rounded-full blur-3xl md:left-auto md:right-8 md:translate-x-0"
            style={{ background: 'radial-gradient(circle, rgba(187, 204, 215, 0.16), transparent 72%)' }}
          />

          {/* Floating architectural 3D glassmorphic icon prisms (desktop/laptop framing, clear of face & navbar) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block"
            style={{
              transform: `translate3d(${pointer.x * 14}px, ${pointer.y * 10}px, 0)`,
              transition: 'transform 0.3s ease-out',
            }}
          >
            <Obsidian3DModule
              icon={<IsometricNeuralCore3DIcon />}
              label="AI · RAG"
              accent="rgba(126, 184, 247, 0.75)"
              tiltClass="-rotate-6"
              floatClass="hero-float-a"
              positionClass="top-[11%] left-[2%] lg:left-[4%]"
            />
            <Obsidian3DModule
              icon={<IsometricLayers3DIcon />}
              label="Full Stack"
              accent="rgba(215, 226, 234, 0.75)"
              tiltClass="rotate-6"
              floatClass="hero-float-b"
              positionClass="top-[18%] right-[0%] lg:right-[2%]"
            />
            <Obsidian3DModule
              icon={<IsometricCode3DIcon />}
              label="Clean Code"
              accent="rgba(165, 198, 232, 0.7)"
              tiltClass="-rotate-3"
              floatClass="hero-float-c"
              positionClass="hidden xl:block bottom-[20%] left-[-2%]"
            />
          </div>

          <img
            src="/amit-hero.png"
            alt="Amit Manmode"
            className="relative z-10 max-h-[360px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.65)] md:max-h-full"
            decoding="async"
            draggable={false}
          />
        </div>
      </div>
    </section>
    </>
  );
};

export default HeroSection;
