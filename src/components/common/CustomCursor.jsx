import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react';
import { useIsTouchDevice } from '../../hooks/useIsTouchDevice';

export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState('');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 190, damping: 22, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 190, damping: 22, mass: 0.45 });

  useEffect(() => {
    if (isTouch) return;
    document.body.classList.add('custom-cursor-active');

    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      const interactive = target?.closest?.('a, button, [data-cursor], input, textarea');
      const customLabel = target?.closest?.('[data-cursor]')?.getAttribute('data-cursor') || '';

      setHovered(Boolean(interactive));
      setLabel(customLabel);
    };

    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
    };
  }, [isTouch, cursorX, cursorY, visible]);

  if (isTouch) return null;

  return (
    <>
      {/* Trailing ring / label pill */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full border border-white/30 backdrop-blur-[2px]"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: label ? 76 : hovered ? 52 : 34,
          height: label ? 76 : hovered ? 52 : 34,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.84 : 1,
          backgroundColor: label
            ? 'rgba(225, 29, 72, 0.92)'
            : hovered
              ? 'rgba(225, 29, 72, 0.14)'
              : 'rgba(255, 255, 255, 0)',
          borderColor: label
            ? 'rgba(225, 29, 72, 1)'
            : hovered
              ? 'rgba(225, 29, 72, 0.7)'
              : 'rgba(255, 255, 255, 0.28)',
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatePresence mode="wait">
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.15 }}
              className="font-mono-tech text-[10px] font-medium tracking-[0.18em] text-white"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Crisp center dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-[#E11D48]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !label ? 1 : 0,
          scale: pressed ? 0.6 : hovered ? 1.35 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
