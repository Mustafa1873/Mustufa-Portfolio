import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Cpu, Settings, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS } from '../data/portfolioData';
import { SectionHeader, SectionWrapper } from './MotionPrimitives';

const CATEGORY_ICONS = {
  Automation: Settings,
  'AI & Data': Brain,
  Electronics: Cpu,
  Tools: Wrench,
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <SectionWrapper id="skills">
      <SectionHeader
        eyebrow="Technical Skills"
        title="My Technical Arsenal"
        subtitle="Foundational engineering knowledge across industrial automation, embedded electronics, artificial intelligence, and development tools."
      />

      {/* Category Filter Buttons */}
      <div
        role="tablist"
        aria-label="Filter skills by category"
        className="flex flex-wrap gap-2.5 mb-10"
      >
        {SKILL_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#0B1220]'
                  : 'text-[#8BABC3] hover:text-[#EAF2F8] bg-[#111E30] border border-[#263A50]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="skillFilterPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-[#00B8D9] shadow-cyan-glow"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Filtered Skill Cards */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => {
            const Icon = CATEGORY_ICONS[skill.category] || Cpu;
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, borderColor: 'rgba(0, 184, 217, 0.6)' }}
                className="glass-card rounded-2xl p-5 flex flex-col justify-between transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-[#14243A] border border-[#263A50] group-hover:border-[#00B8D9]/50 text-[#00B8D9] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#0B1220] border border-[#263A50] font-mono text-[11px] text-[#8BABC3]">
                      {skill.category}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-base text-[#EAF2F8] group-hover:text-[#00B8D9] transition-colors">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#8BABC3] leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </SectionWrapper>
  );
}
