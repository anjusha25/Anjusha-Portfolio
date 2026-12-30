import { useId } from 'react';
import { ArrowDown } from 'lucide-react';

export function RotatingText({
  text = 'SCROLL TO EXPLORE • PYTHON FULL STACK • ',
  size = 132,
  className = '',
  onClick,
}) {
  const radius = 52;
  const pathId = useId();

  return (
    <button
      type="button"
      onClick={onClick}
      data-cursor="SCROLL"
      aria-label="Scroll down to explore"
      className={`group relative inline-flex items-center justify-center rounded-full focus:outline-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 140 140"
        className="animate-spin-slow h-full w-full text-zinc-400 transition-colors duration-300 group-hover:text-white"
      >
        <defs>
          <path
            id={pathId}
            d={`M 70, 70 m -${radius}, 0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />
        </defs>
        <text
          className="font-mono-tech fill-current text-[10px] uppercase tracking-[0.22em]"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      <span className="absolute flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#0C0C0F]/80 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#E11D48] group-hover:bg-[#E11D48]">
        <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
      </span>
    </button>
  );
}
