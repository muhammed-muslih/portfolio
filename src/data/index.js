export const personalInfo = {
  name: "Muhammed Muslih K",
  role: "Full Stack Developer",
  tagline: "Building scalable web apps with clean architecture",
  bio: "Full Stack MERN Developer with hands-on experience building scalable web applications, real-time systems, and secure REST APIs. Strong in React, Node.js, TypeScript, Socket.IO, and MongoDB. Currently developing CodeFlow, a SaaS-style collaborative coding platform. Adaptable across stacks, fast to ramp up, and ready to contribute from day one.",
  location: "Kerala, India",
  email: "sendmailtomuslih@gmail.com",
  phone: "+91 7025116920",
  linkedin: "https://www.linkedin.com/in/muhammed-muslih-k",
  github: "https://github.com/muhammed-muslih",
  portfolio: "https://muhammed-muslih.vercel.app",
  resume: "/Muhammed_Muslih_Resume.pdf",
  availableForWork: true,
};

export const skills = [
  {
    category: "Frontend",
    items: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Socket.IO",
      "Zod",
      "Nodemailer",
      "JWT",
      "Argon2",
    ],
  },
  {
    category: "Database",
    items: ["MongoDB", "PostgreSQL", "Redis", "Mongoose"],
  },
  {
    category: "Cloud & Tools",
    items: [
      "AWS EC2",
      "Docker",
      "Git",
      "GitHub",
      "Postman",
      "Vercel",
      "Firebase",
    ],
  },
  {
    category: "Integrations",
    items: ["Razorpay", "Zegocloud", "Google OAuth", "GitHub OAuth"],
  },
];

export const projects = [
  {
    id: 1,
    title: "CodeFlow",
    subtitle: "Real-Time Collaborative Coding Platform",
    description:
      "A SaaS-style collaborative coding platform with multi-user real-time sync, GitHub OAuth, JWT authentication, layered backend architecture, and invitation system with email notifications.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Socket.IO",
      "JWT",
      "Argon2",
    ],
    github: "https://github.com/muhammed-muslih/CodeFlow",
    live: null,
    status: "In Progress",
    featured: true,
    highlights: [
      "Layered backend: models → services → controllers → routes",
      "GitHub OAuth + JWT auth with HTTP-only cookies",
      "Argon2 hashing + CSRF protection for security",
      "Invitation system with Nodemailer email flow",
    ],
  },

  {
    id: 2,
    title: "Horse Racing Admin Panel",
    subtitle: "Admin & User Backend",
    description:
      "Complete backend architecture for admin and user-facing horse racing management platforms with PDF parsing and real-time data.",
    stack: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
      "Zod",
    ],
    github: "https://github.com/Satya0421/irf_backend",
    live: null,
    status: "Completed",
    featured: false,
    highlights: [
      "PDF race data upload, parsing, and structuring",
      "Role-based access control with JWT",
      "Advanced admin dashboard for race management",
      "Zod validation for API security",
    ],
  },
  {
    id: 3,
    title: "Connectify",
    subtitle: "Real-Time Social Media Platform",
    description:
      "Full-stack social media platform with real-time messaging, notifications, and video calling. Built with clean architecture for scalability.",
    stack: [
      "React",
      "TypeScript",
      "RTK Query",
      "Node.js",
      "MongoDB",
      "Socket.IO",
      "Zegocloud",
    ],
    github: "https://github.com/muhammed-muslih/connectify",
    live: null,
    status: "Completed",
    featured: true,
    highlights: [
      "Real-time messaging and notifications via Socket.IO",
      "Video calling integration with Zegocloud",
      "JWT + Google OAuth authentication",
      "Deployed on AWS EC2",
    ],
  },
  {
    id: 4,
    title: "Cycle Hub",
    subtitle: "E-Commerce Web App",
    description:
      "End-to-end e-commerce platform for cycles with cart management, coupons, Razorpay payment integration, and a full admin dashboard.",
    stack: ["Node.js", "EJS", "Bootstrap", "jQuery", "MongoDB", "Razorpay"],
    github: "https://github.com/muhammed-muslih/Cycle-Hub",
    live: null,
    status: "Completed",
    featured: true,
    highlights: [
      "Cart, coupon, and order management system",
      "Razorpay secure payment integration",
      "Admin panel for inventory and order operations",
      "PDF sales reports generation",
    ],
  },

  {
    id: 5,
    title: "Triopecker",
    subtitle: "Corporate Website",
    description:
      "Responsive corporate website with dynamic navigation, service showcases, and contact form. Optimized for performance and accessibility.",
    stack: ["React.js", "Tailwind CSS"],
    github: "https://github.com/muhammed-muslih/Triopecker",
    live: "https://triopecker.onrender.com/",
    status: "Completed",
    featured: false,
    highlights: [
      "Fully responsive across all devices",
      "Dynamic navigation and service showcases",
      "Optimized for performance and accessibility",
    ],
  },

  {
    id: 6,
    title: "SSA Sea Cargo",
    subtitle: "Corporate Website — Dubai Based Cargo Company",
    description:
      "Responsive corporate website built for a Dubai-based cargo and freight company. Clean service listings, fast performance, and fully optimized for mobile and desktop.",
    stack: ["HTML", "CSS"],
    github: "https://github.com/muhammed-muslih/ssa-sea-cargo",
    live: "https://ssaseacargo.com/",
    status: "Completed",
    featured: false,
    highlights: [],
  },
];

export const experience = [
  {
    title: "MERN Stack Developer",
    type: "Contract",
    company: "Techraven Solutions Pvt Ltd",
    location: "Bangalore, India",
    period: "Mar 2024 – Jul 2024",
    points: [
      "Built and optimized full-stack web applications using React, Node.js, and MongoDB",
      "Implemented secure role-based authentication using JWT, improving API security",
      "Optimized API performance, reducing response time by 30%",
      "Improved UI responsiveness across devices for better user experience",
    ],
  },
];

export const education = [
  {
    degree: "MERN Stack Development",
    institution: "Brototype",
    location: "Kochi, India",
    period: "Jan 2023 – Jan 2024",
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "Ideal Arts & Science College, University of Calicut",
    location: "Palakkad, India",
    period: "Jul 2019 – Apr 2022",
  },
  {
    degree: "Higher Secondary — Computer Science",
    institution: "HSS Chalavara",
    location: "Chalavara, Kerala, India",
    period: "2017 – 2019",
  },
];
