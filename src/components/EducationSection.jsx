import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader, SectionWrapper, fadeUpVariant } from './MotionPrimitives';

export default function EducationSection() {
  return (
    <SectionWrapper id="education">
      <SectionHeader
        eyebrow="Academic Background"
        title="Education"
        subtitle="Strong academic foundation in automation, robotics, and engineering fundamentals."
      />

      <div className="relative pl-7 sm:pl-9 border-l border-[#263A50] space-y-8">
        {EDUCATION.map((edu, index) => (
          <motion.div
            key={edu.degree}
            variants={fadeUpVariant}
            custom={index * 0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            <span
              className={`absolute -left-[35px] sm:-left-[43px] top-6 w-4 h-4 rounded-full border-4 border-[#0B1220] ${
                edu.current
                  ? 'bg-[#00B8D9] shadow-cyan-glow'
                  : 'bg-[#263A50]'
              }`}
            />

            <div className="glass-card rounded-3xl p-6 sm:p-7 border border-[#263A50] hover:border-[#00B8D9]/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00B8D9]">
                  <GraduationCap className="w-4 h-4" />
                  <span>{edu.period}</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#EAF2F8]">
                  {edu.degree}
                </h3>
                <p className="text-sm text-[#8BABC3]">{edu.institution}</p>
              </div>

              <div className="shrink-0 px-4 py-3 rounded-2xl bg-[#0B1220] border border-[#263A50] text-center min-w-[115px]">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#8BABC3]">
                  {edu.scoreLabel}
                </span>
                <span className="block font-display text-xl font-bold text-[#00B8D9] mt-0.5">
                  {edu.scoreValue}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
