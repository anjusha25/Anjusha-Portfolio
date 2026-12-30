import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectCategories, projects } from '../../data/projects';
import { ProjectCard3D } from './ProjectCard3D';

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      className="relative border-t border-white/[0.07] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="font-mono-tech text-xs text-[#E11D48]">02</span>
              <span className="h-[1px] w-12 bg-white/15" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-zinc-400">
                Selected Work
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Featured Projects<span className="text-[#E11D48]">.</span>
            </h2>
          </div>

          {/* Animated filter tabs */}
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#E11D48]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Tilt Project Grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-18 lg:grid-cols-3 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard3D key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
