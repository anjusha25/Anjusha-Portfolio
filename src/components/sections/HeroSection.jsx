import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { profile } from '../../data/profile';
import { marqueeTech } from '../../data/skills';
import { scrollToTarget } from '../../hooks/useLenis';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../common/MagneticButton';
import { RotatingText } from '../common/RotatingText';
import { Marquee } from '../common/Marquee';

const HeroScene = lazy(() =>
  import('../3d/HeroScene').then((mod) => ({ default: mod.HeroScene }))
);

const animatedRoles = [
  'Building clean Python backends',
  'Crafting responsive React interfaces',
  'Turning logic into creative apps',
];

function PortraitFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#141418] via-[#09090b] to-[#1a070d]">
      <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#E11D48]/35 blur-[70px]" />
      <div className="absolute -bottom-16 -left-16 h-60 w-60 rounded-full bg-white/[0.06] blur-[80px]" />
      <div className="relative z-10 flex flex-col items-center gap-4 text-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#E11D48]/40 bg-black/50 backdrop-blur-md">
          <span className="font-display text-3xl font-bold tracking-tight text-white">
            {profile.monogram}
            <span className="text-[#E11D48]">.</span>
          </span>
        </div>
        <div className="flex flex-col items-center gap-1.5 px-6">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-zinc-300">
            {profile.role}
          </span>
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ ready = true }) {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % animatedRoles.length);
    }, 3200);
    return () => clearInterval(id);
  }, [reducedMotion]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightX = useMotionValue(50);
  const spotlightY = useMotionValue(50);

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [9, -9]), {
    stiffness: 150,
    damping: 20,
  });

  const handlePortraitMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    mouseX.set(x - 0.5);
    mouseY.set(y - 0.5);
    spotlightX.set(x * 100);
    spotlightY.set(y * 100);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    spotlightX.set(50);
    spotlightY.set(50);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050505] pt-24 md:pt-28"
    >
      {/* Subtle architectural grid & ambient crimson glow */}
      <div aria-hidden="true" className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-120px] h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-[#E11D48]/[0.11] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-[-120px] h-[420px] w-[420px] rounded-full bg-[#E11D48]/[0.1] blur-[120px]"
      />

      {/* Lightweight R3F 3D Background */}
      {!reducedMotion && (
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      )}

      {/* Main hero content */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left: Balanced Senior-Editorial Animated Typography (never clips!) */}
        <div className="flex min-w-0 flex-col lg:col-span-7 xl:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/10 bg-[#0C0C0F]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E11D48] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E11D48]" />
            </span>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-300">
              {profile.availability}
            </span>
          </motion.div>

          <h1 className="font-display font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-white">
            <span className="block overflow-hidden py-0.5">
              <motion.span
                initial={{ y: '110%' }}
                animate={ready ? { y: '0%' } : {}}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[clamp(2.4rem,5.4vw,5.4rem)]"
              >
                Python
              </motion.span>
            </span>

            <span className="block overflow-hidden py-0.5">
              <motion.span
                initial={{ y: '110%' }}
                animate={ready ? { y: '0%' } : {}}
                transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[clamp(2.4rem,5.4vw,5.4rem)]"
              >
                <span className="text-stroke mr-3 sm:mr-4">Full</span>
                <span className="bg-gradient-to-r from-[#E11D48] via-[#FF2E54] to-[#E11D48] bg-clip-text text-transparent">
                  Stack
                </span>
              </motion.span>
            </span>

            <span className="block overflow-hidden py-0.5">
              <motion.span
                initial={{ y: '110%' }}
                animate={ready ? { y: '0%' } : {}}
                transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative inline-block text-[clamp(2.4rem,5.4vw,5.4rem)]"
              >
                Developer<span className="text-[#E11D48]">.</span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={ready ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.9, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 left-0 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-[#E11D48] via-[#FF2E54] to-transparent"
                />
              </motion.span>
            </span>
          </h1>

          {/* Kinetic rotating subtitle line */}
          <div className="mt-6 flex min-h-[28px] items-center gap-3 overflow-hidden">
            <span className="h-[1px] w-8 shrink-0 bg-[#E11D48]" />
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-300 sm:text-sm"
              >
                {animatedRoles[roleIdx]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollToTarget('#work', -40)}
              cursorLabel="WORK"
              className="crimson-glow rounded-full bg-[#E11D48] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#FF2E54]"
            >
              View Selected Work
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToTarget('#contact', -40)}
              cursorLabel="CONNECT"
              className="rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-200 backdrop-blur-sm transition-colors hover:border-[#E11D48] hover:text-white"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E11D48]" />
              Get in Touch
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right: Floating interactive 3D-tilt profile portrait + non-overlapping rotating badge */}
        <div className="relative flex items-center justify-center lg:col-span-5 xl:col-span-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 26 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="animate-float-gentle relative w-full max-w-[350px]"
            style={{ perspective: 1100 }}
          >
            {/* Outer subtle crimson aura */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-[#E11D48]/25 via-transparent to-white/10 blur-2xl"
            />

            <motion.div
              ref={cardRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              data-cursor="HELLO"
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0C0C0F] shadow-2xl"
            >
              {imgFailed ? (
                <PortraitFallback />
              ) : (
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top grayscale-[8%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
              )}

              {/* Cursor-reactive crimson rim light */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: useTransform(
                    [spotlightX, spotlightY],
                    ([sx, sy]) =>
                      `radial-gradient(360px circle at ${sx}% ${sy}%, rgba(225, 29, 72, 0.28), transparent 65%)`
                  ),
                }}
              />

              {/* Bottom caption overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/92 via-black/55 to-transparent p-6 text-left">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FF2E54]">
                  {profile.location}
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  {profile.name}
                </p>
              </div>
            </motion.div>

            {/* Rotating circular text element placed neatly at top-right with zero text overlap */}
            <div className="absolute -right-8 -top-9 z-20 hidden rounded-full bg-[#050505]/75 backdrop-blur-md sm:block md:-right-10 md:-top-10">
              <RotatingText
                text="SCROLL TO EXPLORE • PYTHON FULL STACK • "
                size={108}
                onClick={() => scrollToTarget('#about', -40)}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Tech Stack Dock — elements glide in and settle cleanly into place */}
      <div className="relative z-10 border-y border-white/[0.08] bg-[#070709]/85 py-6 backdrop-blur-sm">
        <Marquee items={marqueeTech} />
      </div>
    </section>
  );
}
