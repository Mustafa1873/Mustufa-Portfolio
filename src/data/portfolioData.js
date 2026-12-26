export const PROFILE = {
  initials: 'GM',
  name: 'Jariwala Gulam Mustafa',
  location: 'Surat, Gujarat, India',
  shortLocation: 'Surat, India',
  email: 'mustufajariwala18@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jariwala-gulam-mustufa-ar-ssgp-dte',
  github: 'https://github.com/Mustafa1873',
  languages: ['English', 'Hindi', 'Gujarati'],
  headline: 'Engineering Intelligent Systems. Building the Future.',
  roles: [
    'Automation & Robotics Engineer',
    'Robotics Enthusiast',
    'AI in Automation Learner',
    'Future Automation Engineer',
  ],
  intro:
    'I am an Automation & Robotics Engineering diploma student from Surat, India. I am passionate about robotics, industrial automation and exploring how artificial intelligence can improve modern engineering systems.',
  summary:
    'Automation & Robotics Engineering diploma student with a strong interest in Automation & Robotics, specializing in automation fundamentals and threat analysis. Experienced in developing individual and team-based projects, including a Fire Fighting Robot.',
  aboutParagraphs: [
    'I am an Automation & Robotics Engineering diploma student with a strong interest in robotics, automation systems and emerging technologies. I enjoy exploring how intelligent systems can solve real-world problems through engineering and innovation.',
    'I have worked on individual and team-based projects and continuously develop my technical knowledge through practical learning.',
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ACHIEVEMENTS = [
  {
    value: '9.08',
    label: 'CGPA',
    sublabel: 'Academic Excellence',
  },
  {
    value: '1',
    label: 'Fire Fighting Robot Project',
    sublabel: 'Automated Hardware System',
  },
  {
    value: 'IBM',
    label: 'SkillsBuild Certified',
    sublabel: 'AI Data Science & Agentic System',
  },
];

export const SKILL_CATEGORIES = [
  'All',
  'Automation',
  'AI & Data',
  'Electronics',
  'Tools',
];

export const SKILLS = [
  // Automation
  {
    name: 'CNC Machine',
    category: 'Automation',
    description: 'Computer numerical control machining fundamentals and automated manufacturing workflows.',
  },
  {
    name: 'CAD & CAM',
    category: 'Automation',
    description: 'Computer-aided design and manufacturing concepts for mechanical and robotic assemblies.',
  },
  {
    name: 'Industrial Automation',
    category: 'Automation',
    description: 'Core industrial control architectures, automated processes, and system integration.',
  },
  {
    name: 'Control Components',
    category: 'Automation',
    description: 'Relays, sensors, actuators, and switching elements used in automated control loops.',
  },
  {
    name: 'Robotics Simulator',
    category: 'Automation',
    description: 'Virtual modeling and motion testing of robotic mechanisms before physical deployment.',
  },
  // AI & Data
  {
    name: 'AI in Automation',
    category: 'AI & Data',
    description: 'Applying artificial intelligence concepts to enhance automated engineering systems.',
  },
  {
    name: 'Machine Learning Fundamentals',
    category: 'AI & Data',
    description: 'Foundational supervised and pattern-recognition concepts for intelligent systems.',
  },
  {
    name: 'AI Data Science & Agentic Systems',
    category: 'AI & Data',
    description: 'Data science workflows and agentic AI concepts explored through IBM SkillsBuild.',
  },
  // Electronics
  {
    name: 'Power Electronics',
    category: 'Electronics',
    description: 'Power conversion, motor drive stages, and electronic power control fundamentals.',
  },
  {
    name: 'Electrical Machines',
    category: 'Electronics',
    description: 'Operating principles of DC motors and electromechanical drive systems.',
  },
  {
    name: 'Digital Techniques',
    category: 'Electronics',
    description: 'Digital logic, microcontroller interfacing, and signal-level control concepts.',
  },
  {
    name: 'Network Systems & Communication',
    category: 'Electronics',
    description: 'Foundational communication protocols and networked system architectures.',
  },
  {
    name: 'Arduino UNO',
    category: 'Electronics',
    description: 'Microcontroller programming and sensor-actuator control for embedded robotics.',
  },
  // Tools
  {
    name: 'Visual Studio Code',
    category: 'Tools',
    description: 'Primary code editor for embedded development, scripting, and web engineering.',
  },
  {
    name: 'Git',
    category: 'Tools',
    description: 'Distributed version control for tracking code changes and collaborative workflows.',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    description: 'Repository hosting and project collaboration platform.',
  },
];

export const FEATURED_PROJECT = {
  title: 'Fire Fighting Robot',
  tag: 'Featured Hardware & Embedded Project',
  description:
    'An automated firefighting robot designed to detect and extinguish fire in potentially dangerous areas. The robot uses IR flame sensors to detect fire, while Arduino UNO processes sensor inputs and controls its movement. DC motors and an L298N motor driver manage movement, and a water pump sprays water to extinguish the fire automatically.',
  technologies: [
    'Arduino UNO',
    'IR Flame Sensors',
    'DC Motors',
    'L298N Motor Driver',
    'Water Pump',
  ],
  features: [
    'Automatic flame detection.',
    'Arduino-based control.',
    'Automated movement.',
    'Water-based fire extinguishing.',
    'Reduced human exposure to dangerous fire environments.',
  ],
  applications: [
    'Factories and industries',
    'Buildings and warehouses during fire emergencies',
    'High-temperature areas to reduce human risk and improve fire safety',
  ],
};

export const ROBOT_COMPONENTS = {
  irSensor: {
    id: 'irSensor',
    name: 'IR Flame Sensors',
    role: 'Detection Subsystem',
    summary:
      'Detects infrared radiation emitted by open flames in the surrounding environment and sends a detection signal to the Arduino UNO.',
    signalFlow: 'Environment -> IR Flame Sensors -> Arduino UNO',
  },
  arduino: {
    id: 'arduino',
    name: 'Arduino UNO',
    role: 'Central Microcontroller',
    summary:
      'Reads incoming signals from the IR flame sensors, determines fire direction and proximity, and issues coordinated control commands to the motor driver and water pump.',
    signalFlow: 'IR Sensors -> Arduino UNO -> L298N & Water Pump',
  },
  l298n: {
    id: 'l298n',
    name: 'L298N Motor Driver',
    role: 'Dual H-Bridge Power Stage',
    summary:
      'Receives low-current logic signals from the Arduino UNO and supplies controlled higher-current drive power to steer and propel the DC motors.',
    signalFlow: 'Arduino UNO -> L298N Driver -> DC Motors',
  },
  dcMotors: {
    id: 'dcMotors',
    name: 'DC Motors',
    role: 'Locomotion Actuators',
    summary:
      'Drive the chassis wheels forward, backward, or in turns under L298N control so the robot navigates toward the detected fire source.',
    signalFlow: 'L298N Driver -> Left & Right DC Motors',
  },
  waterPump: {
    id: 'waterPump',
    name: 'Water Pump',
    role: 'Extinguishing Actuator',
    summary:
      'Activated by the Arduino UNO once the robot reaches extinguishing range, spraying water onto the flame until the fire is put out.',
    signalFlow: 'Arduino UNO -> Pump Relay/Driver -> Water Nozzle',
  },
};

export const SIMULATION_STEPS = [
  {
    step: 1,
    title: 'Thermal Hazard Appears',
    detail: 'Fire appears in the simulated environment.',
    activeComponent: null,
  },
  {
    step: 2,
    title: 'Flame Detection',
    detail: 'IR sensors detect the fire.',
    activeComponent: 'irSensor',
  },
  {
    step: 3,
    title: 'Microcontroller Processing',
    detail: 'Arduino UNO processes the sensor information.',
    activeComponent: 'arduino',
  },
  {
    step: 4,
    title: 'Motor Drive Control',
    detail: 'The L298N driver controls the motors.',
    activeComponent: 'l298n',
  },
  {
    step: 5,
    title: 'Autonomous Navigation',
    detail: 'The robot moves towards the fire.',
    activeComponent: 'dcMotors',
  },
  {
    step: 6,
    title: 'Suppression Active',
    detail: 'The water pump starts spraying.',
    activeComponent: 'waterPump',
  },
  {
    step: 7,
    title: 'Hazard Neutralized',
    detail: 'Fire extinguished successfully!',
    activeComponent: 'waterPump',
  },
];

export const EXPERIENCE = [
  {
    organization: 'BharatCares',
    position: 'Automation & Robotics Intern (Remote)',
    duration: 'June 2026',
    subtitle: '15-Day Internship Training as part of Diploma Curriculum',
    points: [
      'Completed a 15-day remote AI Data Science & Agentic System internship training program as part of the diploma curriculum.',
      'Explored fundamental concepts of Automation & Robotics.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'IBM SkillsBuild – AI Data Science & Agentic System',
    issuer: 'IBM & BharatCares / CSRBOX Initiative',
    details: [
      'Completed IBM SkillsBuild AI Data Science & Agentic System training under the IBM and BharatCares / CSRBOX initiative.',
      'Gained foundational knowledge of AI and data science concepts.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Diploma in Automation & Robotics Engineering',
    institution: 'Dr. S & S.S. Gandhy College of Engineering, Surat',
    period: 'Expected Graduation: 2027',
    scoreLabel: 'CGPA',
    scoreValue: '9.08',
    current: true,
  },
  {
    degree: 'Secondary School Certificate (Class 10)',
    institution: 'SYMGA English High School, Surat',
    period: 'Completed',
    scoreLabel: 'Percentage',
    scoreValue: '86.23%',
    current: false,
  },
];
