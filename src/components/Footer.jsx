import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0B1220] border-t border-[#263A50] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-[#263A50]/70">
          {/* Brand */}
          <div className="md:col-span-5 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#111E30] border border-[#00B8D9]/50 shadow-cyan-glow flex items-center justify-center shrink-0">
              <span className="font-display font-bold text-base tracking-wider text-[#00B8D9]">
                {PROFILE.initials}
              </span>
            </div>
            <div>
              <p className="font-display font-semibold text-base text-[#EAF2F8]">
                {PROFILE.name}
              </p>
              <p className="text-xs font-mono text-[#8BABC3]">
                Automation &amp; Robotics Engineering
              </p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-5 flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="text-xs sm:text-sm text-[#8BABC3] hover:text-[#00B8D9] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social & Back to Top */}
          <div className="md:col-span-2 flex items-center md:justify-end gap-2.5">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-[#111E30] border border-[#263A50] hover:border-[#00B8D9] text-[#8BABC3] hover:text-[#00B8D9] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-[#111E30] border border-[#263A50] hover:border-[#00B8D9] text-[#8BABC3] hover:text-[#00B8D9] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="p-2.5 rounded-xl bg-[#111E30] border border-[#263A50] hover:border-[#00B8D9] text-[#8BABC3] hover:text-[#00B8D9] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2.5 rounded-xl bg-[#00B8D9] text-[#0B1220] shadow-cyan-glow cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8BABC3]">
          <p>&copy; 2026 {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Built with React, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
