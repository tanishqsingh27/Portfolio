export const about = {
  heroTitle: "Hi, I'm Tanishq Kumar",
  heroSubtitle: "Computer Science Student & Full-Stack Developer",
  heroDescription:
    "I build full-stack and AI-powered applications with Java, Spring Boot, React, Node.js, and MongoDB.",
  content:
    "I am a fourth-year Computer Science student with strong foundations in data structures, algorithms, object-oriented programming, and full-stack development. I enjoy turning ideas into useful products, from dependable REST APIs to polished web experiences.\n\nI am pursuing a B.E. in Computer Science and Engineering at The National Institute of Engineering, Mysore, with a 9.175 CGPA through my sixth semester. I have solved 350+ coding problems and am especially interested in backend engineering, AI-enabled products, and software systems that make everyday work easier.",
};

export const skills = [
  ["C", "Languages"],
  ["Java", "Languages"],
  ["Python", "Languages"],
  ["JavaScript", "Languages"],
  ["React", "Frontend"],
  ["HTML", "Frontend"],
  ["CSS", "Frontend"],
  ["Spring Boot", "Backend"],
  ["Spring Security", "Backend"],
  ["Node.js", "Backend"],
  ["Express.js", "Backend"],
  ["MongoDB", "Data"],
  ["MySQL", "Data"],
  ["VS Code", "Tools"],
  ["MS Office", "Tools"],
  ["OOP", "Concepts"],
  ["Operating Systems", "Concepts"],
  ["Computer Networks", "Concepts"],
  ["Docker", "Tools"],
  ["Jenkins", "Tools"],
  ["Git", "Tools"],
  ["GitHub", "Tools"],
  ["Figma", "Tools"],
].map(([name, category], id) => ({
  id: `fallback-skill-${id}`,
  name,
  category,
}));

export const projects = [
  {
    id: "cinenext",
    title: "CineNext",
    liveUrl: "https://cine-next.vercel.app/",
    imageUrl: "/assets/projects/cinenext.png",
    githubUrl: "https://github.com/tanishqsingh27/CineNext",
    category: "Full-stack movie booking",
    description:
      "From choosing a seat to scanning a ticket. A complete cinema booking experience.",
    detailedDescription:
      "A full-stack movie booking platform with interactive seat selection, cancellation, and QR-based tickets. MongoDB transactions and temporary seat locks prevent concurrent double bookings.",
    technologies: ["React", "TypeScript", "Spring Boot", "MongoDB"],
    features: [
      "Interactive seat selection and QR-based tickets",
      "MongoDB transactions and temporary seat locking",
      "Smart group seating with budget selection and cost splitting",
      "FIFO waitlist allocation, JWT authentication and role-based access",
    ],
    status: "Completed",
    featured: true,
  },
  {
    id: "cravego",
    title: "CraveGo",
    liveUrl: "https://foodies-tanishq.vercel.app/",
    githubUrl: "https://github.com/tanishqsingh27/Food_Delivery",
    imageUrl: "/assets/projects/cravego.png",
    category: "Full-stack food delivery",
    description:
      "A seamless path from craving to checkout, with secure payments built in.",
    detailedDescription:
      "A full-stack food delivery platform built with React, Java Spring Boot, and MongoDB. More than 15 REST APIs support ordering and payments, with Razorpay for secure transactions and order confirmation.",
    technologies: ["React", "Java", "Spring Boot", "MongoDB", "Razorpay"],
    features: [
      "15+ REST APIs for ordering and payments",
      "JWT authentication and access control across two roles",
      "Secure Razorpay payments and order confirmation",
      "MongoDB schemas for food items, users, carts and orders",
    ],
    status: "Completed",
    featured: true,
  },
  {
    id: "aimate",
    title: "AIMate",
    imageUrl: "/assets/projects/aimate.png",
    githubUrl: "https://github.com/tanishqsingh27/AIMate",
    category: "AI productivity assistant",
    description:
      "Less busywork. More meaningful work. Your tasks, expenses, meetings and email in one place.",
    detailedDescription:
      "An AI-powered productivity assistant integrating GPT-4 with React, Spring Boot, and MongoDB. Four core modules bring task management, expense tracking, meetings, and email automation into one workspace.",
    technologies: ["React", "Spring Boot", "MongoDB", "OpenAI"],
    features: [
      "Four modules: tasks, expenses, meetings and email",
      "GPT-4 powered workflow assistance",
      "Analytics for productivity metrics and user activity",
      "OpenAI content generation and email automation",
    ],
    liveUrl: "https://ai-mate-two.vercel.app/",
    status: "Completed",
    featured: true,
  },
];

export const owaspAchievement = {
  id: "owasp-core",
  title: "Tech Core Member",
  category: "Community & leadership",
  description: "OWASP National Institute of Engineering Student Chapter",
};

export const achievements = [
  owaspAchievement,
  {
    id: "coding",
    title: "350+",
    description: "DSA problems solved across LeetCode and GeeksforGeeks",
  },
  {
    id: "debate",
    title: "1st",
    description: "Prize in the NIE debate competition, leading a team of four",
  },
];

export const education = [
  {
    id: "nie",
    institution: "The National Institute of Engineering, Mysore",
    degree: "B.E. Computer Science and Engineering",
    status: "September 2023 - May 2027",
    description: "9.175 CGPA through 6th semester",
  },
  {
    id: "dav",
    institution: "DAV Kapildev Public School, Ranchi",
    degree: "CBSE · Class 12",
    status: "April 2021 – March 2022",
    description: "93.2% · Ranchi",
  },
];

export const socialLinks = [
  {
    id: "github",
    platform: "GitHub",
    url: "https://github.com/tanishqsingh27",
  },
  { id: "email", platform: "Email", url: "mailto:tanishqkumar3875@gmail.com" },
];

export const resume = { fileUrl: "https://drive.google.com/file/d/1I6ia7riPSJyRctfxqM8MRJEJmU3A_4Rx/view?usp=drive_link" };
