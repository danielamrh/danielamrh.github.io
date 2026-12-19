// Only put things here you are fine with being public (no phone number or street address).
export const profile = {
  name: 'Daniel Amrhein',
  role: 'Robotics & Machine Learning Engineer',
  location: 'Germany · open to Switzerland', // TODO: check wording
  tagline:
    'M.Sc. Mechatronics & Robotics (TUM). I build robot learning systems end to end: sensors and hardware, simulation, learned policies, and careful evaluation of what actually works.',
  github: 'https://github.com/danielamrh',
  linkedin: 'https://www.linkedin.com/in/daniel-amrhein/', 
  email: '', // deliberately empty: contact only via LinkedIn and GitHub
  cvPdf: '/cv.pdf', // put a web version of the CV at public/cv.pdf
};

export type CvEntry = {
  period: string;
  title: string;
  place: string;
  points?: string[];
};

export const experience: CvEntry[] = [
  {
    period: 'Mar 2025 – Jul 2025',
    title: 'Student Research Assistant, Neuro-Hardware',
    place: 'Dept. of Civil & Mechanical Engineering, DTU · Lyngby, Denmark',
    points: [
      'Designed and tested signal amplifier circuits for micro-coil stimulation in neuro-hardware experiments.',
      'Ran 5 lab sessions with a brain-computer interface prototype; verified reproducible circuit behaviour with oscilloscope measurements.',
    ],
  },
  {
    period: 'Nov 2024 – Feb 2025',
    title: 'Student Research Assistant, Wearable Soft Robotics',
    place: 'Institute for Cognitive Systems (ICS), TUM · Munich, Germany',
    points: [
      'Designed wearable soft-robotic “Smart Sock” devices in SolidWorks for lower-limb rehabilitation.',
      'Fabricated a functional prototype that serves as the basis for upcoming user tests.',
    ],
  },
  {
    period: 'Apr 2024 – Sep 2024',
    title: 'Working Student, Robotics Learning',
    place: 'Franka Robotics · Munich, Germany',
    points: [
      'User example for the AI Companion edge device: communication test with a Franka robot and data storage in MongoDB (Docker, ROS).',
      'Improved and extended the AI Companion web UI in JavaScript.',
      'Pick-and-place with reinforcement learning in simulation (Isaac Lab, Python), incl. literature review.',
    ],
  },
  {
    period: 'Apr 2023 – Mar 2024',
    title: 'Working Student, Connected Vehicle',
    place: 'MHP – A Porsche Company · Munich, Germany',
    points: [
      'Researched RL/ML approaches for route optimisation and built route-optimisation algorithms (Google APIs) for a route-planning tool used in driver-assistance validation.',
      'Market analyses for autonomous racing; user stories for Adaptive Cruise Assist.',
    ],
  },
  {
    period: 'May 2022 – Mar 2023',
    title: 'Intern & Working Student, R&D',
    place: 'Nimmsta GmbH · Munich, Germany',
    points: [
      'C firmware for an STM32 microcontroller capturing IMU data (UART, SPI), plus a Python host app to receive, visualise and analyse it.',
      'Designed and refined a real-time gyroscope gesture-recognition algorithm, incl. hardware modification and a wearable test setup.',
    ],
  },
  {
    period: 'Nov 2021 – Apr 2022',
    title: 'Student Research Assistant',
    place: 'Institute for Material Handling and Logistics (IFL), KIT · Karlsruhe, Germany',
    points: [
      'Developed and tuned a ROS navigation stack in Python for a TurtleBot fleet, validated in Gazebo and on real robots with LiDAR.',
    ],
  },
];

export const education: CvEntry[] = [
  {
    period: 'Apr 2023 – Mar 2026',
    title: 'M.Sc. Mechatronics and Robotics',
    place: 'Technical University of Munich (TUM) · Munich, Germany',
    points: [
      'Master’s thesis at ETH Zurich (see below), grade 1.0.',
      'Semester thesis (ICS): “EEG-based Detection of Embodiment in Wearable Soft-Hand Exoskeletons” — EMG for grasp intention, EEG for embodiment.',
      'Key courses: Human-Robot Interaction, Brain-Computer Interfaces, Adaptive Control.',
    ],
  },
  {
    period: 'Sep 2025 – Mar 2026',
    title: 'Visiting Student, Rehabilitation Engineering Lab (RELab)',
    place: 'ETH Zurich · Zurich, Switzerland',
    points: [
      'Master’s thesis: “Sparse Sensor IMU/UWB Fusion for Precise Upper Limb Motion Tracking” — real-time trajectory estimation comparing an Extended Kalman Filter with LSTM and Transformer models (PyTorch). Grade 1.0.',
    ],
  },
  {
    period: 'Feb 2025 – Jun 2025',
    title: 'Exchange Semester, Master of Mechatronics',
    place: 'Technical University of Denmark (DTU) · Lyngby, Denmark',
    points: ['Focus on robotic autonomy and biomedical prototyping.'],
  },
  {
    period: '2018 – 2023',
    title: 'B.Sc. Mechatronics and Information Technology',
    place: 'Karlsruhe Institute of Technology (KIT) · Karlsruhe, Germany',
    points: [
      'Bachelor’s thesis: “Communication architectures between AGVs and peripherals in industrial logistics”. Grade 1.3.',
      'Key courses: Robotics, Mechatronic Systems and Products.',
    ],
  },
];

export const extracurricular: CvEntry[] = [
  {
    period: 'Dec 2026',
    title: 'Forgis × NVIDIA Physical AI Hackathon',
    place: 'Zurich, Switzerland · team of five',
    points: ['Real-robot cable insertion on a UFactory 850 cell.'],
  },
  {
    period: '2016 – 2024',
    title: 'Semi-pro basketball player',
    place: 'Regionalliga',
    points: ['Discipline and quick decision-making under pressure.'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Programming', items: ['Python', 'C++20', 'C (embedded)', 'JavaScript', 'MATLAB/Simulink'] },
  { group: 'Robotics & simulation', items: ['ROS / ROS 2', 'Gazebo', 'SLAM', 'Isaac Lab', 'MuJoCo', 'CoppeliaSim'] },
  {
    group: 'Machine learning',
    items: ['PyTorch', 'Computer vision / OpenCV', 'Imitation learning (ACT, LeRobot)', 'ResNet, DINOv2', 'LSTMs, Transformers', 'Reinforcement learning'],
  },
  {
    group: 'Sensing & control',
    items: ['IMU/UWB sensor fusion', 'Extended Kalman Filter', 'LiDAR', 'Control systems', 'Data-driven control', 'EMG/EEG acquisition'],
  },
  {
    group: 'Embedded & hardware',
    items: ['STM32, ESP32-S3, Arduino', 'UART, SPI', 'PCB design (KiCad)', 'LTspice', 'SolidWorks', '3D printing'],
  },
  { group: 'Tools', items: ['Git', 'Docker', 'Linux', 'CMake, GoogleTest', 'MongoDB', 'Jira, SysML'] },
  { group: 'Languages', items: ['German (native)', 'English (fluent)'] },
];
