import { Mail, MessageCircle, Linkedin, Github } from 'lucide-react';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import { IsometricNetwork3DIcon } from './Hero3DElements';
import { SectionBackdrop3D } from './Scene3D';
import { useContent } from '../lib/ContentContext';
import { normalizeExternalUrl } from '../lib/api';

interface ContactMethod {
  icon: typeof Mail;
  label: string;
  href: string;
  accent: string;
}

const formatWhatsAppNumber = (phone?: string) => {
  const digits = String(phone || '6264677098').replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits || '916264677098';
};

const ContactSection = () => {
  const { content } = useContent();
  const profile = content.profile;

  const contactMethods: ContactMethod[] = [
    {
      icon: Mail,
      label: 'Email',
      href: `mailto:${profile?.email || 'amit.akm.work@gmail.com'}`,
      accent: '#7EB8F7',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      href: `https://wa.me/${formatWhatsAppNumber(profile?.phone)}`,
      accent: '#4ADE80',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: normalizeExternalUrl(profile?.linkedinUrl) || 'https://www.linkedin.com/in/amit-manmode-5b1a23328',
      accent: '#60A5FA',
    },
    {
      icon: Github,
      label: 'GitHub',
      href: normalizeExternalUrl(profile?.githubUrl) || 'https://github.com/Amit-akm-22',
      accent: '#D7E2EA',
    },
  ];

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20"
    >
      <SectionBackdrop3D glowPosition="50% 45%" accentGlow="rgba(187, 204, 215, 0.085)" />

      <div className="relative z-10">
        <FadeIn y={28}>
          <div className="mb-4 flex flex-col items-center">
            <div className="prism-ambient-tilt relative mb-5 select-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-[3px] translate-y-[5px] rounded-2xl bg-[#050608] ring-1 ring-white/[0.06]"
              />
              <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/[0.18] bg-gradient-to-br from-[#232833] via-[#151820] to-[#0D0F14] shadow-[0_18px_36px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.28)]">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2.5 top-0 h-px bg-gradient-to-r from-transparent via-[#7EB8F7]/75 to-transparent"
                />
                <div className="relative z-10">
                  <IsometricNetwork3DIcon />
                </div>
              </div>
            </div>
            <h2
              className="hero-heading text-center font-black uppercase tracking-tight leading-none"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              Get in touch
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} y={20}>
          <p
            className="text-center font-light uppercase tracking-widest text-[#D7E2EA]/60 mb-12 sm:mb-16 md:mb-20"
            style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}
          >
            Pick whichever channel suits you
          </p>
        </FadeIn>

        <div className="relative mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-5 sm:gap-7">
          {contactMethods.map((method, i) => {
            const Icon = method.icon;
            const isExternal = method.href.startsWith('http');

            return (
              <FadeIn key={method.label} delay={Math.min(i * 0.06, 0.2)} y={24}>
                <Magnet padding={45} strength={6}>
                  <a
                    href={method.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={method.label}
                    title={method.label}
                    className="group relative grid h-20 w-20 place-items-center rounded-[1.35rem] border border-white/15 bg-gradient-to-b from-[#1F232D] to-[#12141A] shadow-[0_22px_44px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-16px_24px_rgba(0,0,0,0.38)] transition-all duration-300 hover:-translate-y-2.5 hover:rotate-[-3deg] hover:border-white/30 hover:from-[#262B37] hover:to-[#151821] hover:shadow-[0_32px_60px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.3)] sm:h-24 sm:w-24"
                    style={{ color: method.accent }}
                  >
                    <span
                      className="pointer-events-none absolute inset-x-3 top-0 h-px opacity-80"
                      style={{ background: `linear-gradient(90deg, transparent, ${method.accent}, transparent)` }}
                    />
                    <span className="absolute inset-2 rounded-[1rem] border border-white/[0.08] bg-white/[0.025] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" />
                    <Icon
                      className="relative drop-shadow-[0_10px_14px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-110"
                      size={34}
                      strokeWidth={1.75}
                    />
                  </a>
                </Magnet>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.18} y={20}>
          <div className="mx-auto mt-20 flex max-w-5xl flex-col items-center gap-3 border-t border-[#D7E2EA]/10 pt-8 text-center sm:mt-24 sm:flex-row sm:justify-between md:mt-28">
            <span
              className="font-light uppercase tracking-widest text-[#D7E2EA]/50"
              style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.9rem)' }}
            >
              © 2026 Amit Manmode
            </span>
            <span
              className="font-light uppercase tracking-widest text-[#D7E2EA]/50"
              style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.9rem)' }}
            >
              Designed & built in Pandhurna
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default ContactSection;
