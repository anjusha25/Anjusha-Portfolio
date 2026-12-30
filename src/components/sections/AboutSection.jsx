import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile } from '../../data/profile';
import { ScrollRevealText } from '../common/ScrollRevealText';
import { ParallaxImage } from '../common/ParallaxImage';

gsap.registerPlugin(ScrollTrigger);

function WorkspaceFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0e0e12] via-[#09090b] to-[#1f0710]">
      <div className="absolute right-8 top-8 h-40 w-40 rounded-full bg-[#E11D48]/30 blur-[65px]" />
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="h-[1px] w-16 bg-[#E11D48]" />
        <p className="font-display text-2xl font-bold tracking-tight text-white">
          Logic Meets Creativity
        </p>
        <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-zinc-400">
          Physics (Electronics) · Software Development
        </p>
      </div>
    </div>
  );
}

export function AboutSection() {
  const statsRef = useRef(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.stat-card'),
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, statsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section kicker */}
        <div className="mb-10 flex items-center gap-4">
          <span className="font-mono-tech text-xs text-[#E11D48]">01</span>
          <span className="h-[1px] w-12 bg-white/15" />
          <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-zinc-400">
            Philosophy &amp; About
          </span>
        </div>

        {/* Scroll-triggered word-by-word reveal statement */}
        <ScrollRevealText
          text={profile.statement}
          className="font-display max-w-5xl text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.75rem]"
        />

        {/* Bio + Parallax image */}
        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ParallaxImage
              src={profile.aboutImage}
              alt="Minimalist developer workspace"
              strength={38}
              fallback={<WorkspaceFallback />}
              className="aspect-[4/3] w-full rounded-2xl border border-white/10 bg-[#0C0C0F]"
            />
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            {profile.bio.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-zinc-400 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            {/* Honest Fresher Focus Pillars */}
            <div
              ref={statsRef}
              className="mt-6 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-4 lg:grid-cols-2"
            >
              {profile.highlights.map((item) => (
                <div
                  key={item.label}
                  className="stat-card rounded-xl border border-white/[0.07] bg-[#0C0C0F]/70 p-5 transition-colors hover:border-[#E11D48]/40"
                >
                  <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="mt-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
