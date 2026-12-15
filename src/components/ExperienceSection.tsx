import { useState } from 'react';
import { Briefcase } from 'lucide-react';
import FadeIn from './FadeIn';
import { useContent } from '../lib/ContentContext';

const ExperienceLogo = ({ logo, company, accent }: { logo?: string; company: string; accent: string }) => {
  const [failed, setFailed] = useState(false);

  if (logo && !failed) {
    return (
      <img
        src={logo}
        alt={`${company} logo`}
        className="max-h-full max-w-full object-contain"
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div
      className="flex h-full w-full items-center justify-center rounded-xl p-5"
      style={{
        background: `linear-gradient(135deg, ${accent}18, #0A0A0A 60%, #151515)`,
      }}
    >
      <Briefcase size={48} className="text-white/25" />
    </div>
  );
};

const ExperienceSection = () => {
  const { content } = useContent();
  const experience = content.experience || [];

  return (
    <section
      id="experience"
      className="relative z-10 w-full bg-[#111111] px-4 sm:px-6 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn y={28}>
        <div className="mb-16 sm:mb-20 md:mb-28 flex flex-col items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#D7E2EA]/25 font-medium">
            Career Journey
          </span>
          <h2
            className="hero-heading text-center font-black uppercase tracking-tight leading-none text-[#D7E2EA]"
            style={{ fontSize: 'clamp(3rem, 12vw, 120px)' }}
          >
            Experience
          </h2>
          <div className="flex items-center gap-4 mt-1">
            <div className="h-px w-12 bg-[#D7E2EA]/10" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D7E2EA]/20">
              {experience.length} {experience.length === 1 ? 'role' : 'roles'}
            </span>
            <div className="h-px w-12 bg-[#D7E2EA]/10" />
          </div>
        </div>
      </FadeIn>

      <div className="mx-auto max-w-[900px]">
        <div className="flex flex-col gap-6 sm:gap-8">
          {experience.map((item, i) => (
            <FadeIn key={item.id} delay={Math.min(i * 0.08, 0.24)} y={24}>
              <article className="flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-white/[0.06] bg-[#161616] transition-transform duration-300 hover:-translate-y-1 hover:border-white/[0.15]">
                <div className="flex h-[180px] sm:h-auto sm:w-[220px] items-center justify-center border-b sm:border-b-0 sm:border-r border-white/[0.06] bg-[#0A0A0A] p-6 shrink-0">
                  <ExperienceLogo logo={item.logo} company={item.company} accent={item.accent || '#3B82F6'} />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8 justify-center">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/45">
                      {item.duration}
                    </span>
                    {item.location && (
                      <span
                        className="rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                        style={{
                          color: item.accent || '#3B82F6',
                          borderColor: `${item.accent || '#3B82F6'}35`,
                          backgroundColor: `${item.accent || '#3B82F6'}14`,
                        }}
                      >
                        {item.location}
                      </span>
                    )}
                  </div>

                  <h3 className="mb-1.5 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
                    {item.role}
                  </h3>

                  <p className="mb-5 text-sm font-semibold text-[#D7E2EA]/75">
                    {item.company}
                  </p>

                  {(item.highlights || []).length > 0 && (
                    <ul className="space-y-2.5 border-t border-white/[0.06] pt-4">
                      {(item.highlights || []).map((point, idx) => (
                        <li
                          key={`${item.id}-pt-${idx}`}
                          className="flex items-start gap-3 text-sm font-light leading-relaxed text-white/60"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: item.accent || '#3B82F6' }}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </FadeIn>
          ))}

          {experience.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-white/30">
              <Briefcase size={48} className="mb-4 opacity-50" />
              <p>No experience details added yet.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
