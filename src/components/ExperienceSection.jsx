import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { SectionHeader, SectionWrapper, fadeUpVariant } from './MotionPrimitives';

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <SectionHeader
        eyebrow="Experience"
        title="Professional Journey"
        subtitle="Industry-aligned training in automation, robotics, and AI systems."
      />

      <div className="max-w-4xl">
        <div className="relative pl-7 sm:pl-9 border-l border-[#263A50] space-y-8">
          {EXPERIENCE.map((item) => (
            <motion.div
              key={item.organization}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative"
            >
              {/* Timeline Dot */}
              <span className="absolute -left-[35px] sm:-left-[43px] top-6 w-4 h-4 rounded-full bg-[#00B8D9] border-4 border-[#0B1220] shadow-cyan-glow" />

              <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#263A50] hover:border-[#00B8D9]/50 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00B8D9]/15 border border-[#00B8D9]/40 text-[#00B8D9] text-xs font-mono font-semibold uppercase tracking-wider">
                    <Briefcase className="w-3.5 h-3.5" />
                    {item.organization}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8BABC3]">
                    <Calendar className="w-3.5 h-3.5 text-[#00B8D9]" />
                    {item.duration}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#EAF2F8]">
                  {item.position}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-mono text-[#00B8D9]">
                  {item.subtitle}
                </p>

                <ul className="mt-5 space-y-3">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#8BABC3] leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00B8D9] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
