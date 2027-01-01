import { Link } from 'react-router-dom';
import FadeIn from './FadeIn';
import {
  IsometricCode3DIcon,
  IsometricLayers3DIcon,
  IsometricNeuralCore3DIcon,
} from './Hero3DElements';
import { Flank3DPrism, SectionBackdrop3D, SectionHeader3D, Tilt3DCard } from './Scene3D';
import { useContent } from '../lib/ContentContext';
import { normalizeTechTags } from '../lib/tech';
import { normalizeExternalUrl } from '../lib/api';

const ExternalLinkIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 11.5L11.5 2.5M11.5 2.5H6.5M11.5 2.5V7.5" />
  </svg>
);

const ProjectsSection = () => {
  const { content } = useContent();
  const projects = content.projects || [];

  return (
    <section
      id="projects"
      className="relative z-10 w-full min-h-screen overflow-hidden bg-[#111111] px-4 sm:px-6 md:px-10 pt-16 sm:pt-20 md:pt-24 pb-40"
    >
      <SectionBackdrop3D glowPosition="50% 18%" />

      <div className="relative z-10">
        <FadeIn y={28}>
          <SectionHeader3D
            eyebrow="Selected Work"
            title="Projects"
            countLabel={`${projects.length} builds`}
            emblem={<IsometricLayers3DIcon />}
            flankLeft={<Flank3DPrism icon={<IsometricCode3DIcon />} tilt="-rotate-12" />}
            flankRight={<Flank3DPrism icon={<IsometricNeuralCore3DIcon />} tilt="rotate-12" />}
          />
        </FadeIn>

        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, i) => {
              const techTags = normalizeTechTags(project.tech);
              const liveHref = normalizeExternalUrl(project.liveUrl);

              return (
                <FadeIn key={project.id} delay={Math.min(i * 0.06, 0.24)} y={24}>
                  <Tilt3DCard
                    accent={project.accent || '#7EB8F7'}
                    className="flex flex-col bg-gradient-to-br from-[#191C24] via-[#15171E] to-[#111217] overflow-hidden h-full"
                  >
                    {/* Recessed 3D Image Showcase */}
                    <div className="relative w-full h-[240px] sm:h-[280px] bg-[#08090C] overflow-hidden flex-shrink-0 border-b border-white/[0.08] shadow-[inset_0_-12px_24px_rgba(0,0,0,0.45)]">
                      <img
                        src={project.heroImage}
                        alt={project.name}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover/t3d:scale-[1.03]"
                        loading="lazy"
                        onError={(e) => {
                          const img = e.currentTarget;
                          if (img.dataset.fallbackApplied) return;
                          img.dataset.fallbackApplied = '1';
                          img.src = `https://placehold.co/800x600/161616/666?text=${encodeURIComponent(project.name)}`;
                        }}
                      />
                    </div>

                    {/* Content Section */}
                    <div className="relative z-20 flex flex-col flex-1 p-6 sm:p-8">
                      <h3 className="mb-4 text-[1.65rem] font-semibold leading-[1.18] tracking-normal text-white sm:text-[2rem]">
                        {project.name}
                      </h3>

                      <p className="text-white/55 text-sm leading-relaxed font-light mb-6 flex-1">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-8">
                        {techTags.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10px] text-white/70 tracking-wide font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                          >
                            {t}
                          </span>
                        ))}
                        {techTags.length > 3 && (
                          <span className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10px] text-white/70 tracking-wide font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                            +{techTags.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Tactile 3D Buttons */}
                      <div className="flex items-center gap-4 mt-auto">
                        {liveHref && (
                          <a
                            href={liveHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex justify-center items-center gap-2 bg-gradient-to-b from-[#EEF4F8] to-[#CFDCE6] text-[#0C0C0C] rounded-lg py-3 px-4 text-xs font-bold uppercase tracking-wider shadow-[0_10px_22px_rgba(215,226,234,0.16),inset_0_1px_0_#FFFFFF] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_26px_rgba(215,226,234,0.25),inset_0_1px_0_#FFFFFF]"
                          >
                            <ExternalLinkIcon /> Live
                          </a>
                        )}
                        <Link
                          to={`/project/${project.id}`}
                          className="flex-1 flex justify-center items-center gap-2 bg-white/[0.04] border border-white/20 text-white rounded-lg py-3 px-4 text-xs font-bold uppercase tracking-wider shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] transition-all hover:-translate-y-0.5 hover:bg-white/[0.1] hover:border-white/35"
                        >
                          View Details &rarr;
                        </Link>
                      </div>
                    </div>
                  </Tilt3DCard>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
