import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PHOTO_CANDIDATES = [
  '/profile.jpg',
  '/profile.jpeg',
  '/profile.png',
  '/profile.webp',
  '/profile.jpg.jpg',
  '/profile.jpg.jpeg',
  '/profile.jpg.png',
];

export default function ProfilePhoto() {
  const [candidateIdx, setCandidateIdx] = useState(0);
  const allFailed = candidateIdx >= PHOTO_CANDIDATES.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.12 }}
      className="relative w-full max-w-[320px] mx-auto"
    >
      {/* Subtle Cyan Glow */}
      <div className="absolute -inset-2 rounded-3xl bg-[#00B8D9]/15 blur-2xl pointer-events-none" />

      <div className="relative glass-card rounded-3xl p-3 border border-[#00B8D9]/45 shadow-cyan-glow">
        {/* Top Frame Header */}
        <div className="flex items-center justify-between px-2 pb-2.5 text-[10px] font-mono text-[#8BABC3]">
          <span className="flex items-center gap-1.5 text-[#EAF2F8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B8D9] animate-pulse" />
            PROFILE_ID // {PROFILE.initials}
          </span>
          <span className="text-[#00B8D9]">SURAT, IN</span>
        </div>

        {/* Photo Container */}
        <div className="relative aspect-[4/4.3] w-full rounded-2xl overflow-hidden bg-[#0B1220] border border-[#263A50] tech-grid-fine flex items-center justify-center">
          {!allFailed ? (
            <img
              src={PHOTO_CANDIDATES[candidateIdx]}
              alt={PROFILE.name}
              onError={() => setCandidateIdx((idx) => idx + 1)}
              className="w-full h-full object-cover object-[50%_38%] scale-[1.18]"
            />
          ) : (
            <div className="p-6 text-center flex flex-col items-center justify-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-[#14243A] border border-[#00B8D9]/40 flex items-center justify-center text-[#00B8D9]">
                <User className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="font-display font-semibold text-sm text-[#EAF2F8]">
                  Your Photo Here
                </p>
                <p className="text-[11px] font-mono text-[#8BABC3] leading-relaxed">
                  Add your photo as{' '}
                  <span className="text-[#00B8D9]">public/profile.jpg</span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111E30] border border-[#263A50] text-[10px] font-mono text-[#8BABC3]">
                <Camera className="w-3 h-3 text-[#00B8D9]" />
                Portrait Ready
              </span>
            </div>
          )}

          {/* Corner Technical Brackets */}
          <span className="pointer-events-none absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#00B8D9]/70 rounded-tl" />
          <span className="pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#00B8D9]/70 rounded-tr" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#00B8D9]/70 rounded-bl" />
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#00B8D9]/70 rounded-br" />
        </div>
      </div>
    </motion.div>
  );
}
