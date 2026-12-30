import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Sparkles } from 'lucide-react';
import { journeyItems } from '../../data/experience';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const spineRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const spine = spineRef.current;
    const container = containerRef.current;
    if (!spine || !container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(spine, { scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 72%',
            end: 'bottom 60%',
            scrub: 0.5,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      className="relative border-t border-white/[0.07] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-2xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="font-mono-tech text-xs text-[#E11D48]">04</span>
            <span className="h-[1px] w-12 bg-white/15" />
            <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-zinc-400">
              Education &amp; Training
            </span>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            Academic Journey<span className="text-[#E11D48]">.</span>
          </h2>
        </div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Base timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-2 w-[1px] bg-white/10 sm:left-[11px]"
          />
          {/* GSAP-scrubbed crimson progress spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-2 w-[1px] origin-top bg-gradient-to-b from-[#E11D48] via-[#FF2E54] to-[#E11D48] sm:left-[11px]"
          />

          <div className="flex flex-col gap-10 sm:gap-12">
            {journeyItems.map((item, idx) => {
              const isOngoing = item.status === 'Ongoing';
              const Icon = isOngoing ? Sparkles : GraduationCap;

              return (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-2xl border border-white/10 bg-[#0C0C0F]/80 p-6 transition-colors duration-300 hover:border-[#E11D48]/45 sm:p-8"
                >
                  {/* Crimson milestone node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-8 flex h-4 w-4 items-center justify-center rounded-full border border-[#E11D48] bg-[#050505] sm:-left-12 sm:h-6 sm:w-6"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48] sm:h-2 sm:w-2" />
                  </span>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start md:gap-8">
                    <div className="flex flex-col gap-3 md:col-span-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#E11D48]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                          {item.type}
                        </span>
                      </div>

                      {isOngoing ? (
                        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E11D48]/40 bg-[#E11D48]/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#FF2E54]">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E11D48] opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E11D48]" />
                          </span>
                          Ongoing
                        </span>
                      ) : (
                        <span className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                          {item.status}
                        </span>
                      )}
                    </div>

                    <div className="md:col-span-4">
                      <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#E11D48]">
                        {item.organization}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-zinc-400 sm:text-base md:col-span-5">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
