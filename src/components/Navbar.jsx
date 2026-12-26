import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 glass-nav border-b border-[#263A50]/80"
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-[#111E30] border border-[#00B8D9]/50 group-hover:border-[#00B8D9] group-hover:shadow-cyan-glow transition-all flex items-center justify-center">
            <span className="font-display font-bold text-sm tracking-wider text-[#00B8D9]">
              {PROFILE.initials}
            </span>
          </div>
          <div className="hidden sm:block">
            <span className="block font-display font-semibold text-sm text-[#EAF2F8] leading-tight group-hover:text-[#00B8D9] transition-colors">
              {PROFILE.name}
            </span>
            <span className="block font-mono text-[10px] text-[#8BABC3] uppercase tracking-wider">
              Automation &amp; Robotics
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 bg-[#111E30]/70 border border-[#263A50] rounded-full p-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  isActive
                    ? 'text-[#0B1220]'
                    : 'text-[#8BABC3] hover:text-[#EAF2F8]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#00B8D9] shadow-cyan-glow"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={downloadResumePdf}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00B8D9] hover:bg-[#00B8D9]/90 text-[#0B1220] font-semibold text-xs transition-all shadow-cyan-glow cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download Resume
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-xl bg-[#111E30] border border-[#263A50] text-[#EAF2F8] hover:border-[#00B8D9] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-[#263A50] bg-[#0B1220]/95"
          >
            <div className="px-4 py-4 space-y-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#00B8D9]/15 text-[#00B8D9] border border-[#00B8D9]/40'
                        : 'text-[#8BABC3] hover:text-[#EAF2F8] hover:bg-[#111E30]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  downloadResumePdf();
                }}
                className="w-full mt-3 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#00B8D9] text-[#0B1220] font-semibold text-sm shadow-cyan-glow"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
