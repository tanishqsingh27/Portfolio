export const fallbackAbout = {
  heroTitle: "Hi, I'm Tanishq Kumar",
  heroSubtitle: 'Computer Science Student & Full-Stack Developer',
  heroDescription:
    'I build full-stack and AI-powered applications with Java, Spring Boot, React, Node.js, and MongoDB.',
  content:
    'I am a third-year Computer Science student with strong foundations in data structures, algorithms, object-oriented programming, and full-stack development. I enjoy turning ideas into useful products, from dependable REST APIs to polished web experiences.\n\nI am pursuing a B.E. in Computer Science and Engineering at The National Institute of Engineering, Mysore, with a 9.17 CGPA through my fifth semester. I have solved 350+ coding problems and am especially interested in backend engineering, AI-enabled products, and software systems that make everyday work easier.',
};

export const fallbackSkills = [
  ['Java', 'Languages'], ['Python', 'Languages'], ['JavaScript', 'Languages'],
  ['React', 'Frontend'], ['HTML', 'Frontend'], ['CSS', 'Frontend'],
  ['Spring Boot', 'Backend'], ['Spring Security', 'Backend'], ['Node.js', 'Backend'], ['Express.js', 'Backend'],
  ['MongoDB', 'Data'], ['MySQL', 'Data'],
  ['Docker', 'Tools'], ['Jenkins', 'Tools'], ['Git', 'Tools'], ['GitHub', 'Tools'], ['Figma', 'Tools'],
].map(([name, category], id) => ({ id: `fallback-skill-${id}`, name, category }));

export const fallbackProjects = [
  {
    id: 'foodies',
    title: 'Food Delivery Platform',
    description: 'A full-stack food delivery platform with ordering, payments, and an admin dashboard.',
    detailedDescription: 'A React and Spring Boot application with 15+ REST APIs, JWT authentication, role-based access control, Razorpay payments, and live order tracking.',
    technologies: ['React', 'Java', 'Spring Boot', 'MongoDB', 'Razorpay'],
    features: ['15+ REST APIs for orders and payments', 'JWT authentication across two user roles', 'Razorpay payment integration', 'Inventory management and real-time order tracking'],
    status: 'Completed',
    featured: true,
  },
  {
    id: 'cicd',
    title: 'AIMate',
    description: 'An AI-powered productivity assistant for tasks, meetings, and email workflows.',
    detailedDescription: 'A MERN productivity application that brings task management, meeting transcription, email automation, analytics, and AI content generation into one workspace.',
    technologies: ['React', 'Node.js', 'MongoDB', 'OpenAI', 'Whisper'],
    features: ['GPT-4 and Whisper integrations', 'Task, meeting, and email modules', 'Analytics for five productivity metrics', 'Automated content and workflow assistance'],
    status: 'Completed',
    featured: true,
  },
  {
    id: 'pg-finder',
    title: 'E-Commerce CI/CD Pipeline',
    description: 'A containerized e-commerce app delivered through an automated CI/CD workflow.',
    detailedDescription: 'An e-commerce application packaged with Docker and Docker Compose, with Jenkins automating its build and deployment process.',
    technologies: ['Docker', 'Docker Compose', 'Jenkins', 'GitHub'],
    features: ['Containerized application environment', 'Docker Compose orchestration', 'Automated Jenkins build and deployment'],
    status: 'Completed',
    featured: true,
  },
];

export const fallbackAchievements = [
  { id: 'coding', title: '350+', description: 'DSA problems solved across LeetCode and GeeksforGeeks' },
  { id: 'debate', title: '1st', description: 'Prize in the NIE debate competition, leading a team of four' },
];

export const fallbackEducation = [
  {
    id: 'nie',
    institution: 'The National Institute of Engineering, Mysore',
    degree: 'B.E. Computer Science and Engineering',
    status: 'September 2023 - May 2027',
    description: '9.17 CGPA through 5th semester',
  },
];

export const fallbackSocialLinks = [
  { id: 'github', platform: 'GitHub', url: 'https://github.com/tanishqsingh27' },
  { id: 'email', platform: 'Email', url: 'mailto:tanishqkumar3875@gmail.com' },
];

export const fallbackResume = { fileUrl: '/assets/tanishq-kumar-resume.pdf' };
