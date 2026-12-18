export const person = {
  name: 'Epparla Hruthik',
  role: 'AI/ML Engineer',
  company: 'Codeon Technologies Private Limited',
  location: 'Tirupati, Andhra Pradesh, India',
  phone: '+91 7981382717',
  email: 'ehruthik1004@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hruthik-e-40b910320/',
  github: 'https://github.com/Hruthik2004',
  site: 'https://epparla-hruthik-portfolio.vercel.app',
  tel: 'tel:+917981382717',
  mailto: 'mailto:ehruthik1004@gmail.com',
  whatsapp: 'https://wa.me/917981382717',
  resume: '/Epparla_Hruthik_AI_ML_Engineer_Resume.pdf',
};

export const nav = ['About', 'Experience', 'Skills', 'Projects', 'Achievements', 'Contact'];

export const metrics = [
  { value: 2, suffix: '+', label: 'Years of engineering experience, including internship' },
  { value: 10000, suffix: '+', label: 'Users on the platforms I build for' },
  { value: 35, suffix: '%', label: 'Faster data processing from optimized ETL pipelines' },
  { value: 30, suffix: '%', label: 'Shorter deployment cycles through CI/CD automation' },
  { value: 25, suffix: '%', label: 'Less system downtime' },
  { text: '4th', label: 'Place, Flipkart Grid 6.0 national competition' },
];

export const about = [
  'I am an AI/ML Engineer at Codeon Technologies Private Limited, where I build the data and AI layer of Qubyt, a fintech platform serving 10,000+ users.',
  'My work spans Python and PySpark pipelines, real-time anomaly detection, REST APIs, Next.js interfaces and AWS services. I own features from first design to production, working with product and QA teams.',
  'I hold an AI & Machine Learning certification from IIT Patna & Masai School and a B.Tech in Computer Science with a CGPA of 8.9/10.',
];
export const focus = ['Production applications', 'Machine Learning', 'Generative AI', 'Retrieval-Augmented Generation', 'Data engineering', 'Cloud deployment', 'Fintech', 'End-to-end ownership'];

export const experience = [
  {
    title: 'AI/ML Engineer',
    period: 'August 2025 – Present',
    current: true,
    points: [
      'Design and optimize Python and PySpark data pipelines for the Qubyt fintech platform.',
      'Engineer real-time streaming pipelines for transaction monitoring and statistical anomaly detection using Z-score and IQR.',
      'Develop REST APIs and Next.js/TypeScript interfaces that deliver AI-powered insights.',
      'Build AWS services with S3, Lambda and DynamoDB, supporting platforms that serve 10,000+ users.',
      'Automate CI/CD workflows, reducing deployment cycles by 30% and downtime by 25%.',
      'Own features end to end, collaborating with product and QA teams.',
    ],
  },
  {
    title: 'Software Engineer Intern',
    period: 'November 2024 – July 2025',
    points: [
      'Developed and optimized Python/PySpark ETL pipelines, improving processing efficiency by 35%.',
      'Contributed to Qubyt APIs, UI components, debugging, Git workflows, code reviews and testing.',
    ],
  },
];

export const skills = {
  'Generative AI & NLP': ['GPT-4o', 'RAG', 'LLM-based data enrichment', 'Prompt engineering'],
  'Machine Learning': ['Supervised learning', 'Logistic Regression', 'Credit risk prediction', 'Statistical anomaly detection', 'Model evaluation', 'Accuracy, precision, recall, F1-score', 'Data preprocessing'],
  'Data Engineering': ['Python', 'Pandas', 'PySpark', 'ETL pipelines', 'SQL', 'Power BI', 'Data validation'],
  'MLOps & Cloud': ['FastAPI', 'Docker', 'Kubernetes', 'AWS', 'Amazon S3', 'AWS Lambda', 'AWS Amplify', 'CI/CD', 'Git and GitHub', 'Linux and Bash'],
  'Software Engineering': ['React.js', 'Next.js', 'Node.js', 'Express.js', 'TypeScript', 'REST APIs'],
  Databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB'],
};

export const projects = [
  {
    title: 'Funeral Intelligence Platform',
    summary: 'A market-intelligence platform that collects, validates and enriches business data with GPT-4o, then serves it through dashboards and a conversational assistant.',
    stack: ['React', 'Vite', 'FastAPI', 'PostgreSQL', 'GPT-4o'],
    features: [
      'AI-powered market intelligence',
      'Asynchronous web scraping',
      'GPT-4o-powered data enrichment',
      'RAG-style conversational assistant',
      'Bulk CSV/XLSX/JSON ingestion',
      'Pandas-based data validation',
      'Real-time KPI dashboards',
      'PostgreSQL architecture spanning 14 tables',
      'JWT authentication and Google OAuth',
    ],
    flow: [
      ['Ingestion', 'Async web scraping, CSV/XLSX/JSON uploads'],
      ['Processing', 'Pandas validation and cleaning'],
      ['AI enrichment', 'GPT-4o data enrichment'],
      ['Storage', 'PostgreSQL, 14 tables'],
      ['Experience', 'KPI dashboards and RAG-style assistant'],
    ],
    github: 'https://github.com/Hruthik2004',
  },
  {
    title: 'AI-Powered Credit Risk Management System',
    summary: 'A machine-learning system that analyses applicant data, predicts credit risk and credit score, and presents results to administrators through dashboards.',
    stack: ['Python', 'React', 'Node.js', 'MongoDB', 'AWS', 'Docker'],
    features: [
      'Machine Learning-based credit risk prediction',
      'Logistic Regression classifier',
      'Applicant risk analysis',
      'Credit score prediction',
      'Accuracy, precision, recall and F1-score evaluation',
      'REST API integration',
      'Admin dashboards',
      'Cloud deployment and monitoring',
    ],
    flow: [
      ['Applicant data', 'Submitted through the React interface'],
      ['Node.js API', 'REST endpoints, MongoDB storage'],
      ['ML model', 'Logistic Regression risk classifier (Python)'],
      ['Results', 'Risk class and credit score'],
      ['Admin dashboard', 'Applicant risk analysis, deployed on AWS with Docker'],
    ],
    github: 'https://github.com/Hruthik2004',
  },
];

export const education = {
  degree: 'B.Tech in Computer Science',
  school: 'Sree Vidyanikethan Engineering College',
  years: '2021–2025',
  score: 'CGPA 8.9 / 10',
};
export const certs = [
  ['AI & Machine Learning', 'IIT Patna & Masai School'],
  ['IBM Full-Stack JS Developer', 'IBM'],
  ['IBM Back-End JS Developer', 'IBM'],
  ['Java', 'NPTEL'],
];
export const awards = [
  { big: '4th', title: 'Flipkart Grid 6.0', note: 'National competition' },
  { big: '2nd', title: 'JAGSoM Next Gen Minds', note: 'Finalist, second place' },
  { big: '8.9', title: 'B.Tech Computer Science', note: 'CGPA out of 10' },
];
export const bring = [
  ['AI-powered applications', 'From GPT-4o enrichment to RAG-style assistants, shipped inside real products.'],
  ['Machine learning solutions', 'Supervised models evaluated with accuracy, precision, recall and F1-score.'],
  ['Scalable backend systems', 'REST APIs, FastAPI and Node.js services behind platforms with 10,000+ users.'],
  ['Faster data pipelines', 'PySpark and Python ETL work that improved processing efficiency by 35%.'],
  ['Cloud deployment', 'AWS S3, Lambda and DynamoDB, with CI/CD that cut deployment cycles by 30%.'],
  ['Ownership to production', 'Feature work from design through release, alongside product and QA.'],
];
