export const GROUPS = {
  Languages: ['C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  Frontend: ['React', 'React Native', 'HTML', 'CSS', 'Tailwind', 'Framer Motion'],
  Backend: ['Node.js', 'Express', 'FastAPI', 'Go', 'REST APIs'],
  Data: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
  Tools: ['Docker', 'Git', 'JWT', 'Postman', 'Electron'],
  Core: ['DSA', 'OOP', 'System Design', 'API Design', 'Machine Learning', 'NLP', 'Data Science'],
};
export const SKILLS = Object.entries(GROUPS).flatMap(([g, ws]) => ws.map((w) => ({ w, g })));

export const PROJECTS = [
  {
    tag: 'EdTech · Alumni Network',
    title: 'SETU',
    em: 'S',
    desc: 'Connects students, alumni and institutions through an intelligent engagement platform — featuring mentor recommendations, alumni verification, career networking and personalized opportunities.',
    stack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Python',
      'Flask',
      'AI/ML',
      'Tesseract OCR',
      'Cloudinary',
    ],
  },
  {
    tag: 'CivicTech · Navigation',
    title: 'DishaSetu',
    em: 'Map',
    desc: 'A smart civic assistance platform that connects citizens with location-aware public services — featuring geofencing, emergency notifications, indoor navigation using A* and BFS algorithms, and real-time news alerts.',
    stack: [
      'JavaScript',
      'PostgreSQL',
      'Geofencing',
      'A* Algorithm',
      'BFS',
      'Google News API',
    ],
  },
  {
    tag: 'Healthcare · AI/ML',
    title: 'OptiCare AI',
    em: 'OCT',
    desc: 'An AI-powered retinal screening platform that analyzes OCT medical images to identify retinal conditions — featuring MobileNetV3-based classification, automated screening workflows and patient management.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'PyTorch',
      'MobileNetV3',
      'MongoDB',
      'Mongoose',
    ],
  },
  {
    tag: 'FinTech · Credit Intelligence',
    title: 'CreditForge',
    em: '₹',
    desc: 'A fintech solution designed to simplify credit assessment and financial decision-making — bringing data-driven insights into credit evaluation through an intuitive digital platform.',
    stack: [
      'JavaScript',
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
  },
];

export const STATS = [
  { label: 'LeetCode', value: 250, suffix: '+', h: 4.5 },
 
];

export const JOURNEY = [
  { year: '2021', role: 'Secondary Education', place: 'North Point High School' },
{ year: '2023', role: 'Higher Secondary Education', place: 'Salkia Vikram Vidyalaya' },
  { year: '2027', role: 'B.Tech, Computer Science and Engineering', place: 'Academy of Technology', note: '2023-2027' },
];

export const CERTS = [
  ['Analyx Academy', 'AI Integrated Data Analytics'],
  ['Wipro', 'Data Science with Python'],
  ['Ramkrishna mission,Belur Math', 'Computer Applications and Programming'],
  ['Tata iQ (Forage)', 'GenAI Powered Data Analytics Job Simulation'],
['Tata (Forage)', 'Data Visualisation: Empowering Business with Effective Insights'],
['Deloitte Australia (Forage)', 'Data Analytics Job Simulation'],
  
];
