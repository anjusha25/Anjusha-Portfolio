import { motion } from 'motion/react';

export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      }}
      exit={{
        opacity: 0,
        y: -14,
        transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] },
      }}
    >
      {/* Subtle crimson entrance curtain */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'top' }}
        className="pointer-events-none fixed inset-0 z-[90] bg-gradient-to-b from-[#E11D48]/20 via-[#050505] to-[#050505]"
      />
      {children}
    </motion.div>
  );
}
