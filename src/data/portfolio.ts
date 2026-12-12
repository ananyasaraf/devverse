// EDIT ME: all values below are placeholders.
export const portfolio = {
  name: 'Your Name (placeholder)', title: 'Full-Stack Developer (placeholder)',
  intro: 'Replace this with a one-line introduction.',
  about: 'Placeholder: describe who you are, what you build and what drives you.',
  interests: ['Web graphics', 'Developer tools', 'Open source'], goals: 'Placeholder: your career goals.',
  github: 'https://github.com/', linkedin: 'https://linkedin.com/', email: 'you@example.com', resume: '/resume.pdf',
  skills: {
    Frontend: ['React', 'Next.js', 'Tailwind CSS'], Backend: ['Node.js', 'Express'],
    Languages: ['TypeScript', 'Python', 'Java'], Databases: ['PostgreSQL', 'MongoDB'], Tools: ['Git', 'Docker', 'Vercel'],
  } as Record<string, string[]>,
  projects: [1, 2, 3, 4].map(i => ({
    title: `Project ${i} (placeholder)`, description: 'Placeholder description of what this project does.',
    image: '', tech: ['Next.js', 'TypeScript'], github: 'https://github.com/', demo: 'https://example.com/',
    features: ['Feature one', 'Feature two', 'Feature three'],
  })),
  experience: [
    { kind: 'Education', what: 'Degree, University (placeholder)', when: '20XX–20XX' },
    { kind: 'Work', what: 'Role, Company (placeholder)', when: '20XX–Present' },
    { kind: 'Internship', what: 'Intern, Company (placeholder)', when: '20XX' },
    { kind: 'Certification', what: 'Certificate name (placeholder)', when: '20XX' },
    { kind: 'Achievement', what: 'Achievement (placeholder)', when: '20XX' },
  ],
};
export type Project = typeof portfolio.projects[number];
