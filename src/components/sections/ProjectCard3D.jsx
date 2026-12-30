import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

function ProjectVisualFallback({ project }) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${
        project.accent || 'from-[#121216] via-[#09090b] to-[#230812]'
      }`}
    >
      <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#E11D48]/30 blur-[60px]" />
      <div className="absolute bottom-3 left-6 font-display text-7xl font-extrabold text-white/[0.045]">
        {project.index}
      </div>
      <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#E11D48]">
          {project.category}
        </span>
        <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {project.title}
        </span>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500">
          {project.subtitle}
        </span>
      </div>
    </div>
  );
}

export function ProjectCard3D({ project, index }) {
  const cardRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const mediaX = useSpring(useTransform(rawX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 180,
    damping: 22,
  });
  const mediaY = useSpring(useTransform(rawY, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    rawX.set(x - 0.5);
    rawY.set(y - 0.5);
    glowX.set(x * 100);
    glowY.set(y * 100);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200 }}
      className="flex"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0C0C0F] transition-colors duration-500 hover:border-[#E11D48]/55"
      >
        {/* Specular crimson hover sheen */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: useTransform(
              [glowX, glowY],
              ([gx, gy]) =>
                `radial-gradient(420px circle at ${gx}% ${gy}%, rgba(225, 29, 72, 0.16), transparent 60%)`
            ),
          }}
        />

        {/* Clickable image area leading to Case Study */}
        <Link
          to={`/project/${project.id}`}
          data-cursor="VIEW"
          className="relative block aspect-[16/10] w-full overflow-hidden bg-[#09090B] focus:outline-none"
        >
          <motion.div
            style={{ x: mediaX, y: mediaY }}
            className="h-[108%] w-[108%] -translate-x-[4%] -translate-y-[4%]"
          >
            {imgFailed ? (
              <ProjectVisualFallback project={project} />
            ) : (
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            )}
          </motion.div>

          <div className="absolute left-5 right-5 top-5 z-10 flex items-center justify-between">
            <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-200 backdrop-blur-md">
              {project.index} · {project.category}
            </span>
          </div>
        </Link>

        {/* Card body */}
        <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
          <div>
            <Link
              to={`/project/${project.id}`}
              data-cursor="VIEW"
              className="flex items-start justify-between gap-4 focus:outline-none"
            >
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-[#FF2E54] sm:text-[1.75rem]">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#E11D48]">
                  {project.subtitle}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-[#E11D48] group-hover:bg-[#E11D48]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              {project.summary}
            </p>

            {/* Real feature bullets */}
            {project.highlights?.length > 0 && (
              <ul className="mt-4 flex flex-col gap-1.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs text-zinc-300"
                  >
                    <span className="h-[1px] w-2.5 shrink-0 bg-[#E11D48]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Full real tech stack tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.06em] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Direct GitHub repository action */}
          <div className="border-t border-white/[0.08] pt-5">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="GITHUB"
              className="inline-flex items-center gap-2 rounded-full bg-[#E11D48] px-5 py-2.5 font-mono-tech text-[10px] font-medium uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#FF2E54] hover:shadow-[0_0_24px_-6px_rgba(225,29,72,0.75)]"
            >
              <Github className="h-3.5 w-3.5" />
              {project.ctaLabel || 'View Source Code'}
            </a>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
