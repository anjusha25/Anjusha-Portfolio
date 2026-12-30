import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../../data/profile';
import { scrollToTarget } from '../../hooks/useLenis';

export function MobileMenu({ open, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleLink = (e, href) => {
    e.preventDefault();
    onClose();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToTarget(href, -40), 420);
    } else {
      setTimeout(() => scrollToTarget(href, -40), 200);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#050505] px-6 pb-10 pt-28 sm:px-10 lg:hidden"
        >
          <div className="absolute right-[-120px] top-24 h-80 w-80 rounded-full bg-[#E11D48]/15 blur-[100px]" />

          <nav className="relative z-10 flex flex-col divide-y divide-white/[0.08]">
            {profile.navLinks.map((link, idx) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 + idx * 0.06, duration: 0.45 }}
                className="group flex items-center justify-between py-5"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono-tech text-xs text-[#E11D48]">{link.index}</span>
                  <span className="font-display text-3xl font-bold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">
                    {link.label}
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-zinc-500 transition-colors group-hover:text-[#E11D48]" />
              </motion.a>
            ))}
          </nav>

          <div className="relative z-10 mt-8 flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
            {profile.email ? (
              <a
                href={`mailto:${profile.email}`}
                className="font-mono-tech text-xs text-zinc-300 hover:text-white"
              >
                {profile.email}
              </a>
            ) : (
              <span className="font-mono-tech text-xs text-zinc-400">
                {profile.location}
              </span>
            )}
            <div className="flex flex-wrap gap-5">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs uppercase tracking-[0.16em] text-zinc-400 hover:text-[#E11D48]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
