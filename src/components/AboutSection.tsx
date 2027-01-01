import FadeIn from './FadeIn';
import ContactButton from './ContactButton';
import Magnet from './Magnet';
import { IsometricNeuralCore3DIcon } from './Hero3DElements';
import { SectionBackdrop3D, Tilt3DCard } from './Scene3D';

const ABOUT_TEXT =
  "Third-year B.Tech Computer Science student passionate about Artificial Intelligence, Machine Learning, Deep Learning, and software development. With hands-on experience in Full-Stack Development and AI technologies, including Python, Natural Language Processing (NLP), LangChain, LangGraph, and Retrieval-Augmented Generation (RAG), I enjoy building intelligent AI-powered applications and scalable digital solutions. Always eager to explore emerging technologies, solve real-world problems, and turn innovative ideas into impactful products."
const iconUrl = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

const decorImages = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    className: 'left-[5%] top-[13%] w-20 md:w-32',
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    className: 'right-[6%] top-[12%] w-20 md:w-32',
  },
];

const highlights = ['B.Tech CSE', 'MERN stack', 'DSA & OOP', 'Product-minded UI'];

const skillGroups = [
  {
    label: 'Languages',
    items: [
      { name: 'C++', icon: iconUrl('cplusplus/cplusplus-original.svg') },
      { name: 'JavaScript', icon: iconUrl('javascript/javascript-original.svg') },
      { name: 'Python', icon: iconUrl('python/python-original.svg') },
      { name: 'HTML', icon: iconUrl('html5/html5-original.svg') },
      { name: 'CSS', icon: iconUrl('css3/css3-original.svg') },
    ],
  },
  {
    label: 'Databases',
    items: [
      { name: 'MongoDB', icon: iconUrl('mongodb/mongodb-original.svg') },
      { name: 'MySQL', icon: iconUrl('mysql/mysql-original.svg') },
      { name: 'SQL', icon: iconUrl('azuresqldatabase/azuresqldatabase-original.svg') },
    ],
  },
  {
    label: 'Frameworks & Libraries',
    items: [
      { name: 'React.js', icon: iconUrl('react/react-original.svg') },
      { name: 'Node.js', icon: iconUrl('nodejs/nodejs-original.svg') },
      { name: 'Express.js', icon: iconUrl('express/express-original.svg') },
      { name: 'Tailwind CSS', icon: iconUrl('tailwindcss/tailwindcss-original.svg') },
      { name: 'Bootstrap', icon: iconUrl('bootstrap/bootstrap-original.svg') },
      { name: 'Socket.IO', icon: iconUrl('socketio/socketio-original.svg') },
      { name: 'EJS', icon: iconUrl('embeddedc/embeddedc-original.svg') },
      { name: 'LangChain', icon: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/langchain.svg' },
      { name: 'RAG', icon: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/semanticweb.svg' },
    ],
  },
  {
    label: 'Tools & Technologies',
    items: [
      { name: 'Git', icon: iconUrl('git/git-original.svg') },
      { name: 'GitHub', icon: iconUrl('github/github-original.svg') },
      { name: 'JWT', icon: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/jsonwebtokens.svg' },
      { name: 'Cloudinary', icon: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/cloudinary.svg' },
      { name: 'Postman', icon: iconUrl('postman/postman-original.svg') },
      { name: 'Nodemailer', icon: iconUrl('nodemon/nodemon-original.svg') },
      { name: 'Axios', icon: iconUrl('axios/axios-plain.svg') },
    ],
  },
];

const SkillCard = ({ name, icon }: { name: string; icon: string }) => {
  const monochromeIcon = name === 'JWT' || name === 'Cloudinary' || name === 'LangChain' || name === 'RAG';

  return (
    <div className="group relative h-[108px] w-[102px] shrink-0">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-[2px] translate-y-[4px] rounded-xl bg-[#060709] ring-1 ring-white/[0.04]"
      />
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-2.5 rounded-xl border border-white/[0.12] bg-gradient-to-b from-[#1A1D25] to-[#111319] px-2 shadow-[0_14px_26px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:rotate-[-2deg] group-hover:border-white/25 group-hover:from-[#212530] group-hover:to-[#141720] group-hover:shadow-[0_22px_38px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.3)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-70"
        />
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.06] bg-black/40 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6),0_1px_0_rgba(255,255,255,0.08)]">
          <img
            src={icon}
            alt={name}
            className={`h-9 w-9 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110 ${monochromeIcon ? 'invert opacity-85' : ''}`}
            loading="lazy"
            draggable={false}
          />
        </div>
        <span className="max-w-full text-center text-[11px] font-semibold leading-tight text-[#D7E2EA]/75 transition-colors group-hover:text-white">
          {name}
        </span>
      </div>
    </div>
  );
};

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28"
    >
      <SectionBackdrop3D glowPosition="50% 16%" accentGlow="rgba(187, 204, 215, 0.1)" />

      {decorImages.map((image, index) => (
        <FadeIn
          key={image.src}
          delay={0.12 + index * 0.08}
          x={index === 1 ? 40 : -40}
          duration={0.9}
          className={`pointer-events-none absolute hidden opacity-35 saturate-75 lg:block ${image.className}`}
        >
          <img
            src={image.src}
            alt=""
            className={`h-auto w-full drop-shadow-[0_18px_36px_rgba(0,0,0,0.6)] ${index === 0 ? 'hero-float-a' : 'hero-float-b'}`}
            loading="lazy"
            draggable={false}
          />
        </FadeIn>
      ))}

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-12">
        <FadeIn y={36}>
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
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
                  <IsometricNeuralCore3DIcon />
                </div>
              </div>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#D7E2EA]/35">
              Profile
            </span>
            <h2
              className="hero-heading mt-4 font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3.5rem, 12vw, 150px)' }}
            >
              About me
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} y={28}>
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <Tilt3DCard className="bg-[#12141B]/80 p-6 sm:p-8" maxTilt={2.5} liftY={-3}>
              <div className="relative border-l-2 border-[#7EB8F7]/45 pl-5 sm:pl-6">
                <p
                  className="max-w-3xl text-left font-medium leading-relaxed text-[#D7E2EA]/85"
                  style={{ fontSize: 'clamp(1rem, 1.45vw, 1.18rem)' }}
                >
                  {ABOUT_TEXT}
                </p>
              </div>
            </Tilt3DCard>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-2">
              {highlights.map((item) => (
                <Tilt3DCard
                  key={item}
                  maxTilt={6}
                  liftY={-4}
                  className="rounded-xl bg-gradient-to-b from-[#1B1E27] to-[#111319] px-4 py-4 text-left"
                >
                  <span className="relative z-10 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#D7E2EA]/75">
                    {item}
                  </span>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.18} y={28}>
          <div className="mx-auto w-full max-w-6xl space-y-7">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="relative rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#14171F]/80 to-[#0E1015]/90 p-5 sm:p-6 shadow-[0_20px_48px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]"
              >
                <div className="mb-5 flex items-center gap-4">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D7E2EA]/50">
                    {group.label}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
                </div>

                <div className="flex flex-wrap gap-3.5">
                  {group.items.map((item) => (
                    <SkillCard key={item.name} name={item.name} icon={item.icon} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.25} y={20} className="flex justify-center">
          <Magnet padding={55} strength={6}>
            <ContactButton />
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
};

export default AboutSection;
