import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Globe, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader, SectionWrapper, fadeUpVariant } from './MotionPrimitives';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard API unavailable in some restricted contexts
    }
  };

  return (
    <SectionWrapper
      id="contact"
      className="bg-[#14243A]/25 border-t border-[#263A50]/60"
    >
      <SectionHeader
        eyebrow="Get In Touch"
        title="Let's Build Something Intelligent Together."
        subtitle="I am open to internship opportunities, engineering collaborations and discussions about innovative technologies. Feel free to connect with me."
      />

      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {/* Email Card */}
        <div className="glass-card rounded-2xl p-5 border border-[#263A50]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-xl bg-[#00B8D9]/15 border border-[#00B8D9]/30 text-[#00B8D9] shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#8BABC3]">
                  Email
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="block text-sm font-medium text-[#EAF2F8] hover:text-[#00B8D9] transition-colors truncate"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="p-2 rounded-lg bg-[#0B1220] border border-[#263A50] hover:border-[#00B8D9] text-[#8BABC3] hover:text-[#00B8D9] transition-colors shrink-0 cursor-pointer"
            >
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-[#00B8D9]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* LinkedIn Card */}
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card rounded-2xl p-5 border border-[#263A50] hover:border-[#00B8D9]/60 transition-colors flex items-center gap-3 group"
        >
          <div className="p-2.5 rounded-xl bg-[#00B8D9]/15 border border-[#00B8D9]/30 text-[#00B8D9] shrink-0">
            <Linkedin className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-[#8BABC3]">
              LinkedIn
            </span>
            <span className="block text-sm font-medium text-[#EAF2F8] group-hover:text-[#00B8D9] transition-colors truncate">
              linkedin.com/in/jariwala-gulam-mustufa-ar-ssgp-dte
            </span>
          </div>
        </a>

        {/* GitHub Card */}
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card rounded-2xl p-5 border border-[#263A50] hover:border-[#00B8D9]/60 transition-colors flex items-center gap-3 group"
        >
          <div className="p-2.5 rounded-xl bg-[#00B8D9]/15 border border-[#00B8D9]/30 text-[#00B8D9] shrink-0">
            <Github className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-[#8BABC3]">
              GitHub
            </span>
            <span className="block text-sm font-medium text-[#EAF2F8] group-hover:text-[#00B8D9] transition-colors truncate">
              github.com/Mustafa1873
            </span>
          </div>
        </a>

        {/* Location Card */}
        <div className="glass-card rounded-2xl p-5 border border-[#263A50] flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#00B8D9]/15 border border-[#00B8D9]/30 text-[#00B8D9] shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-wider text-[#8BABC3]">
              Location
            </span>
            <span className="block text-sm font-medium text-[#EAF2F8]">
              {PROFILE.location}
            </span>
          </div>
        </div>

        {/* Languages Card */}
        <div className="glass-card rounded-2xl p-5 border border-[#263A50] flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#00B8D9]/15 border border-[#00B8D9]/30 text-[#00B8D9] shrink-0">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-wider text-[#8BABC3]">
              Languages
            </span>
            <span className="block text-sm font-medium text-[#EAF2F8]">
              {PROFILE.languages.join(', ')}
            </span>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
