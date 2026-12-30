import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  strength = 42,
  fallback,
}) {
  const wrapperRef = useRef(null);
  const mediaRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const media = mediaRef.current;
    if (!wrapper || !media) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        media,
        { y: -strength, scale: 1.14 },
        {
          y: strength,
          scale: 1.14,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [strength]);

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
      <div ref={mediaRef} className="h-full w-full will-change-transform">
        {failed && fallback ? (
          fallback
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover ${imgClassName}`}
          />
        )}
      </div>
    </div>
  );
}
