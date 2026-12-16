// Project links are optional. Only public destinations appear as actions.
// The first image in each set is the card cover. Each pair is [asset, caption].
export const projects = [
  {
    title: 'AdaptLearn', type: 'Adaptive learning', filters: ['Web', 'AI-ML'],
    tech: ['React', 'Tailwind CSS', 'Recharts', 'Vite'],
    summary: 'Turns a skills check into a personal learning path.',
    problem: 'A fixed course sequence gives everyone the same starting point, even when they know different parts of the material.',
    solution: 'AdaptLearn pairs a diagnostic quiz with gamified courses. Learners can track progress and revisit concepts in a spaced revision queue.',
    features: ['Pre-course assessment', 'Learning streaks and progress charts', 'Spaced revision and interview practice'],
    role: 'Front-end contributor on the adaptive learning platform.',
    repo: 'https://github.com/Sarang-28/Adaptlearn', live: 'https://adaptlearn-sigma.vercel.app/',
    shots: [['learn','Learning dashboard with streaks and course progress'], ['courses','Course catalog and subject filters']]
  },
  {
    title: 'Dayflow', type: 'Hackathon · HRMS', filters: ['Web','Hackathon'],
    tech: ['React','TypeScript','Node.js','Prisma','SQLite'],
    summary: 'Gives employees and HR one place to manage the workday.',
    problem: 'When leave, attendance and payroll sit in different tools, employees have to ask HR for even simple updates.',
    solution: 'Dayflow brings onboarding, attendance, leave requests and payroll visibility into one employee workspace.',
    features: ['Separate HR and employee dashboards', 'Attendance and leave approvals', 'Payroll summaries and printable payslips'],
    role: 'Full-stack contributor on a hackathon team building an HR management system.',
    repo: 'https://github.com/Shyam-P-1977/dayflow-workspace',
    shots: [['work','Dayflow homepage'],['dayflow','Attendance and analytics illustration']]
  },
  {
    title: 'Vehicle Service Center Management System', short: 'Vehicle Service Center', type: 'Workshop service · College', filters: ['Web','College'],
    tech: ['React','Flask','SQLite'],
    summary: 'Connects workshop bookings, estimates and repair updates.',
    problem: 'Drivers need a way to compare service costs and follow repairs without calling the workshop at each step.',
    solution: 'Drivers can find a service center, choose repairs, see a running estimate and follow the status of a booking.',
    features: ['Workshop search by city and area', 'Itemized estimates', 'Repair progress and digital receipts'],
    role: 'I worked in a four-person team to design and document the system using Agile and Scrum for our software engineering lab.',
    repo: 'https://github.com/Shyam-P-1977/VSMC', live: 'https://vscms-workshops.vercel.app/',
    shots: [['garage','VSCMS service catalog and estimate builder'],['service','Workshop service illustration']]
  },
  {
    title: 'PTDR-C', type: 'College · Mini-project', filters: ['AI-ML','College'],
    tech: ['Deep learning','Risk prediction'],
    summary: 'Explores depression-risk prediction with deep learning.',
    problem: 'How can a deep learning model approach the task of estimating depression risk?',
    solution: 'PTDR-C is an academic exploration of that prediction task. The diagrams show the project concept. They contain no patient data or clinical results.',
    features: ['Deep learning approach', 'Depression-risk prediction as a research task'],
    role: 'Student researcher on an IT mini-project.',
    shots: [['ptdr','PTDR-C concept study · illustrative model diagram'],['ml','Neural network illustration']]
  },
  {
    title: 'VoltRoute', type: 'Algorithms · College', filters: ['Web','College'],
    tech: ['Python','Flask','JavaScript','Three.js'],
    summary: 'Plans delivery stops around an electric van’s battery range.',
    problem: 'An electric delivery van has to visit every customer before reaching the hub. Its battery may run out along the way.',
    solution: 'VoltRoute plans its delivery order and charging stops together. It animates the resulting trip on a city map.',
    features: ['Shortest paths with Dijkstra’s algorithm', 'Branch and bound route search', 'Battery and route comparisons'],
    role: 'Student developer for a Design and Analysis of Algorithms project.',
    repo: 'https://github.com/Shyam-P-1977/DAA_FA_2',
    shots: [['ev','VoltRoute city simulation and charging stops'],['route','Electric delivery route illustration']]
  },
  {
    title: 'FlowFund', type: 'DBMS · Reimbursements', filters: ['Web','Hackathon','College'],
    tech: ['MySQL','OCR','JavaScript'],
    summary: 'Takes an expense from a scanned receipt to final approval.',
    problem: 'Entering receipts, converting currencies and finding the right approver all slow down reimbursements.',
    solution: 'A full-stack reimbursement system built around MySQL. It scans receipts with OCR, converts currencies and routes expenses through multiple levels of approval.',
    features: ['Receipt scanning', 'Currency conversion', 'Multi-level review'],
    role: 'Developer on a full-stack database management project.',
    repo: 'https://github.com/Shyam-P-1977/FlowFund', live: 'https://flow-fund-omega.vercel.app/',
    shots: [['expenses','FlowFund expense claims homepage'],['receipt','Receipt scanning illustration']]
  },
  {
    title: 'Hospital appointments', type: 'Appointment management', filters: ['Web','College'],
    tech: ['Python','MySQL','HTML','CSS','JavaScript'],
    summary: 'Brings patients and doctors into one booking system.',
    problem: 'Patients need to request appointments while hospital staff manage access for doctors.',
    solution: 'A hospital appointment system connects a browser interface to a Python backend and a MySQL database.',
    features: ['Patient and doctor registration', 'Doctor verification', 'Appointment management'],
    role: 'Developer on a database-backed web application.',
    repo: 'https://github.com/Shyam-P-1977/hospital-ams', live: 'https://hospital-ams-eight.vercel.app/',
    shots: [['clinic','MyClinic appointment management homepage'],['hospital','Hospital calendar illustration']]
  },
  {
    title: 'Snake', type: 'Desktop · Java Swing', filters: ['College'],
    tech: ['Java','Swing','OOP'],
    summary: 'Adds timed apples and rising difficulty to classic Snake.',
    problem: 'How can a desktop game get harder as you play and still remember your best run next time?',
    solution: 'A desktop version of Snake adds timed apples and increasing difficulty as the game progresses. Scores are saved to a file for each player.',
    features: ['Dynamic screen size', 'Timed apples and increasing difficulty', 'Persistent high scores'],
    role: 'Java developer applying object-oriented programming to a desktop game.',
    repo: 'https://github.com/Shyam-P-1977/snake-game-java',
    shots: [['arcade','Snake · gameplay mockup'],['snake','Snake game illustration']]
  }
];

