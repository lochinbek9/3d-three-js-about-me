import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  bookuz,
  soffhub,
  well,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "React.js Developer",
    company_name: "BOOK.UZ",
    icon: bookuz,
    iconBg: "#383E56",
    date: "September 2022 - December 2022",
    points: [
      "Led the development and growth of the platform for one year, actively shaping and executing project strategies.",
      "Coordinated the team: assigned tasks, tracked progress, and ensured deadlines were met.",
      "Focused on user needs when planning new features to improve overall experience and usability.",
      "Worked on core features such as payment system integrations (Click, Payme), video hosting, and user dashboard (profile, order history, watch history).",
      "Result: improved user satisfaction and expanded the platform’s reach to a larger audience."
    ],
  },
 
  {
    title: "Web Developer",
    company_name: "Soffhub.uz",
    icon: soffhub,
    iconBg: "#383E56",
    date: "Jan 2023 - June 2024",
    points: [
      "Worked as a frontend developer, building modern and responsive user interfaces with React.js.",
      "Collaborated with backend developers to integrate APIs and ensure seamless functionality.",
      "Optimized website performance and implemented reusable component structures.",
      "Gained practical experience in teamwork, code review, and delivering production-ready features.",
    ],
  },
  {
    title: "Full stack Mentor",
    company_name: "Well Study Center",
    icon: well,
    iconBg: "#E6DEDD",
    date: "August 2024 - Present",
    points: [
      "Teaching and mentoring students in web development, focusing on JavaScript, React.js, and backend fundamentals with Node.js.",
      "Helping students build real-world projects, improve problem-solving skills, and prepare for freelancing opportunities.",
      "Guiding learners on best practices in clean coding, state management, and responsive design.",
      "Motivating students and supporting their growth in the IT field.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Hotel Booking APP",
    description:
      ["Project description: A full-featured hotel booking application designed for lodging businesses. Features include Google-based registration, browsing available rooms, booking functionality, and an admin dashboard for managing the site. "],
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "CARTOON WEBSITE",
    description:
      "Animation Cartoon Website — an interactive 3D cartoon-style web application built with Three.js. The project allows users to explore animated 3D scenes directly in the browser, enhanced with dynamic lighting, smooth camera transitions, and engaging visual effects. ",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
