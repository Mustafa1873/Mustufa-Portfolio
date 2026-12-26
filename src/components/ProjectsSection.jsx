import { motion } from 'framer-motion';
import { Check, Cpu, ShieldAlert } from 'lucide-react';
import { FEATURED_PROJECT } from '../data/portfolioData';
import FireFightingRobotSim from './FireFightingRobotSim';
import { SectionHeader, SectionWrapper, fadeUpVariant } from './MotionPrimitives';

export default function ProjectsSection() {
  return (
    <SectionWrapper
      id="projects"
      className="bg-[#14243A]/25 border-y border-[#263A50]/60"
    >
      <SectionHeader
        eyebrow="Featured Project"
        title="Engineering Projects"
        subtitle="Practical hardware-software integration focused on automated detection, embedded control, and safety."
      />

      {/* Project Overview Card */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="glass-card rounded-3xl p-6 sm:p-8 mb-8 border border-[#263A50]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00B8D9]/15 border border-[#00B8D9]/40 text-[#00B8D9] text-xs font-mono">
              <ShieldAlert className="w-3.5 h-3.5" />
              {FEATURED_PROJECT.tag}
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-[#EAF2F8]">
              {FEATURED_PROJECT.title}
            </h3>

            <p className="text-sm sm:text-base text-[#8BABC3] leading-relaxed">
              {FEATURED_PROJECT.description}
            </p>

            {/* Technologies */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#8BABC3] mb-3">
                Core Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {FEATURED_PROJECT.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0B1220] border border-[#263A50] text-xs font-mono text-[#EAF2F8]"
                  >
                    <Cpu className="w-3 h-3 text-[#00B8D9]" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="lg:col-span-5 bg-[#0B1220]/70 rounded-2xl border border-[#263A50] p-5 sm:p-6">
            <h4 className="font-display font-semibold text-base text-[#EAF2F8] mb-4">
              Key System Features
            </h4>
            <ul className="space-y-3">
              {FEATURED_PROJECT.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-[#8BABC3]">
                  <span className="mt-0.5 p-1 rounded-md bg-[#00B8D9]/15 text-[#00B8D9] shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Interactive Simulation */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <FireFightingRobotSim />
      </motion.div>
    </SectionWrapper>
  );
}