export const milestones = [
  {title:'Java certification', label:'GeeksforGeeks', icon:'award', documentMonth:'2025-12',
    text:'I completed the GeeksforGeeks Java course covering core and advanced programming concepts. My Snake game puts those object-oriented ideas into practice.',
    photo:['certificate','Java Programming course completion certificate'], art:['java','Java programming illustration']},
  {title:'Odoo hackathon', label:'Team participation', icon:'code',
    text:'At the Odoo hackathon, I worked with a team to break down a problem and develop a solution within the event’s time limit.',
    photo:['odoo','Odoo hackathon · prototyping illustration']},
  {title:'Smart India Hackathon', label:'Team participation', icon:'spark',
    text:'At Smart India Hackathon, I explored large-scale problem statements and worked with others to shape a technical solution.',
    photo:['sih','Smart India Hackathon · teamwork illustration']}
];

export const skills = [
  ['code','Languages',['Java','Python (basic)']],
  ['globe','Web',['HTML5','CSS3','JavaScript','React']],
  ['database','Databases',['DBMS','MySQL','MongoDB (basic)']],
  ['layers','Concepts',['OOP','DSA','Computer networks (basic)']],
  ['spark','Currently exploring',['AI / ML']]
];

export const profile = [
  ['portrait-0','About Shyam · IT Engineering at PCCOE, Pune'],
  ['portrait-1','Engineering at PCCOE · B.Tech in Information Technology']
];
export const toolkit = [['code','Programming toolkit · Java, OOP, DSA and DBMS'],['ml','Learning AI and ML · certification in progress']];
