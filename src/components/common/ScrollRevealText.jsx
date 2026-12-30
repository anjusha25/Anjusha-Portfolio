import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ScrollRevealText({ text, className = '' }) {
  const containerRef = useRef(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wordEls = el.querySelectorAll('.reveal-word');

    if (prefersReduced) {
      gsap.set(wordEls, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { opacity: 0.16, y: 12 },
        {
          opacity: 1,
          y: 0,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: 0.7,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text]);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="reveal-word mr-[0.26em] inline-block will-change-[opacity,transform]"
        >
          {word}
        </span>
      ))}
    </p>
  );
}
