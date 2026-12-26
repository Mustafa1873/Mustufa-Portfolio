import { motion } from 'framer-motion';
import { Cpu, CircuitBoard, Cog, Radio } from 'lucide-react';

export default function HeroRoboticsVisual() {
  return (
    <div className="relative w-full max-w-[500px] mx-auto aspect-square flex items-center justify-center select-none">
      {/* Ambient Radial Glow */}
      <div className="absolute inset-8 rounded-full bg-[#00B8D9]/10 blur-3xl pointer-events-none" />

      {/* Outer Rotating Technical Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-4 rounded-full border border-dashed border-[#263A50]"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-12 rounded-full border border-[#00B8D9]/25"
      />

      {/* Main Schematic Frame */}
      <div className="relative w-[88%] h-[88%] rounded-3xl glass-card tech-grid-fine p-5 shadow-2xl overflow-hidden flex flex-col justify-between">
        {/* Top Telemetry Bar */}
        <div className="flex items-center justify-between text-[11px] font-mono text-[#8BABC3] border-b border-[#263A50]/80 pb-2.5">
          <span className="flex items-center gap-2 text-[#EAF2F8]">
            <span className="w-2 h-2 rounded-full bg-[#00B8D9] animate-pulse" />
            SYS_SCHEMATIC // AR-01
          </span>
          <span className="text-[#00B8D9]">ACTUATOR_READY</span>
        </div>

        {/* Original Animated Robotic Arm & Circuit Board SVG */}
        <svg
          viewBox="0 0 360 280"
          className="w-full h-auto my-auto drop-shadow-[0_0_16px_rgba(0,184,217,0.18)]"
          role="img"
          aria-label="Animated robotic arm and circuit board technical schematic"
        >
          <defs>
            <linearGradient id="armGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14243A" />
              <stop offset="100%" stopColor="#0B1220" />
            </linearGradient>
            <linearGradient id="cyanLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00B8D9" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#00B8D9" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#00B8D9" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* Animated Circuit Traces */}
          <g stroke="#263A50" strokeWidth="1.5" fill="none">
            <path d="M20 240 H110 L130 220 H240 L265 245 H340" />
            <path d="M20 45 H85 L105 65 H160" />
            <path d="M220 40 H295 L320 65 V125" />
            <path d="M35 160 H70 L85 175 H125" />
          </g>

          {/* Animated Signal Pulses along Circuit Traces */}
          <motion.path
            d="M20 240 H110 L130 220 H240 L265 245 H340"
            stroke="url(#cyanLine)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="24 120"
            animate={{ strokeDashoffset: [144, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M220 40 H295 L320 65 V125"
            stroke="#00B8D9"
            strokeWidth="2"
            fill="none"
            strokeDasharray="16 90"
            animate={{ strokeDashoffset: [106, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />

          {/* PCB Nodes */}
          {[
            [20, 240],
            [340, 245],
            [20, 45],
            [220, 40],
            [320, 125],
            [35, 160],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="3.5"
              fill="#111E30"
              stroke="#00B8D9"
              strokeWidth="1.5"
            />
          ))}

          {/* Robotic Base Pedestal */}
          <rect
            x="115"
            y="206"
            width="130"
            height="22"
            rx="6"
            fill="url(#armGrad)"
            stroke="#263A50"
            strokeWidth="2"
          />
          <rect
            x="140"
            y="190"
            width="80"
            height="18"
            rx="4"
            fill="#14243A"
            stroke="#00B8D9"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />

          {/* Articulated Robotic Arm Group */}
          <g>
            {/* Base Joint */}
            <circle cx="180" cy="190" r="14" fill="#111E30" stroke="#00B8D9" strokeWidth="2.5" />
            <circle cx="180" cy="190" r="5" fill="#00B8D9" />

            {/* Lower Arm Link (subtle oscillation) */}
            <motion.g
              style={{ originX: '180px', originY: '190px' }}
              animate={{ rotate: [-6, 6, -6] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M170 190 L142 115 L158 109 L190 186 Z"
                fill="url(#armGrad)"
                stroke="#263A50"
                strokeWidth="2"
              />
              <line x1="178" y1="184" x2="152" y2="116" stroke="#00B8D9" strokeOpacity="0.5" strokeWidth="1.5" />

              {/* Elbow Joint */}
              <circle cx="150" cy="112" r="11" fill="#111E30" stroke="#00B8D9" strokeWidth="2" />
              <circle cx="150" cy="112" r="4" fill="#EAF2F8" />

              {/* Upper Arm Link */}
              <motion.g
                style={{ originX: '150px', originY: '112px' }}
                animate={{ rotate: [8, -8, 8] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path
                  d="M148 103 L228 70 L234 84 L154 118 Z"
                  fill="url(#armGrad)"
                  stroke="#263A50"
                  strokeWidth="2"
                />
                <line x1="156" y1="108" x2="226" y2="79" stroke="#00B8D9" strokeOpacity="0.65" strokeWidth="1.5" />

                {/* Wrist Joint */}
                <circle cx="232" cy="77" r="9" fill="#111E30" stroke="#00B8D9" strokeWidth="2" />
                <circle cx="232" cy="77" r="3" fill="#00B8D9" />

                {/* End-Effector Gripper */}
                <g transform="translate(239, 70)">
                  <path d="M0 4 L18 -6 L26 -2 L10 8" fill="none" stroke="#EAF2F8" strokeWidth="2" strokeLinecap="round" />
                  <path d="M0 10 L18 20 L26 16 L10 6" fill="none" stroke="#EAF2F8" strokeWidth="2" strokeLinecap="round" />
                  {/* Target Sensor Pulse */}
                  <motion.circle
                    cx="26"
                    cy="7"
                    r="8"
                    fill="none"
                    stroke="#00B8D9"
                    strokeWidth="1.5"
                    animate={{ scale: [0.8, 1.8, 0.8], opacity: [0.8, 0, 0.8] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <circle cx="26" cy="7" r="3" fill="#00B8D9" />
                </g>
              </motion.g>
            </motion.g>
          </g>

          {/* Coordinate Reticle */}
          <g stroke="#00B8D9" strokeOpacity="0.35" strokeWidth="1">
            <line x1="290" y1="148" x2="310" y2="148" />
            <line x1="300" y1="138" x2="300" y2="158" />
            <circle cx="300" cy="148" r="14" fill="none" strokeDasharray="3 3" />
          </g>
        </svg>

        {/* Bottom Status Strip */}
        <div className="flex items-center justify-between text-[11px] font-mono text-[#8BABC3] border-t border-[#263A50]/80 pt-2.5">
          <span>KINEMATICS: 3-DOF</span>
          <span className="text-[#EAF2F8]">CONTROL: ARDUINO / AI</span>
        </div>
      </div>

      {/* Floating Electronic Component Badges */}
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-2 right-4 sm:right-6 px-3 py-2 rounded-xl bg-[#111E30]/95 border border-[#00B8D9]/40 shadow-cyan-glow flex items-center gap-2"
      >
        <Cpu className="w-4 h-4 text-[#00B8D9]" />
        <span className="font-mono text-xs text-[#EAF2F8]">MCU Control</span>
      </motion.div>

      <motion.div
        animate={{ y: [6, -6, 6] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 -left-2 sm:left-0 px-3 py-2 rounded-xl bg-[#111E30]/95 border border-[#263A50] shadow-lg flex items-center gap-2"
      >
        <CircuitBoard className="w-4 h-4 text-[#00B8D9]" />
        <span className="font-mono text-xs text-[#EAF2F8]">Embedded I/O</span>
      </motion.div>

      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="hidden sm:flex absolute top-1/2 -right-4 px-2.5 py-1.5 rounded-lg bg-[#14243A]/95 border border-[#263A50] items-center gap-1.5"
      >
        <Radio className="w-3.5 h-3.5 text-[#00B8D9]" />
        <span className="font-mono text-[11px] text-[#8BABC3]">IR Sensor</span>
      </motion.div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        className="hidden sm:flex absolute top-8 -left-2 p-2 rounded-full bg-[#111E30] border border-[#263A50] text-[#00B8D9]"
      >
        <Cog className="w-4 h-4" />
      </motion.div>
    </div>
  );
}
