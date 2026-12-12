// EDIT ME: all values below are placeholders.

export const portfolio = {
  name: 'Ananya Saraf',
  title: 'Associate Software Engineer',

  intro:
    'Software Engineer passionate about building impactful applications, solving real-world problems, and exploring innovative technologies.',

  about:
    'I am Ananya Saraf, a Computer Science Engineering graduate with a strong interest in software development, problem-solving, and building practical applications. I enjoy turning ideas into functional products using technologies like Java, Python, React, Node.js, and SQL. From developing full-stack web applications to exploring machine learning and deep learning, I love learning new technologies and challenging myself through projects. My goal is to become a skilled software engineer who builds scalable, efficient, and meaningful software.',

  interests: [
    'Full-Stack Development',
    'Software Engineering',
    'AI & Machine Learning',
    'Problem Solving',
    'System Design',
    'Exploring New Technologies',
    'Reading',
  ],

  goals:
    'My goal is to become an exceptional software engineer, build scalable real-world products, master software architecture and system design, and eventually create technology-driven products that solve meaningful problems and deliver lasting impact.',

  github: 'https://github.com/ananyasaraf',
  linkedin: 'https://www.linkedin.com/in/ananya-saraf-0b7467226/',
  email: 'ananyasaraf0302@gmail.com',
  resume:
    (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/Resume_Ananya.pdf',

  skills: {
    Frontend: [
      'React',
      'Next.js',
      'JavaScript',
      'TypeScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
    ],

    Backend: [
      'Node.js',
      'Express.js',
      'Java',
      'Spring Boot',
      'Django',
      'JDBC',
      'REST APIs',
    ],

    Languages: [
      'Java',
      'Python',
      'C',
      'C++',
      'JavaScript',
      'TypeScript',
    ],

    Databases: [
      'MySQL',
      'PostgreSQL',
    ],

    'AI & Machine Learning': [
      'Machine Learning',
      'Deep Learning',
      'CNN',
      'Artificial Neural Networks',
      'Reinforcement Learning',
      'YOLO',
    ],

    Tools: [
      'Git',
      'GitHub',
      'VS Code',
      'IntelliJ IDEA',
      'Google Colab',
      'Postman',
    ],
  } as Record<string, string[]>,

  projects: [
    {
      title: 'Splitwise Money',
      description:
        'A full-stack expense-sharing application that helps users manage group expenses, split bills, track balances, and simplify debts between friends.',
      image: '',
      tech: [
        'React',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Sequelize',
        'JWT',
      ],
      github: 'https://github.com/ananyasaraf',
      demo: '',
      features: [
        'User authentication and account management',
        'Group expense creation and equal splitting',
        'Balance tracking and debt simplification',
      ],
    },

    {
      title: 'Soybean Leaf Disease Detection',
      description:
        'An intelligent agricultural application that uses deep learning to identify soybean leaf diseases and explores reinforcement learning for treatment recommendations.',
      image: '',
      tech: [
        'Python',
        'Django',
        'CNN',
        'Deep Learning',
        'Reinforcement Learning',
      ],
      github: 'https://github.com/ananyasaraf',
      demo: '',
      features: [
        'Image-based soybean disease prediction',
        'CNN-based disease classification',
        'DQN-based treatment recommendation research',
      ],
    },

    {
      title: 'Handwritten Digit Classification using ANN',
      description:
        'A machine learning project that recognizes handwritten digits using an Artificial Neural Network, achieving 98% test accuracy.',
      image: '',
      tech: [
        'Python',
        'Machine Learning',
        'Artificial Neural Networks',
        'NumPy',
        'TensorFlow',
      ],
      github: 'https://github.com/ananyasaraf',
      demo: '',
      features: [
        'Handwritten digit recognition',
        'Neural network model training and evaluation',
        '98% test accuracy',
      ],
    },

    {
      title: 'Pharmacy Management System',
      description:
        'A database-driven application designed to streamline pharmacy operations, manage medicines, maintain inventory, and organize sales records.',
      image: '',
      tech: [
        'Java',
        'MySQL',
        'JDBC',
        'JSP',
        'Spring Boot',
      ],
      github: 'https://github.com/ananyasaraf',
      demo: '',
      features: [
        'Medicine and inventory management',
        'Database-driven pharmacy operations',
        'Structured application logic and data handling',
      ],
    },
  ],

  experience: [
    {
      kind: 'Education',
      what: 'B.Tech Computer Science Engineering, Medicaps University',
      when: '2021–2025',
    },
    {
      kind: 'Internship',
      what: 'Software Engineering Intern, RackBank',
      when: '2025',
    },
    {
      kind: 'Internship',
      what: 'AI & Machine Learning Intern, bluCursor',
      when: 'Aug 2024 – Sep 2024',
    },
    {
      kind: 'Achievement',
      what: 'Handwritten Digit Classification using ANN – 98% Test Accuracy',
      when: 'Project Achievement',
    },
    {
      kind: 'Achievement',
      what: 'Qualified Round 1 for Systems Software Developer at Vicharak',
      when: 'Career Achievement',
    },
  ],
};

export type Project = typeof portfolio.projects[number];
