const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Solutions", imgPath: "/images/ideas.svg" },
  { text: "Experiences", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 3, suffix: "+", label: "Satisfied Clients" },
  { value: 10, suffix: "+", label: "Completed Projects" },
  { value: 95, suffix: "%", label: "Client Satisfaction Rate" },
];

const logoIconsList = [
  // {
  //   imgPath: "/images/logos/company-logo-1.png",
  // },
  // {
  //   imgPath: "/images/logos/company-logo-2.png",
  // },
  // {
  //   imgPath: "/images/logos/company-logo-3.png",
  // },
  // {
  //   imgPath: "/images/logos/company-logo-4.png",
  // },
  // {
  //   imgPath: "/images/logos/company-logo-5.png",
  // },
  // {
  //   imgPath: "/images/logos/company-logo-6.png",
  // },
  // {
  //   imgPath: "/images/logos/company-logo-7.png",
  // },
  // {
  //   imgPath: "/images/logos/company-logo-8.png",
  // },
  // {
  //   imgPath: "/images/logos/company-logo-9.png",
  // },
  // {
  //   imgPath: "/images/logos/company-logo-10.png",
  // },
  // {
  //   imgPath: "/images/logos/company-logo-11.png",
  // },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality-Centric Development",
    desc: "Delivering scalable and high-quality solutions with clean architecture and best coding practices.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Clear & Reliable Communication",
    desc: "Maintaining complete transparency through consistent updates and collaborative development.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Meeting deadlines with a balance of speed, precision, and attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review:
      "Saurav consistently demonstrates exceptional problem-solving ability and a deep understanding of scalable architecture. His technical expertise significantly enhanced our system performance.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "Full Stack Software Developer",
    date: "2021 – Present",
    responsibilities: [
      "Designed and built scalable backend services using Node.js, Express, REST APIs, and microservices.",
      "Developed high-performance web applications using React, React Hooks, and Tailwind CSS.",
      "Implemented RBAC, Google OAuth, Redis caching, cron jobs, socket communication, and backend automation.",
      "Integrated MongoDB and PostgreSQL with optimized indexes and query performance.",
      "Enhanced DevOps workflow using Docker, Git, Postman, and CI-driven testing environments.",
    ],
  },
  {
    review:
      "Saurav transformed our internal workflows with powerful automation solutions. His ability to simplify complex systems saved us significant operational time.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "Backend & Automation Engineer",
    date: "2021 – Present ",
    responsibilities: [
      "Built an invoice automation engine using EJS templates, Nodemailer, and scheduled cron jobs.",
      "Developed secure backend APIs with JWT authentication and structured access control.",
      "Integrated N8N and GHL for advanced workflow automation and lead processing pipelines.",
      "Implemented caching, logging, and monitoring for improved system reliability.",
      "Worked on microservice connections for scalable product management systems.",
    ],
  },
  {
    review:
      "Saurav delivers solutions with a high level of precision and creativity. His end-to-end ownership of development makes him an invaluable developer.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo3.png",
    title: "Frontend → Backend → Full Stack Developer (Freelance)",
    date: "2021 – Present",
    responsibilities: [
      "Started as a frontend developer building responsive UI/UX with HTML, CSS, JavaScript, and React.",
      "Expanded into backend development using Node.js, Express, databases, and API integrations.",
      "Evolved into a full-stack freelance developer delivering complete end-to-end web solutions.",
      "Created custom web applications for clients across travel, finance, SaaS, and service industries.",
      "Built dashboards, reporting tools, role-based systems, and automation-driven applications.",
      "Integrated third-party APIs including authentication, payment gateways, and weather APIs.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Samuel Carter",
    mentions: "@samuelcarter",
    review:
      "Saurav is an exceptional full stack developer who transforms ideas into functional, scalable products. His ability to manage both frontend and backend with equal expertise is impressive.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Esther Howard",
    mentions: "@estherhoward",
    review:
      "Saurav took our complex requirements and delivered a seamless, highly optimized web application. His problem-solving mindset and dedication stand out.",
    imgPath: "/images/client1.png",
  },
    {
    name: "Wade Warren",
    mentions: "@wadewarren",
    review:
      "We saw an immediate improvement in our platform after Saurav's contributions. His understanding of modern development practices is outstanding.",
    imgPath: "/images/client3.png",
  }
];


const socialImgs = [
  {
    name: "insta",
    imgPath: "/images/insta.png",
  },
  {
    name: "x",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
