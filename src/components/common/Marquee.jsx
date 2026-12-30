import { motion } from 'motion/react';

/**
 * Animated Tech Stack Dock:
 * Each stack badge enters with staggered directional motion and settles cleanly
 * into a crisp, balanced, readable resting position (instead of an unreadable looping marquee).
 */
export function Marquee({ items = [], className = '' }) {
  return (
    <div className={`relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 ${className}`}>
      <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-between lg:gap-8">
        <motion.span
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-zinc-500"
        >
          Core Stack<span className="text-[#E11D48]"> //</span>
        </motion.span>

        <ul className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 lg:justify-end">
          {items.map((item, idx) => (
            <motion.li
              key={item}
              initial={{
                opacity: 0,
                y: idx % 2 === 0 ? 18 : -14,
                x: idx < items.length / 2 ? -12 : 12,
                scale: 0.9,
              }}
              whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                type: 'spring',
                stiffness: 170,
                damping: 20,
                delay: idx * 0.045,
              }}
              whileHover={{
                y: -3,
                transition: { duration: 0.18 },
              }}
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0C0C0F]/90 px-4 py-2 text-xs font-medium tracking-[0.06em] text-zinc-200 backdrop-blur-sm transition-colors duration-300 hover:border-[#E11D48]/60 hover:bg-[#141418] hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]/75 transition-transform duration-300 group-hover:scale-125 group-hover:bg-[#FF2E54]" />
              <span className="font-mono-tech uppercase">{item}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
