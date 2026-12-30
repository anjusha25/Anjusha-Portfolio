import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { projects } from '../data/projects';
import { PageTransition } from '../components/common/PageTransition';
import { MagneticButton } from '../components/common/MagneticButton';
import { ParallaxImage } from '../components/common/ParallaxImage';

export function ProjectDetailPage() {
  const { id } = useParams();
  const [imgFailed, setImgFailed] = useState(false);

  const currentIndex = projects.findIndex((p) => p.id === id);
  const safeIndex = currentIndex === -1 ? 0 : currentIndex;
  const project = projects[safeIndex];
  const nextProject = projects[(safeIndex + 1) % projects.length];

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setImgFailed(false);
  }, [id]);

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#050505] pb-24 pt-32">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          {/* Back link */}
          <Link
            to="/"
            className="group mb-10 inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Portfolio
          </Link>

          {/* Header */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#E11D48]">
                Project {project.index} · {project.category}
              </span>
              <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                {project.title}
                <span className="text-[#E11D48]">.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <MagneticButton
                as="a"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                cursorLabel="GITHUB"
                className="crimson-glow rounded-full bg-[#E11D48] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#FF2E54]"
              >
                <Github className="h-3.5 w-3.5" />
                {project.ctaLabel || 'View on GitHub'}
              </MagneticButton>
            </div>
          </div>

          {/* Metadata strip */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-y border-white/[0.08] py-7 sm:grid-cols-3">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Type
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">{project.subtitle}</p>
            </div>
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Role
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">{project.role}</p>
            </div>
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Category
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">{project.category}</p>
            </div>
          </div>

          {/* Project Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12"
          >
            {imgFailed ? (
              <div
                className={`relative flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${
                  project.accent || 'from-[#121216] via-[#09090b] to-[#230812]'
                }`}
              >
                <div className="absolute -right-12 -top-12 h-60 w-60 rounded-full bg-[#E11D48]/25 blur-[90px]" />
                <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#E11D48]">
                  {project.subtitle}
                </span>
                <span className="font-display text-4xl font-bold text-white sm:text-5xl">
                  {project.title}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Add screenshot at public{project.image}
                </span>
              </div>
            ) : (
              <ParallaxImage
                src={project.image}
                alt={project.title}
                strength={44}
                fallback={
                  <div
                    className={`relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br ${
                      project.accent || 'from-[#121216] via-[#09090b] to-[#230812]'
                    }`}
                  >
                    <div className="absolute -right-12 -top-12 h-60 w-60 rounded-full bg-[#E11D48]/25 blur-[90px]" />
                    <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#E11D48]">
                      {project.subtitle}
                    </span>
                    <span className="font-display text-4xl font-bold text-white sm:text-5xl">
                      {project.title}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                      Add screenshot at public{project.image}
                    </span>
                  </div>
                }
                className="aspect-[16/9] w-full rounded-3xl border border-white/10 bg-[#0C0C0F]"
              />
            )}
          </motion.div>

          {/* Focus narrative & real highlights */}
          <div className="mt-16 rounded-2xl border border-white/10 bg-[#0C0C0F] p-8 sm:p-10">
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#E11D48]">
              Project Focus
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {project.focus}
            </p>

            {project.highlights?.length > 0 && (
              <ul className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E11D48]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.08] pt-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[11px] tracking-[0.06em] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Next Project */}
          <div className="mt-24 border-t border-white/[0.08] pt-14">
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-zinc-500">
              Next Project
            </p>
            <Link
              to={`/project/${nextProject.id}`}
              data-cursor="NEXT"
              className="group mt-4 flex items-center justify-between gap-6"
            >
              <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white transition-colors group-hover:text-[#E11D48] sm:text-6xl">
                {nextProject.title}
              </h2>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-[#E11D48] group-hover:bg-[#E11D48]">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
