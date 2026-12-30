import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/profile';
import { scrollToTarget } from '../../hooks/useLenis';
import { MagneticButton } from '../common/MagneticButton';

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#050505] py-10">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex flex-col gap-1">
          <p className="font-display text-sm font-semibold text-white">
            {profile.name}
            <span className="text-[#E11D48]">.</span>
          </p>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-500">
            © {new Date().getFullYear()} · Crafted with React, Motion, GSAP &amp; R3F
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-[0.16em] text-zinc-400 transition-colors hover:text-[#E11D48]"
            >
              {social.label}
            </a>
          ))}

          <MagneticButton
            onClick={() => scrollToTarget(0)}
            cursorLabel="TOP"
            aria-label="Back to top"
            className="h-11 w-11 rounded-full border border-white/15 bg-[#0C0C0F] text-white transition-colors hover:border-[#E11D48] hover:bg-[#E11D48]"
          >
            <ArrowUp className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
