import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Database, Layers, Wrench } from 'lucide-react';
import { skillCategories } from '../../data/skills';

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  frontend: Code2,
  backend: Layers,
  databases: Database,
  tools: Wrench,
};

export function SkillsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.skill-bar-fill'),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.05,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative border-t border-white/[0.07] bg-[#070709] py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#E11D48]/[0.07] blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="font-mono-tech text-xs text-[#E11D48]">03</span>
              <span className="h-[1px] w-12 bg-white/15" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-zinc-400">
                Capabilities
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Technical Arsenal<span className="text-[#E11D48]">.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Core technologies across frontend development, Python backends, relational databases, and everyday engineering tools.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skillCategories.map((group, idx) => {
            const Icon = iconMap[group.id] || Code2;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0C0C0F]/90 p-7 transition-colors duration-300 hover:border-[#E11D48]/45 sm:p-8"
              >
                {/* Top glow accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#E11D48]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#E11D48]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono-tech text-xs text-zinc-500">{group.index}</span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-white">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {group.description}
                  </p>
                </div>

                <ul className="mt-8 flex flex-col gap-4 border-t border-white/[0.08] pt-6">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="font-medium text-zinc-200">{skill.name}</span>
                        <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-zinc-400">
                          {skill.tag}
                        </span>
                      </div>
                      <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                        <div className="skill-bar-fill h-full w-full origin-left rounded-full bg-gradient-to-r from-[#E11D48] via-[#FF2E54] to-[#E11D48]/35" />
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
