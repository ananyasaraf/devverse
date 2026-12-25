// EDIT ME: all values below are placeholders.

export const portfolio = {
  name: 'Ananya Saraf',
  title: 'Associate Software Engineer',

intro:
  'Software Engineer passionate about building real-world products, developing scalable applications, and turning ideas into practical solutions. Focused on full-stack development, problem-solving, and exploring technologies that make a difference.',

about:
  'I am Ananya Saraf, a Computer Science Engineering graduate and aspiring Software Engineer who enjoys building things from scratch and solving practical problems through technology. My interests span full-stack development, backend engineering, software architecture, and AI/ML. I work with technologies like Java, Python, JavaScript, React, Next.js, Node.js, Express, SQL, and PostgreSQL. I enjoy developing end-to-end applications, experimenting with new technologies, understanding how systems work behind the scenes, and continuously improving my engineering skills. Whether it is building web applications, working with APIs, developing interactive projects, or exploring new ideas, I believe in learning by building. My long-term vision is to become an exceptional software engineer and create scalable, innovative products that solve meaningful real-world problems.',
  interests: [
    'Full-Stack Development',
    'Software Engineering',
    'AI & Machine Learning',
    'Problem Solving',
    'System Design',
    'Exploring New Technologies',
    'Reading',
  ],

  goals: 'My goal is to become a highly skilled and versatile software engineer, capable of designing and building scalable, reliable, and impactful real-world applications. I aspire to master data structures, algorithms, software architecture, system design, and emerging technologies while continuously learning and improving. Ultimately, I want to build innovative, technology-driven products, solve meaningful real-world problems, and create something that makes a lasting difference.',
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
      github: 'https://github.com/ananyasaraf/Money_Split_app_front',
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
      github: 'https://github.com/ananyasaraf/Handwritten-Digit-Classification-using-ANN-',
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
      github: 'https://github.com/ananyasaraf/pharmacy-medicine-management-system',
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
      kind: 'Internship',
      what: 'Software Engineering Intern, RackBank',
      when: '2025',
    },
  {
      kind: 'Job',
      what: 'Associate Software Engineer,Einfochips an Arrow Company',
      when: '2025-present',
    },
    {
      kind: 'Education',
      what: 'B.Tech Computer Science Engineering, Medicaps University',
      when: '2021–2025',
    },
  ],
};

export type Project = typeof portfolio.projects[number];
