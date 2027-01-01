import FadeIn from './FadeIn';
import {
  IsometricAcademic3DIcon,
  IsometricNeuralCore3DIcon,
  IsometricShield3DIcon,
} from './Hero3DElements';
import { Flank3DPrism, SectionBackdrop3D, SectionHeader3D, Tilt3DCard } from './Scene3D';
import { useContent } from '../lib/ContentContext';
import { GraduationCap } from 'lucide-react';

const EducationSection = () => {
  const { content } = useContent();
  const education = content.education || [];

  return (
    <section
      id="education"
      className="relative z-10 w-full overflow-hidden bg-[#0C0C0C] px-4 sm:px-6 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <SectionBackdrop3D glowPosition="70% 25%" accentGlow="rgba(126, 184, 247, 0.08)" />

      <div className="relative z-10">
        <FadeIn y={28}>
          <SectionHeader3D
            eyebrow="Academic Background"
            title="Education"
            countLabel={`${education.length} ${education.length === 1 ? 'institution' : 'institutions'}`}
            emblem={<IsometricAcademic3DIcon />}
            flankLeft={<Flank3DPrism icon={<IsometricNeuralCore3DIcon />} tilt="-rotate-12" />}
            flankRight={<Flank3DPrism icon={<IsometricShield3DIcon />} tilt="rotate-12" />}
          />
        </FadeIn>

        <div className="mx-auto max-w-[900px]">
          <div className="flex flex-col gap-6 sm:gap-8">
            {education.map((item, i) => (
              <FadeIn key={item.id} delay={Math.min(i * 0.08, 0.24)} y={24}>
                <Tilt3DCard
                  as="article"
                  accent={item.accent || '#7EB8F7'}
                  className="flex flex-col sm:flex-row overflow-hidden bg-gradient-to-br from-[#161820] via-[#12141A] to-[#0D0E12]"
                >
                  <div className="relative flex h-[180px] sm:h-auto sm:w-[220px] items-center justify-center border-b sm:border-b-0 sm:border-r border-white/[0.08] bg-[#080A0E] p-6 shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 rounded-xl opacity-45 blur-xl"
                      style={{ background: `radial-gradient(circle, ${item.accent || '#7EB8F7'}35, transparent 70%)` }}
                    />
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={`${item.college} logo`}
                        className="relative z-10 max-h-full max-w-full object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover/t3d:scale-105"
                        decoding="async"
                      />
                    ) : (
                      <div
                        className="relative z-10 flex h-full w-full items-center justify-center rounded-xl p-5"
                        style={{
                          background: `linear-gradient(135deg, ${item.accent}15, #0A0A0A 60%, #151515)`,
                        }}
                      >
                        <GraduationCap size={48} className="text-white/20" />
                      </div>
                    )}
                  </div>

                  <div className="relative z-20 flex flex-1 flex-col p-6 sm:p-8 justify-center">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/45">
                        {item.year}
                      </span>
                      {item.score && (
                        <span
                          className="rounded-full border px-3.5 py-1 text-[10px] font-black tracking-widest shadow-[0_8px_18px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]"
                          style={{ color: item.accent, borderColor: `${item.accent}35`, backgroundColor: `${item.accent}14` }}
                        >
                          {item.score}
                        </span>
                      )}
                    </div>

                    <h3 className="mb-2 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
                      {item.degree}
                    </h3>

                    <p className="mb-6 text-sm font-medium text-white/65">
                      {item.branch}
                    </p>

                    <div className="mt-auto">
                      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/35">
                        Institution
                      </p>
                      <p className="mt-1 text-base font-semibold text-white/90">
                        {item.college}
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </FadeIn>
            ))}
            {education.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-white/30">
                <GraduationCap size={48} className="mb-4 opacity-50" />
                <p>No education details added yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
