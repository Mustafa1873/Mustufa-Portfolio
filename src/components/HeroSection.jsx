import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { ACHIEVEMENTS, PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';
import HeroRoboticsVisual from './HeroRoboticsVisual';
import ProfilePhoto from './ProfilePhoto';

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing & rotating role effect
  useEffect(() => {
    const currentRole = PROFILE.roles[roleIndex];
    let timeoutId;

    if (!isDeleting && displayText.length < currentRole.length) {
      timeoutId = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }, 55);
    } else if (!isDeleting && displayText.length === currentRole.length) {
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, 1900);
    } else if (isDeleting && displayText.length > 0) {
      timeoutId = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      }, 30);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }

    return () => clearTimeout(timeoutId);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Open to Internship Badge + Location */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00B8D9]/15 border border-[#00B8D9]/45 text-[#00B8D9] text-xs font-semibold tracking-wide shadow-cyan-glow">
                <span className="w-2 h-2 rounded-full bg-[#00B8D9] animate-pulse" />
                Open to Internship
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111E30] border border-[#263A50] text-[#8BABC3] text-xs">
                <MapPin className="w-3.5 h-3.5 text-[#00B8D9]" />
                {PROFILE.shortLocation}
              </span>
            </motion.div>

            {/* Name & Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="space-y-3"
            >
              <p className="font-mono text-sm sm:text-base text-[#00B8D9] tracking-wide">
                {PROFILE.name}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#EAF2F8] leading-[1.1] tracking-tight">
                {PROFILE.headline}
              </h1>
            </motion.div>

            {/* Animated Typing Role */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="flex items-center gap-2.5 font-mono text-base sm:text-lg text-[#EAF2F8] min-h-[2rem]"
            >
              <Sparkles className="w-4 h-4 text-[#00B8D9] shrink-0" />
              <span>{displayText}</span>
              <span className="inline-block w-0.5 h-5 bg-[#00B8D9] animate-pulse" />
            </motion.div>

            {/* Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="text-base sm:text-lg text-[#8BABC3] leading-relaxed max-w-2xl"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Action Buttons & Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00B8D9] hover:bg-[#00B8D9]/90 text-[#0B1220] font-semibold text-sm transition-all shadow-cyan-glow cursor-pointer"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={downloadResumePdf}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111E30] hover:bg-[#14243A] border border-[#263A50] hover:border-[#00B8D9]/60 text-[#EAF2F8] font-medium text-sm transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#00B8D9]" />
                Download Resume
              </motion.button>

              <div className="flex items-center gap-2.5 ml-1">
                <motion.a
                  whileHover={{ y: -2 }}
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-xl bg-[#111E30] border border-[#263A50] hover:border-[#00B8D9] text-[#8BABC3] hover:text-[#00B8D9] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-3 rounded-xl bg-[#111E30] border border-[#263A50] hover:border-[#00B8D9] text-[#8BABC3] hover:text-[#00B8D9] transition-colors"
                >
                  <Github className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send Email"
                  className="p-3 rounded-xl bg-[#111E30] border border-[#263A50] hover:border-[#00B8D9] text-[#8BABC3] hover:text-[#00B8D9] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Profile Photo + Original Animated Robotics Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center gap-6"
          >
            <ProfilePhoto />
            <div className="w-full max-w-[360px]">
              <HeroRoboticsVisual />
            </div>
          </motion.div>
        </div>

        {/* Three Achievement Cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {ACHIEVEMENTS.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -4, borderColor: 'rgba(0, 184, 217, 0.6)' }}
              className="glass-card rounded-2xl p-5 transition-all"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#00B8D9]">
                {item.value}
              </div>
              <div className="mt-1 font-semibold text-sm text-[#EAF2F8]">
                {item.label}
              </div>
              <div className="mt-0.5 text-xs text-[#8BABC3]">{item.sublabel}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
