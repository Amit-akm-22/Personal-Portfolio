import { Link } from 'react-router-dom';
import FadeIn from './FadeIn';
import {
  IsometricAcademic3DIcon,
  IsometricLayers3DIcon,
  IsometricShield3DIcon,
} from './Hero3DElements';
import { Flank3DPrism, SectionBackdrop3D, SectionHeader3D, Tilt3DCard } from './Scene3D';
import { useContent } from '../lib/ContentContext';

const CertificatesSection = () => {
  const { content } = useContent();
  const certificates = content.certificates || [];

  return (
    <section
      id="certificates"
      className="relative z-10 min-h-screen w-full overflow-hidden bg-[#0C0C0C] px-4 pb-40 pt-16 sm:px-6 sm:pt-20 md:px-10 md:pt-24"
    >
      <SectionBackdrop3D glowPosition="65% 22%" accentGlow="rgba(126, 184, 247, 0.08)" />

      <div className="relative z-10">
        <FadeIn y={28}>
          <SectionHeader3D
            eyebrow="Credentials"
            title="Certificates"
            countLabel={`${certificates.length} certificates`}
            emblem={<IsometricShield3DIcon />}
            flankLeft={<Flank3DPrism icon={<IsometricAcademic3DIcon />} tilt="-rotate-12" />}
            flankRight={<Flank3DPrism icon={<IsometricLayers3DIcon />} tilt="rotate-12" />}
          />
        </FadeIn>

        <div className="mx-auto max-w-[1400px]">
          {certificates.length === 0 ? (
            <FadeIn y={20}>
              <div className="rounded-2xl border border-white/[0.06] bg-[#151515] p-8 text-center text-sm text-white/45">
                Certificates added from the admin panel will appear here.
              </div>
            </FadeIn>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 xl:grid-cols-3">
              {certificates.map((certificate, i) => {
                const skills = certificate.skills || [];

                return (
                  <FadeIn key={certificate.id} delay={Math.min(i * 0.06, 0.24)} y={24}>
                    <Tilt3DCard
                      as="article"
                      accent={certificate.accent || '#7EB8F7'}
                      className="flex h-full flex-col overflow-hidden bg-gradient-to-br from-[#181A22] via-[#13151C] to-[#0E0F14]"
                    >
                      <div className="relative flex h-[260px] items-center justify-center border-b border-white/[0.08] bg-[#07080B] p-4 shadow-[inset_0_-12px_24px_rgba(0,0,0,0.45)]">
                        {certificate.image ? (
                          <img
                            src={certificate.image}
                            alt={`${certificate.title} certificate`}
                            className="h-full w-full object-contain transition-transform duration-500 group-hover/t3d:scale-[1.03]"
                            loading="lazy"
                            onError={(e) => {
                              const img = e.currentTarget;
                              if (img.dataset.fallbackApplied) return;
                              img.dataset.fallbackApplied = '1';
                              img.src = `https://placehold.co/800x600/111111/666?text=${encodeURIComponent(certificate.title)}`;
                            }}
                          />
                        ) : (
                          <div
                            className="flex h-full w-full flex-col justify-between rounded-xl p-5"
                            style={{
                              background: `linear-gradient(135deg, ${certificate.accent}22, #0C0C0C 52%, #181818)`,
                            }}
                          >
                            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/35">
                              {certificate.number}
                            </span>
                            <span className="text-sm font-bold uppercase tracking-[0.25em] text-white/35">
                              Certificate Image
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="relative z-20 flex flex-1 flex-col p-6 sm:p-8">
                        <div className="mb-4 flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                          <span>{certificate.number}</span>
                          <span>{certificate.date}</span>
                        </div>

                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-white/45">
                          {certificate.category}
                        </p>

                        <h3 className="mb-5 text-[1.65rem] font-semibold leading-[1.18] tracking-normal text-white sm:text-[2rem]">
                          {certificate.title}
                        </h3>

                        <div className="mb-5 flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                          <span>{certificate.issuer}</span>
                        </div>

                        <p className="mb-6 flex-1 text-sm font-light leading-relaxed text-white/55">
                          {certificate.summary}
                        </p>

                        <div className="mb-8 flex flex-wrap gap-2">
                          {skills.slice(0, 3).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium tracking-wide text-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                            >
                              {skill}
                            </span>
                          ))}
                          {skills.length > 3 && (
                            <span className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium tracking-wide text-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                              +{skills.length - 3}
                            </span>
                          )}
                        </div>

                        <Link
                          to={`/certificate/${certificate.id}`}
                          className="mt-auto flex items-center justify-center rounded-lg border border-white/20 bg-white/[0.04] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] transition-all hover:-translate-y-0.5 hover:bg-white/[0.1] hover:border-white/35"
                        >
                          View Details &rarr;
                        </Link>
                      </div>
                    </Tilt3DCard>
                  </FadeIn>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
