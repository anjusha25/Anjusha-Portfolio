import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  as = 'button',
  href,
  onClick,
  cursorLabel,
  type = 'button',
  ...props
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rawInnerX = useMotionValue(0);
  const rawInnerY = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.4 });
  const innerX = useSpring(rawInnerX, { stiffness: 180, damping: 18, mass: 0.4 });
  const innerY = useSpring(rawInnerY, { stiffness: 180, damping: 18, mass: 0.4 });

  const handleMouseMove = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
    rawInnerX.set(relX * (strength * 0.45));
    rawInnerY.set(relY * (strength * 0.45));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    rawInnerX.set(0);
    rawInnerY.set(0);
  };

  const Component = as === 'a' ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      type={as === 'button' ? type : undefined}
      href={as === 'a' ? href : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.96 }}
      data-cursor={cursorLabel || ''}
      className={`relative inline-flex items-center justify-center ${className}`}
      {...props}
    >
      <motion.span
        style={{ x: innerX, y: innerY }}
        className="relative z-10 inline-flex items-center justify-center gap-2"
      >
        {children}
      </motion.span>
    </Component>
  );
}
