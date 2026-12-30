import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../../data/profile';
import { scrollToTarget } from '../../hooks/useLenis';
import { MagneticButton } from '../common/MagneticButton';

export function Navbar({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [clock, setClock] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'Asia/Kolkata',
        });
        setClock(formatted);
      } catch {
        setClock('');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToTarget(href, -40), 420);
    } else {
      scrollToTarget(href, -40);
    }
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/[0.07] bg-[#050505]/78 backdrop-blur-xl py-3.5'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand monogram */}
        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false);
            if (location.pathname === '/') scrollToTarget(0);
          }}
          data-cursor="HOME"
          className="group flex items-center gap-3"
        >
          <span className="inline-flex h-9 min-w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0C0C0F] px-2.5 font-display text-xs font-bold tracking-wider text-white transition-all duration-300 group-hover:border-[#E11D48] group-hover:bg-[#E11D48]">
            {profile.monogram}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-white sm:inline">
            {profile.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
          {profile.navLinks.slice(0, 4).map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="group relative py-1 text-xs font-medium uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-white"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 h-[1px] w-full origin-right scale-x-0 bg-[#E11D48] transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          {clock && (
            <span className="hidden items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-400 xl:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48] shadow-[0_0_8px_#E11D48]" />
              {clock} IST
            </span>
          )}

          <MagneticButton
            as="a"
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            cursorLabel="TALK"
            className="hidden rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-colors duration-300 hover:border-[#E11D48] hover:bg-[#E11D48] sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>

          {/* Menu toggle for mobile & tablet */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0C0C0F]/80 text-white backdrop-blur-sm transition-colors hover:border-[#E11D48] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
