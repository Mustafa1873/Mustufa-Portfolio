import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export default function PageLoader({ onComplete }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.45, delay: 0.85, ease: 'easeInOut' }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1220] pointer-events-none"
      aria-hidden="true"
    >
      <div className="relative flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="w-20 h-20 rounded-2xl bg-[#111E30] border border-[#00B8D9]/50 shadow-cyan-glow flex items-center justify-center"
        >
          <span className="font-display font-bold text-2xl tracking-wider text-[#00B8D9]">
            {PROFILE.initials}
          </span>
        </motion.div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          className="absolute -inset-3 rounded-3xl border border-dashed border-[#00B8D9]/40"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.35 }}
        className="mt-6 flex items-center gap-2 font-mono text-xs text-[#8BABC3] tracking-widest uppercase"
      >
        <span className="w-2 h-2 rounded-full bg-[#00B8D9] animate-ping" />
        Initializing Automation Portfolio
      </motion.div>
    </motion.div>
  );
}
