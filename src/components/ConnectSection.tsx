import { useState, FormEvent, useEffect, useRef } from 'react';
import { Mail, Phone, Send, Loader2 } from 'lucide-react';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import {
  IsometricCode3DIcon,
  IsometricMessage3DIcon,
  IsometricNetwork3DIcon,
} from './Hero3DElements';
import { Flank3DPrism, SectionBackdrop3D, SectionHeader3D, Tilt3DCard } from './Scene3D';
import { useContent } from '../lib/ContentContext';
import { normalizeExternalUrl } from '../lib/api';

const ConnectSection = () => {
  const { content, loading } = useContent();
  const profile = content.profile;
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');
  const [githubImgError, setGithubImgError] = useState(false);
  const [linkedinImgError, setLinkedinImgError] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    setGithubImgError(false);
  }, [profile?.githubImage]);

  useEffect(() => {
    setLinkedinImgError(false);
  }, [profile?.linkedinImage]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setStatus('');

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const senderEmail = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const recipient = profile?.email || 'amit.akm.work@gmail.com';
    const subject = encodeURIComponent(`Portfolio Contact from ${name || 'Visitor'}`);
    const body = encodeURIComponent(`From: ${name} (${senderEmail})\n\n${message}`);

    const t1 = window.setTimeout(() => {
      setSending(false);
      setStatus('Opening mail client...');
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

      const t2 = window.setTimeout(() => setStatus(''), 3000);
      timersRef.current.push(t2);
    }, 350);
    timersRef.current.push(t1);
  };

  const githubHref = normalizeExternalUrl(profile?.githubUrl) || 'https://github.com/Amit-akm-22';
  const linkedinHref = normalizeExternalUrl(profile?.linkedinUrl) || 'https://www.linkedin.com/in/amit-manmode-5b1a23328';
  const emailValue = profile?.email || 'amit.akm.work@gmail.com';
  const phoneValue = profile?.phone || '+91 6264677098';
  const telHref = `tel:${phoneValue.replace(/[^\d+]/g, '')}`;

  return (
    <section className="relative z-10 w-full min-h-screen overflow-hidden bg-[#111111] px-4 sm:px-6 md:px-10 pt-16 sm:pt-20 md:pt-24 pb-20">
      <SectionBackdrop3D glowPosition="50% 18%" />

      <div className="relative z-10">
        <FadeIn y={28}>
          <SectionHeader3D
            eyebrow="Connect"
            title="Digitally"
            countLabel="Profiles"
            emblem={<IsometricNetwork3DIcon />}
            flankLeft={<Flank3DPrism icon={<IsometricCode3DIcon />} tilt="-rotate-12" />}
            flankRight={<Flank3DPrism icon={<IsometricMessage3DIcon />} tilt="rotate-12" />}
          />
        </FadeIn>

        <div className="mx-auto max-w-[1400px]">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-10 mb-32">
            {/* GitHub Card */}
            <FadeIn delay={0.08} y={24} className="w-full">
              <Tilt3DCard className="flex flex-col bg-gradient-to-br from-[#191C24] via-[#15171E] to-[#111217] overflow-hidden h-full p-6 sm:p-8 md:p-10">
                <div className="relative z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
                  <div>
                    <h3 className="text-2xl font-black tracking-widest text-[#D7E2EA] uppercase">GitHub</h3>
                    <p className="text-[11px] font-bold tracking-[0.2em] text-[#D7E2EA]/40 uppercase mt-1">Explore my code</p>
                  </div>
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-gradient-to-b from-[#EEF4F8] to-[#CFDCE6] px-6 py-3 text-[11px] font-black uppercase tracking-widest text-[#111111] shadow-[0_12px_26px_rgba(215,226,234,0.18),inset_0_1px_0_#FFFFFF] transition-all hover:-translate-y-0.5 hover:scale-[1.03] inline-flex justify-center"
                  >
                    Visit GitHub
                  </a>
                </div>
                <div className="relative z-20 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-black shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)] aspect-[4/3] sm:aspect-auto sm:h-[350px]">
                  {loading && !profile?.githubImage ? (
                    <div className="w-full h-full bg-[#222222] animate-pulse" />
                  ) : profile?.githubImage && !githubImgError ? (
                    <img
                      src={profile.githubImage}
                      alt="GitHub Profile"
                      className="w-full h-full object-cover object-top opacity-95 transition-transform duration-500 group-hover/t3d:scale-[1.02]"
                      onError={() => setGithubImgError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#D7E2EA]/30 text-sm font-bold tracking-widest uppercase">
                      GitHub Profile
                    </div>
                  )}
                </div>
              </Tilt3DCard>
            </FadeIn>

            {/* LinkedIn Card */}
            <FadeIn delay={0.14} y={24} className="w-full">
              <Tilt3DCard accent="rgba(10, 102, 194, 0.7)" className="flex flex-col bg-gradient-to-br from-[#191C24] via-[#15171E] to-[#111217] overflow-hidden h-full p-6 sm:p-8 md:p-10">
                <div className="relative z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
                  <div>
                    <h3 className="text-2xl font-black tracking-widest text-[#D7E2EA] uppercase">LinkedIn</h3>
                    <p className="text-[11px] font-bold tracking-[0.2em] text-[#D7E2EA]/40 uppercase mt-1">Connect with me</p>
                  </div>
                  <a
                    href={linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#0A66C2] px-6 py-3 text-[11px] font-black uppercase tracking-widest text-white transition-all hover:-translate-y-0.5 hover:scale-[1.03] inline-flex justify-center shadow-[0_12px_24px_rgba(10,102,194,0.35),inset_0_1px_0_rgba(255,255,255,0.28)]"
                  >
                    Visit LinkedIn
                  </a>
                </div>
                <div className="relative z-20 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-black shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)] aspect-[4/3] sm:aspect-auto sm:h-[350px]">
                  {loading && !profile?.linkedinImage ? (
                    <div className="w-full h-full bg-[#222222] animate-pulse" />
                  ) : profile?.linkedinImage && !linkedinImgError ? (
                    <img
                      src={profile.linkedinImage}
                      alt="LinkedIn Profile"
                      className="w-full h-full object-cover object-top opacity-95 transition-transform duration-500 group-hover/t3d:scale-[1.02]"
                      onError={() => setLinkedinImgError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#D7E2EA]/30 text-sm font-bold tracking-widest uppercase">
                      LinkedIn Profile
                    </div>
                  )}
                </div>
              </Tilt3DCard>
            </FadeIn>
          </div>

          {/* Contact Form Area */}
          <div className="mt-24">
            <SectionHeader3D
              eyebrow="Send a Message"
              title="Get In Touch"
              countLabel="Let's Talk"
              emblem={<IsometricMessage3DIcon />}
            />
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-start mb-20">
            <div className="lg:col-span-5 flex flex-col gap-8 lg:gap-12">
              <FadeIn delay={0.08} y={20}>
                <div className="flex flex-col gap-6">
                  <a href={`mailto:${emailValue}`} className="flex items-center gap-6 group">
                    <Magnet padding={35} strength={7}>
                      <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/15 bg-gradient-to-b from-[#20242F] to-[#111319] text-[#D7E2EA]/75 shadow-[0_14px_28px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-8px_14px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-[-3deg] group-hover:border-[#7EB8F7]/45 group-hover:text-[#7EB8F7]">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
                        />
                        <Mail size={24} strokeWidth={1.6} />
                      </div>
                    </Magnet>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#D7E2EA]/40 mb-1">Email Address</p>
                      <p className="text-sm sm:text-base font-light text-[#D7E2EA] tracking-wide transition-colors group-hover:text-[#7EB8F7]">
                        {emailValue}
                      </p>
                    </div>
                  </a>

                  <a href={telHref} className="flex items-center gap-6 group">
                    <Magnet padding={35} strength={7}>
                      <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/15 bg-gradient-to-b from-[#20242F] to-[#111319] text-[#D7E2EA]/75 shadow-[0_14px_28px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-8px_14px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-[3deg] group-hover:border-[#7EB8F7]/45 group-hover:text-[#7EB8F7]">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
                        />
                        <Phone size={24} strokeWidth={1.6} />
                      </div>
                    </Magnet>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#D7E2EA]/40 mb-1">Phone Number</p>
                      <p className="text-sm sm:text-base font-light text-[#D7E2EA] tracking-wide transition-colors group-hover:text-[#7EB8F7]">
                        {phoneValue}
                      </p>
                    </div>
                  </a>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-7">
              <FadeIn delay={0.14} y={24}>
                <Tilt3DCard maxTilt={2} liftY={-3} className="bg-gradient-to-br from-[#191C24] via-[#15171E] to-[#111217] p-6 sm:p-8 md:p-10">
                  <form onSubmit={handleSubmit} className="relative z-20 flex flex-col">
                    <div className="flex flex-col gap-6">
                      <label className="flex flex-col gap-2">
                        <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#D7E2EA]/45">Your Name</span>
                        <input
                          required
                          name="name"
                          type="text"
                          placeholder="Full Name"
                          className="w-full rounded-xl border border-white/[0.08] bg-[#090B0F] px-5 py-4 text-sm font-light text-[#D7E2EA] placeholder:text-[#D7E2EA]/25 shadow-[inset_0_2px_8px_rgba(0,0,0,0.55)] outline-none transition focus:border-[#7EB8F7]/50 focus:bg-[#0D1016]"
                        />
                      </label>

                      <label className="flex flex-col gap-2">
                        <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#D7E2EA]/45">Your Email</span>
                        <input
                          required
                          name="email"
                          type="email"
                          placeholder="email@address.com"
                          className="w-full rounded-xl border border-white/[0.08] bg-[#090B0F] px-5 py-4 text-sm font-light text-[#D7E2EA] placeholder:text-[#D7E2EA]/25 shadow-[inset_0_2px_8px_rgba(0,0,0,0.55)] outline-none transition focus:border-[#7EB8F7]/50 focus:bg-[#0D1016]"
                        />
                      </label>

                      <label className="flex flex-col gap-2">
                        <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#D7E2EA]/45">Your Message</span>
                        <textarea
                          required
                          name="message"
                          rows={4}
                          placeholder="How can I help you?"
                          className="w-full resize-y rounded-xl border border-white/[0.08] bg-[#090B0F] px-5 py-4 text-sm font-light leading-relaxed text-[#D7E2EA] placeholder:text-[#D7E2EA]/25 shadow-[inset_0_2px_8px_rgba(0,0,0,0.55)] outline-none transition focus:border-[#7EB8F7]/50 focus:bg-[#0D1016]"
                        />
                      </label>

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={sending}
                          className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#EEF4F8] to-[#CFDCE6] px-6 py-4 text-xs font-semibold uppercase tracking-widest text-[#111111] shadow-[0_14px_30px_rgba(215,226,234,0.18),inset_0_1px_0_#FFFFFF] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(215,226,234,0.26),inset_0_1px_0_#FFFFFF] disabled:opacity-70"
                        >
                          {sending ? (
                            <>
                              <Loader2 className="animate-spin" size={18} /> Sending...
                            </>
                          ) : status ? (
                            status
                          ) : (
                            <>
                              Send Message
                              <Send size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </form>
                </Tilt3DCard>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConnectSection;
