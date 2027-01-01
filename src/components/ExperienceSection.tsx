import { useState } from 'react';
import { Briefcase } from 'lucide-react';
import FadeIn from './FadeIn';
import {
  IsometricBriefcase3DIcon,
  IsometricCode3DIcon,
  IsometricLayers3DIcon,
} from './Hero3DElements';
import { Flank3DPrism, SectionBackdrop3D, SectionHeader3D, Tilt3DCard } from './Scene3D';
import { useContent } from '../lib/ContentContext';

const ExperienceLogo = ({ logo, company, accent }: { logo?: string; company: string; accent: string }) => {
  const [failed, setFailed] = useState(false);

  if (logo && !failed) {
    return (
      <img
        src={logo}
        alt={`${company} logo`}
        className="max-h-full max-w-full object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover/t3d:scale-105"
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div
      className="flex h-full w-full items-center justify-center rounded-xl p-5"
      style={{
        background: `linear-gradient(135deg, ${accent}22, #0C0C0C 52%, #181818)`,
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
      className="relative z-10 w-full overflow-hidden bg-[#111111] px-4 sm:px-6 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <SectionBackdrop3D glowPosition="30% 24%" />

      <div className="relative z-10">
        <FadeIn y={28}>
          <SectionHeader3D
            eyebrow="Career Journey"
            title="Experience"
            countLabel={`${experience.length} ${experience.length === 1 ? 'role' : 'roles'}`}
            emblem={<IsometricBriefcase3DIcon />}
            flankLeft={<Flank3DPrism icon={<IsometricCode3DIcon />} tilt="-rotate-12" />}
            flankRight={<Flank3DPrism icon={<IsometricLayers3DIcon />} tilt="rotate-12" />}
          />
        </FadeIn>

        <div className="mx-auto max-w-[900px]">
          <div className="flex flex-col gap-6 sm:gap-8">
            {experience.map((item, i) => (
              <FadeIn key={item.id} delay={Math.min(i * 0.08, 0.24)} y={24}>
                <Tilt3DCard
                  as="article"
                  accent={item.accent || '#7EB8F7'}
                  className="flex flex-col sm:flex-row overflow-hidden bg-gradient-to-br from-[#191C24] via-[#15171E] to-[#111217]"
                >
                  <div className="relative flex h-[180px] sm:h-auto sm:w-[220px] items-center justify-center border-b sm:border-b-0 sm:border-r border-white/[0.08] bg-[#0B0D12] p-6 shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 rounded-xl opacity-45 blur-xl"
                      style={{ background: `radial-gradient(circle, ${item.accent || '#7EB8F7'}35, transparent 70%)` }}
                    />
                    <div className="relative z-10 flex h-full w-full items-center justify-center">
                      <ExperienceLogo logo={item.logo} company={item.company} accent={item.accent || '#7EB8F7'} />
                    </div>
                  </div>

                  <div className="relative z-20 flex flex-1 flex-col p-6 sm:p-8 justify-center">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                      <span>{item.duration}</span>
                      {item.location && (
                        <span className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-1 text-[10px] font-medium normal-case tracking-wide text-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                          {item.location}
                        </span>
                      )}
                    </div>

                    <h3 className="mb-3 text-[1.65rem] font-semibold leading-[1.18] tracking-normal text-white sm:text-[2rem]">
                      {item.role}
                    </h3>

                    <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                      {item.company}
                    </p>

                    {(item.highlights || []).length > 0 && (
                      <ul className="space-y-3 border-t border-white/[0.08] pt-5">
                        {(item.highlights || []).map((point, idx) => (
                          <li
                            key={`${item.id}-pt-${idx}`}
                            className="flex items-start gap-3 text-sm font-light leading-relaxed text-white/55"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D7E2EA]/50 shadow-[0_0_8px_rgba(215,226,234,0.45)]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Tilt3DCard>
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
      </div>
    </section>
  );
};

export default ExperienceSection;
