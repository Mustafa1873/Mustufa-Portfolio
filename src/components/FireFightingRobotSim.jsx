import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  Flame,
  Info,
  Play,
  RotateCcw,
} from 'lucide-react';
import { ROBOT_COMPONENTS, SIMULATION_STEPS } from '../data/portfolioData';

export default function FireFightingRobotSim() {
  const [selectedComponentId, setSelectedComponentId] = useState('arduino');
  const [simStep, setSimStep] = useState(0); // 0 = idle, 1..7 = active sequence
  const [isRunning, setIsRunning] = useState(false);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const startSimulation = () => {
    clearTimers();
    setIsRunning(true);
    setSimStep(1);

    const schedule = [
      { step: 2, delay: 1100, comp: 'irSensor' },
      { step: 3, delay: 2300, comp: 'arduino' },
      { step: 4, delay: 3500, comp: 'l298n' },
      { step: 5, delay: 4700, comp: 'dcMotors' },
      { step: 6, delay: 6200, comp: 'waterPump' },
      { step: 7, delay: 7900, comp: 'waterPump' },
    ];

    schedule.forEach(({ step, delay, comp }) => {
      const id = setTimeout(() => {
        setSimStep(step);
        if (comp) setSelectedComponentId(comp);
        if (step === 7) {
          setIsRunning(false);
        }
      }, delay);
      timersRef.current.push(id);
    });
  };

  const resetSimulation = () => {
    clearTimers();
    setIsRunning(false);
    setSimStep(0);
  };

  const activeComponent = ROBOT_COMPONENTS[selectedComponentId];
  const fireVisible = simStep >= 1 && simStep <= 6;
  const irDetecting = simStep >= 2 && simStep <= 6;
  const arduinoActive = simStep >= 3 && simStep <= 6;
  const driverActive = simStep >= 4 && simStep <= 5;
  const robotMoved = simStep >= 5;
  const pumpSpraying = simStep === 6;
  const extinguished = simStep === 7;

  const isHighlighted = (id) =>
    selectedComponentId === id ||
    (simStep > 0 && SIMULATION_STEPS[simStep - 1]?.activeComponent === id);

  return (
    <div className="glass-card rounded-3xl border border-[#263A50] overflow-hidden">
      {/* Simulation Top Bar */}
      <div className="px-5 sm:px-6 py-4 bg-[#14243A]/70 border-b border-[#263A50] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00B8D9] animate-pulse" />
          <div>
            <h3 className="font-display font-semibold text-sm sm:text-base text-[#EAF2F8]">
              Interactive Fire Fighting Robot Simulation
            </h3>
            <p className="text-[11px] font-mono text-[#8BABC3]">
              Illustrative simulation only — not a live hardware connection
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={startSimulation}
            disabled={isRunning}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00B8D9] hover:bg-[#00B8D9]/90 disabled:opacity-60 text-[#0B1220] font-semibold text-xs sm:text-sm transition-all shadow-cyan-glow cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            {isRunning ? 'Simulating...' : 'Simulate a Fire'}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={resetSimulation}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111E30] hover:bg-[#0B1220] border border-[#263A50] text-[#EAF2F8] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#00B8D9]" />
            Reset Simulation
          </motion.button>
        </div>
      </div>

      {/* Main Interactive Arena + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Top-View Technical Robot Arena */}
        <div className="lg:col-span-7 p-4 sm:p-6 tech-grid-fine bg-[#0B1220]/70 border-b lg:border-b-0 lg:border-r border-[#263A50] flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#8BABC3] mb-3">
            <span>TOP-VIEW SCHEMATIC // CLICK ANY MODULE TO INSPECT</span>
            <span className="text-[#00B8D9]">
              {simStep === 0
                ? 'STATUS: STANDBY'
                : extinguished
                  ? 'STATUS: SAFE'
                  : `STEP ${simStep}/7`}
            </span>
          </div>

          <div className="relative w-full rounded-2xl bg-[#0B1220] border border-[#263A50] p-2 overflow-hidden">
            <svg
              viewBox="0 0 640 310"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Top-view interactive schematic of Fire Fighting Robot"
            >
              {/* Arena Coordinate Lines */}
              <line x1="0" y1="155" x2="640" y2="155" stroke="#263A50" strokeOpacity="0.35" strokeDasharray="4 4" />
              <line x1="460" y1="20" x2="460" y2="290" stroke="#263A50" strokeOpacity="0.35" strokeDasharray="4 4" />

              {/* Hazard Target Zone (Right Side) */}
              <g transform="translate(525, 155)">
                <circle
                  r="48"
                  fill="none"
                  stroke={fireVisible ? '#00B8D9' : '#263A50'}
                  strokeOpacity={fireVisible ? 0.55 : 0.4}
                  strokeDasharray="5 4"
                  strokeWidth="1.5"
                />
                <text
                  x="0"
                  y="66"
                  textAnchor="middle"
                  fill="#8BABC3"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  HAZARD_ZONE
                </text>

                {/* Simulated Fire */}
                <AnimatePresence>
                  {fireVisible && (
                    <motion.g
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [0.95, 1.08, 0.95], opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{
                        scale: { duration: 0.9, repeat: Infinity, ease: 'easeInOut' },
                        opacity: { duration: 0.35 },
                      }}
                    >
                      <circle r="30" fill="#00B8D9" fillOpacity="0.14" />
                      <path
                        d="M0 -28 C12 -14 20 -2 15 14 C11 24 -11 24 -15 14 C-20 -2 -12 -14 0 -28 Z"
                        fill="#EAF2F8"
                        stroke="#00B8D9"
                        strokeWidth="2"
                      />
                      <path
                        d="M0 -14 C6 -6 9 2 6 10 C4 16 -4 16 -6 10 C-9 2 -6 -6 0 -14 Z"
                        fill="#00B8D9"
                      />
                      <text
                        x="0"
                        y="-34"
                        textAnchor="middle"
                        fill="#EAF2F8"
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        FIRE DETECTED
                      </text>
                    </motion.g>
                  )}
                </AnimatePresence>

                {/* Extinguished Confirmation Badge */}
                {extinguished && (
                  <motion.g
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    <circle r="24" fill="#111E30" stroke="#00B8D9" strokeWidth="2" />
                    <path
                      d="M-9 0 L-2 7 L10 -6"
                      fill="none"
                      stroke="#00B8D9"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.g>
                )}
              </g>

              {/* Animated Robot Assembly (Moves toward fire on Step 5+) */}
              <motion.g
                animate={{ x: robotMoved ? 145 : 0 }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* 4 DC Motors & Wheels (Top-view) */}
                <g
                  onClick={() => setSelectedComponentId('dcMotors')}
                  className="cursor-pointer"
                >
                  {[
                    { x: 92, y: 66 },
                    { x: 210, y: 66 },
                    { x: 92, y: 224 },
                    { x: 210, y: 224 },
                  ].map((wheel, idx) => (
                    <g key={idx}>
                      <rect
                        x={wheel.x}
                        y={wheel.y}
                        width="44"
                        height="20"
                        rx="5"
                        fill="#14243A"
                        stroke={isHighlighted('dcMotors') ? '#00B8D9' : '#263A50'}
                        strokeWidth={isHighlighted('dcMotors') ? '2.5' : '1.5'}
                      />
                      {robotMoved && simStep === 5 && (
                        <motion.line
                          x1={wheel.x + 8}
                          y1={wheel.y + 10}
                          x2={wheel.x + 36}
                          y2={wheel.y + 10}
                          stroke="#00B8D9"
                          strokeWidth="2"
                          strokeDasharray="5 5"
                          animate={{ strokeDashoffset: [10, 0] }}
                          transition={{ duration: 0.4, repeat: Infinity, ease: 'linear' }}
                        />
                      )}
                    </g>
                  ))}
                </g>

                {/* Main Chassis Body */}
                <rect
                  x="76"
                  y="86"
                  width="196"
                  height="138"
                  rx="16"
                  fill="#111E30"
                  stroke="#263A50"
                  strokeWidth="2.5"
                />
                <rect
                  x="84"
                  y="94"
                  width="180"
                  height="122"
                  rx="12"
                  fill="none"
                  stroke="#263A50"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />

                {/* Circuit Traces inside Chassis */}
                <g stroke="#263A50" strokeWidth="1.5" fill="none">
                  <path d="M242 155 H205" />
                  <path d="M148 155 H128" />
                  <path d="M176 122 V102" />
                  <path d="M176 188 V208" />
                </g>

                {/* Animated Signal Pulses (Step 3 & 4) */}
                {arduinoActive && (
                  <motion.path
                    d="M242 155 H128"
                    stroke="#00B8D9"
                    strokeWidth="2.5"
                    strokeDasharray="10 14"
                    fill="none"
                    animate={{ strokeDashoffset: [24, 0] }}
                    transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
                  />
                )}
                {driverActive && (
                  <motion.path
                    d="M112 126 V86 M112 184 V224"
                    stroke="#00B8D9"
                    strokeWidth="2.5"
                    strokeDasharray="8 10"
                    fill="none"
                    animate={{ strokeDashoffset: [18, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }}
                  />
                )}

                {/* Component 1: L298N Motor Driver */}
                <g
                  onClick={() => setSelectedComponentId('l298n')}
                  className="cursor-pointer"
                >
                  <rect
                    x="92"
                    y="124"
                    width="44"
                    height="62"
                    rx="7"
                    fill="#14243A"
                    stroke={isHighlighted('l298n') ? '#00B8D9' : '#263A50'}
                    strokeWidth={isHighlighted('l298n') ? '2.5' : '1.5'}
                  />
                  <text
                    x="114"
                    y="152"
                    textAnchor="middle"
                    fill="#EAF2F8"
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    L298N
                  </text>
                  <text
                    x="114"
                    y="165"
                    textAnchor="middle"
                    fill="#8BABC3"
                    fontSize="7.5"
                    fontFamily="monospace"
                  >
                    DRIVER
                  </text>
                </g>

                {/* Component 2: Arduino UNO */}
                <g
                  onClick={() => setSelectedComponentId('arduino')}
                  className="cursor-pointer"
                >
                  <rect
                    x="148"
                    y="118"
                    width="64"
                    height="74"
                    rx="8"
                    fill="#14243A"
                    stroke={isHighlighted('arduino') ? '#00B8D9' : '#263A50'}
                    strokeWidth={isHighlighted('arduino') ? '2.5' : '1.5'}
                  />
                  <rect x="164" y="138" width="32" height="22" rx="3" fill="#0B1220" stroke="#00B8D9" strokeOpacity="0.6" />
                  <text
                    x="180"
                    y="131"
                    textAnchor="middle"
                    fill="#00B8D9"
                    fontSize="8.5"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    ARDUINO
                  </text>
                  <text
                    x="180"
                    y="176"
                    textAnchor="middle"
                    fill="#EAF2F8"
                    fontSize="8.5"
                    fontFamily="monospace"
                  >
                    UNO
                  </text>
                </g>

                {/* Component 3: Water Pump + Nozzle */}
                <g
                  onClick={() => setSelectedComponentId('waterPump')}
                  className="cursor-pointer"
                >
                  <circle
                    cx="236"
                    cy="118"
                    r="19"
                    fill="#14243A"
                    stroke={isHighlighted('waterPump') ? '#00B8D9' : '#263A50'}
                    strokeWidth={isHighlighted('waterPump') ? '2.5' : '1.5'}
                  />
                  <text
                    x="236"
                    y="116"
                    textAnchor="middle"
                    fill="#EAF2F8"
                    fontSize="7.5"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    PUMP
                  </text>
                  <text
                    x="236"
                    y="126"
                    textAnchor="middle"
                    fill="#00B8D9"
                    fontSize="7"
                    fontFamily="monospace"
                  >
                    H2O
                  </text>
                  {/* Nozzle */}
                  <rect x="255" y="114" width="24" height="8" rx="2" fill="#00B8D9" fillOpacity="0.7" />
                </g>

                {/* Component 4: IR Flame Sensors (Front Array) */}
                <g
                  onClick={() => setSelectedComponentId('irSensor')}
                  className="cursor-pointer"
                >
                  <rect
                    x="264"
                    y="136"
                    width="18"
                    height="38"
                    rx="5"
                    fill="#14243A"
                    stroke={isHighlighted('irSensor') ? '#00B8D9' : '#263A50'}
                    strokeWidth={isHighlighted('irSensor') ? '2.5' : '1.5'}
                  />
                  <circle cx="273" cy="146" r="3" fill="#00B8D9" />
                  <circle cx="273" cy="155" r="3" fill="#00B8D9" />
                  <circle cx="273" cy="164" r="3" fill="#00B8D9" />
                </g>

                {/* IR Detection Arcs (Step 2+) */}
                {irDetecting && (
                  <g>
                    {[0, 1, 2].map((i) => (
                      <motion.path
                        key={i}
                        d={`M ${288 + i * 16} ${135 - i * 8} Q ${304 + i * 16} 155 ${288 + i * 16} ${175 + i * 8}`}
                        fill="none"
                        stroke="#00B8D9"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ opacity: 0.2 }}
                        animate={{ opacity: [0.2, 0.95, 0.2] }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </g>
                )}

                {/* Water Spray Jet (Step 6) */}
                {pumpSpraying && (
                  <g>
                    <motion.path
                      d="M279 118 Q335 118 380 155"
                      fill="none"
                      stroke="#00B8D9"
                      strokeWidth="4"
                      strokeDasharray="10 8"
                      strokeLinecap="round"
                      animate={{ strokeDashoffset: [36, 0] }}
                      transition={{ duration: 0.45, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.path
                      d="M279 118 Q330 132 375 162"
                      fill="none"
                      stroke="#EAF2F8"
                      strokeWidth="2"
                      strokeDasharray="6 10"
                      strokeLinecap="round"
                      animate={{ strokeDashoffset: [32, 0] }}
                      transition={{ duration: 0.4, repeat: Infinity, ease: 'linear' }}
                    />
                  </g>
                )}
              </motion.g>
            </svg>
          </div>

          {/* Quick Component Selector Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {Object.values(ROBOT_COMPONENTS).map((comp) => {
              const active = selectedComponentId === comp.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedComponentId(comp.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    active
                      ? 'bg-[#00B8D9]/20 border border-[#00B8D9] text-[#00B8D9]'
                      : 'bg-[#111E30] border border-[#263A50] text-[#8BABC3] hover:text-[#EAF2F8]'
                  }`}
                >
                  {comp.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Component Inspector + 7-Step Sequence Log */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-6 bg-[#111E30]/60">
          {/* Component Inspector */}
          <div className="rounded-2xl bg-[#0B1220]/90 border border-[#263A50] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#00B8D9]">
                <Info className="w-3.5 h-3.5" />
                Component Inspector
              </span>
              <span className="text-[11px] font-mono text-[#8BABC3]">
                {activeComponent.role}
              </span>
            </div>
            <h4 className="font-display font-semibold text-lg text-[#EAF2F8]">
              {activeComponent.name}
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-[#8BABC3] leading-relaxed">
              {activeComponent.summary}
            </p>
            <div className="mt-3 pt-3 border-t border-[#263A50] flex items-center gap-2 font-mono text-[11px] text-[#00B8D9]">
              <Cpu className="w-3.5 h-3.5 shrink-0" />
              <span>{activeComponent.signalFlow}</span>
            </div>
          </div>

          {/* 7-Step Simulation Sequence */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-[#8BABC3]">
              <span>EXECUTION_SEQUENCE</span>
              {extinguished && (
                <span className="inline-flex items-center gap-1 text-[#00B8D9] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Fire extinguished successfully!
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              {SIMULATION_STEPS.map((item) => {
                const isDone = simStep > item.step || extinguished;
                const isCurrent = simStep === item.step && !extinguished;

                return (
                  <div
                    key={item.step}
                    className={`flex items-center gap-3 px-3 py-2 rounded-xl border text-xs transition-all ${
                      isCurrent
                        ? 'bg-[#00B8D9]/15 border-[#00B8D9] text-[#EAF2F8]'
                        : isDone
                          ? 'bg-[#14243A]/70 border-[#00B8D9]/40 text-[#EAF2F8]'
                          : 'bg-[#0B1220]/50 border-[#263A50]/60 text-[#8BABC3]'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] font-bold shrink-0 ${
                        isCurrent || isDone
                          ? 'bg-[#00B8D9] text-[#0B1220]'
                          : 'bg-[#14243A] text-[#8BABC3]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <span className="font-medium block truncate">
                        {item.detail}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {extinguished && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 p-3.5 rounded-xl bg-[#00B8D9]/15 border border-[#00B8D9] flex items-center gap-2.5 text-sm font-semibold text-[#EAF2F8]"
              >
                <Flame className="w-4 h-4 text-[#00B8D9] shrink-0" />
                <span>Fire extinguished successfully!</span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
