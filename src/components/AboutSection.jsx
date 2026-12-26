import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  SectionHeader,
  SectionWrapper,
  fadeUpVariant,
  staggerContainer,
  staggerItem,
} from './MotionPrimitives';

const ACADEMIC_CARDS = [
  {
    icon: GraduationCap,
    label: 'College',
    value: 'Dr. S & S.S. Gandhy College of Engineering, Surat',
  },
  {
    icon: BookOpen,
    label: 'Course',
    value: 'Diploma in Automation & Robotics Engineering',
  },
  {
    icon: Calendar,
    label: 'Expected Graduation',
    value: '2027',
  },
  {
    icon: Award,
    label: 'CGPA',
    value: '9.08',
  },
];

export default function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-[#14243A]/25 border-y border-[#263A50]/60">
      <SectionHeader
        eyebrow="About Me"
        title="Turning Ideas Into Intelligent Solutions"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Bio & Academic Info Cards */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4 text-[#8BABC3] text-base sm:text-lg leading-relaxed"
          >
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
          >
            {ACADEMIC_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.label}
                  variants={staggerItem}
                  whileHover={{ y: -3, borderColor: 'rgba(0, 184, 217, 0.5)' }}
                  className="glass-card rounded-2xl p-5 transition-all"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-[#00B8D9]/15 border border-[#00B8D9]/30 text-[#00B8D9]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#8BABC3]">
                      {card.label}
                    </span>
                  </div>
                  <p className="font-medium text-sm sm:text-base text-[#EAF2F8] leading-snug">
                    {card.value}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Right: Animated Automation Control Loop Technical Illustration */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="glass-card tech-grid-fine rounded-3xl p-6 border border-[#263A50] relative overflow-hidden">
            <div className="flex items-center justify-between text-xs font-mono text-[#8BABC3] mb-4 pb-3 border-b border-[#263A50]">
              <span>CONTROL_LOOP // CLOSED-LOOP</span>
              <span className="text-[#00B8D9]">FEEDBACK_ACTIVE</span>
            </div>

            <svg
              viewBox="0 0 340 270"
              className="w-full h-auto"
              role="img"
              aria-label="Animated closed-loop automation system diagram"
            >
              {/* Connecting Loop Paths */}
              <rect
                x="44"
                y="46"
                width="252"
                height="176"
                rx="22"
                fill="none"
                stroke="#263A50"
                strokeWidth="2"
              />
              <motion.rect
                x="44"
                y="46"
                width="252"
                height="176"
                rx="22"
                fill="none"
                stroke="#00B8D9"
                strokeWidth="2"
                strokeDasharray="24 140"
                animate={{ strokeDashoffset: [164, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              />

              {/* Node 1: Sensors */}
              <g transform="translate(22, 24)">
                <rect width="128" height="54" rx="12" fill="#111E30" stroke="#00B8D9" strokeWidth="1.5" />
                <text x="64" y="24" textAnchor="middle" fill="#00B8D9" fontSize="10" fontFamily="monospace">
                  01 // INPUT
                </text>
                <text x="64" y="41" textAnchor="middle" fill="#EAF2F8" fontSize="12" fontWeight="600">
                  Sensors &amp; Data
                </text>
              </g>

              {/* Node 2: AI / Controller */}
              <g transform="translate(190, 24)">
                <rect width="128" height="54" rx="12" fill="#111E30" stroke="#00B8D9" strokeWidth="1.5" />
                <text x="64" y="24" textAnchor="middle" fill="#00B8D9" fontSize="10" fontFamily="monospace">
                  02 // LOGIC
                </text>
                <text x="64" y="41" textAnchor="middle" fill="#EAF2F8" fontSize="12" fontWeight="600">
                  MCU &amp; AI Control
                </text>
              </g>

              {/* Node 3: Actuators */}
              <g transform="translate(190, 192)">
                <rect width="128" height="54" rx="12" fill="#111E30" stroke="#263A50" strokeWidth="1.5" />
                <text x="64" y="24" textAnchor="middle" fill="#00B8D9" fontSize="10" fontFamily="monospace">
                  03 // ACTION
                </text>
                <text x="64" y="41" textAnchor="middle" fill="#EAF2F8" fontSize="12" fontWeight="600">
                  Motors &amp; Drivers
                </text>
              </g>

              {/* Node 4: Environment */}
              <g transform="translate(22, 192)">
                <rect width="128" height="54" rx="12" fill="#111E30" stroke="#263A50" strokeWidth="1.5" />
                <text x="64" y="24" textAnchor="middle" fill="#00B8D9" fontSize="10" fontFamily="monospace">
                  04 // FEEDBACK
                </text>
                <text x="64" y="41" textAnchor="middle" fill="#EAF2F8" fontSize="12" fontWeight="600">
                  Physical System
                </text>
              </g>

              {/* Center Core */}
              <motion.circle
                cx="170"
                cy="135"
                r="34"
                fill="#14243A"
                stroke="#00B8D9"
                strokeWidth="1.5"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
              <text x="170" y="132" textAnchor="middle" fill="#EAF2F8" fontSize="10" fontFamily="monospace" fontWeight="600">
                INTELLIGENT
              </text>
              <text x="170" y="146" textAnchor="middle" fill="#00B8D9" fontSize="10" fontFamily="monospace">
                AUTOMATION
              </text>
            </svg>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
