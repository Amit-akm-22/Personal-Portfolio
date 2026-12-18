import { Link } from 'react-router-dom';
import FadeIn from './FadeIn';
import { useContent } from '../lib/ContentContext';

const AchievementsSection = () => {
  const { content, loading } = useContent();
  const achievements = content.achievements || [];

  return (
    <section
      id="achievements"
      className="relative z-10 w-full min-h-screen bg-[#111111] px-4 sm:px-6 md:px-10 pt-16 sm:pt-20 md:pt-24 pb-40"
    >
      <FadeIn y={28}>
        <div className="mb-16 sm:mb-20 md:mb-28 flex flex-col items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#D7E2EA]/25 font-medium">
            Milestones
          </span>
          <h2
            className="hero-heading text-center font-black uppercase tracking-tight leading-none text-[#D7E2EA]"
            style={{ fontSize: 'clamp(3rem, 12vw, 120px)' }}
          >
            Achievements
          </h2>
          <div className="flex items-center gap-4 mt-1">
            <div className="h-px w-12 bg-[#D7E2EA]/10" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D7E2EA]/20">
              {achievements.length} wins
            </span>
            <div className="h-px w-12 bg-[#D7E2EA]/10" />
          </div>
        </div>
      </FadeIn>

      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {achievements.length === 0 && loading && [0, 1].map((i) => (
            <div key={i} className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#1A1A1A] animate-pulse">
              <div className="h-[260px] bg-[#222222] border-b border-white/[0.06]" />
              <div className="flex flex-1 flex-col p-6 sm:p-8 gap-4">
                <div className="h-3 w-16 bg-white/10 rounded" />
                <div className="h-3 w-24 bg-white/10 rounded" />
                <div className="h-8 w-3/4 bg-white/10 rounded" />
                <div className="h-3 w-full bg-white/10 rounded" />
                <div className="h-3 w-5/6 bg-white/10 rounded" />
                <div className="mt-auto h-10 w-full bg-white/10 rounded-lg" />
              </div>
            </div>
          ))}
          {achievements.map((achievement, i) => {
            const skills = achievement.skills || [];

            return (
              <FadeIn key={achievement.id} delay={Math.min(i * 0.06, 0.24)} y={24}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#1A1A1A] transition-transform duration-300 hover:-translate-y-2">
                  <div className="flex h-[260px] items-center justify-center border-b border-white/[0.06] bg-[#0C0C0C] p-4">
                    {achievement.image ? (
                      <img
                        src={achievement.image}
                        alt={`${achievement.title} image`}
                        className="h-full w-full object-contain"
                        decoding="async"
                        onError={(e) => {
                          const img = e.currentTarget;
                          if (img.dataset.fallbackApplied) return;
                          img.dataset.fallbackApplied = '1';
                          img.src = `https://placehold.co/800x600/111111/666?text=${encodeURIComponent(achievement.title)}`;
                        }}
                      />
                    ) : (
                      <div
                        className="flex h-full w-full flex-col justify-between rounded-xl p-5"
                        style={{
                          background: `linear-gradient(135deg, ${achievement.accent}22, #0C0C0C 52%, #181818)`,
                        }}
                      >
                        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/35">
                          {achievement.number}
                        </span>
                        <span className="text-sm font-bold uppercase tracking-[0.25em] text-white/35">
                          Achievement Image
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div className="mb-4 flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
                      <span>{achievement.number}</span>
                      <span>{achievement.date}</span>
                    </div>

                    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">
                      {achievement.category}
                    </p>

                    <h3 className="mb-5 text-[1.65rem] font-semibold leading-[1.18] tracking-normal text-white sm:text-[2rem]">
                      {achievement.title}
                    </h3>

                    <div className="mb-5 flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
                      <span>{achievement.issuer}</span>
                    </div>

                    <p className="mb-6 flex-1 text-sm font-light leading-relaxed text-white/50">
                      {achievement.summary}
                    </p>

                    <div className="mb-8 flex flex-wrap gap-2">
                      {skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[10px] font-medium tracking-wide text-white/60"
                        >
                          {skill}
                        </span>
                      ))}
                      {skills.length > 3 && (
                        <span className="rounded-md border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[10px] font-medium tracking-wide text-white/60">
                          +{skills.length - 3}
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/achievement/${achievement.id}`}
                      className="mt-auto flex items-center justify-center rounded-lg border border-white/20 bg-transparent px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
                    >
                      View Details &rarr;
                    </Link>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
