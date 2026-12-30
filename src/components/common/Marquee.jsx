export function Marquee({ items = [], reverse = false, outlined = false, className = '' }) {
  const content = [...items, ...items];

  return (
    <div className={`relative w-full overflow-hidden select-none ${className}`}>
      <div
        className={`flex w-max items-center gap-10 whitespace-nowrap ${
          reverse ? 'animate-marquee-right' : 'animate-marquee-left'
        }`}
      >
        {content.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span
              className={`font-display text-4xl font-bold uppercase tracking-tight sm:text-6xl md:text-7xl ${
                outlined
                  ? idx % 2 === 0
                    ? 'text-stroke'
                    : 'text-white/90'
                  : idx % 2 === 0
                    ? 'text-white/95'
                    : 'text-stroke-crimson'
              }`}
            >
              {item}
            </span>
            <span className="h-2.5 w-2.5 rotate-45 bg-[#E11D48] opacity-80" />
          </div>
        ))}
      </div>
    </div>
  );
}
