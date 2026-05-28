import MoneyManager from "../assets/projects/MoneyManager.png";
import EduTech from "../assets/projects/EduTech.png";
import RealEstate from "../assets/projects/RealEstate.png";
import AIImageGenerator from "../assets/projects/AIImageGenerator.png";
import DailyGoals from "../assets/projects/DailyGoals.png";

const projects = [
  {
    title: "Money Manager",
    tech: "Spring Boot, Spring Security, JWT, MySQL, React.js, Tailwind CSS",
    image: MoneyManager,
    github: "https://github.com/naveenbisht31/Money-Manager",
    overview:
      "A modern full-stack personal finance management application to track income, expenses, categories, analytics, and overall balance through a clean, secure, and responsive dashboard.",
  },
  {
    title: "EduTech",
    tech: "Node.js, Express.js, MongoDB, React.js, Tailwind CSS, Cloudinary",
    image: EduTech,
    github: "https://github.com/EduTech-Website/EduTech",
    overview:
      "Full-stack EdTech platform with role-based authentication, OTP verification, course management, wishlist, ratings, analytics dashboard, and Razorpay integration.",
  },
  {
    title: "Real Estate",
    tech: "Node.js, Express.js, MongoDB, Redux, React.js, Tailwind CSS, Firebase",
    image: RealEstate,
    github: "https://github.com/naveenbisht31/Real-Estate",
    overview:
      "Real estate listing platform featuring authentication, listing management, Google Sign-In, responsive search functionality, and Firebase image storage.",
  },
  {
    title: "AI Image Generator",
    tech: "Node.js, Express.js, MongoDB, React.js, Tailwind CSS, OpenAI API",
    image: AIImageGenerator,
    github: "https://github.com/naveenbisht31/AI-Image-Generator",
    overview:
      "AI-powered image generation platform using OpenAI APIs with downloadable galleries, search functionality, Cloudinary integration, and responsive UI.",
  },
  {
    title: "Daily Goals",
    tech: "HTML, CSS, JavaScript",
    image: DailyGoals,
    github: "https://github.com/naveenbisht31/To-Do-List",
    overview:
      "Minimal productivity web app to manage daily tasks with task completion tracking and a clean responsive UI.",
  },
];

export default projects;
