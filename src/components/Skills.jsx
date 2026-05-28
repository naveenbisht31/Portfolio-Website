import {
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaFigma,
} from "react-icons/fa";

import {
  SiCplusplus,
  SiJavascript,
  SiSpringboot,
  SiTailwindcss,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiPostman,
  SiIntellijidea,
  SiEclipseide,
  SiRedux,
  SiFirebase,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { GrOracle } from "react-icons/gr";
import { TbReportAnalytics } from "react-icons/tb";

const Skills = () => {
  const skills = [
    {
      name: "Java",
      icon: <FaJava className="text-red-500 text-4xl" />,
    },
    {
      name: "C++",
      icon: <SiCplusplus className="text-blue-400 text-4xl" />,
    },
    {
      name: "JavaScript",
      icon: <SiJavascript className="text-yellow-400 text-4xl" />,
    },
    {
      name: "HTML5",
      icon: <FaHtml5 className="text-orange-500 text-4xl" />,
    },
    {
      name: "CSS3",
      icon: <FaCss3Alt className="text-blue-400 text-4xl" />,
    },
    {
      name: "SQL",
      icon: <SiMysql className="text-blue-500 text-4xl" />,
    },
    {
      name: "PL/SQL",
      icon: <GrOracle className="text-red-400 text-4xl" />,
    },
    {
      name: "React.js",
      icon: <FaReact className="text-cyan-400 text-4xl" />,
    },
    {
      name: "Redux",
      icon: <SiRedux className="text-purple-400 text-4xl" />,
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss className="text-cyan-300 text-4xl" />,
    },
    {
      name: "Figma",
      icon: <FaFigma className="text-pink-400 text-4xl" />,
    },
    {
      name: "Spring Boot",
      icon: <SiSpringboot className="text-green-500 text-4xl" />,
    },
    {
      name: "Node.js",
      icon: <FaNodeJs className="text-green-500 text-4xl" />,
    },
    {
      name: "Express.js",
      icon: <SiExpress className="text-white text-4xl" />,
    },
    {
      name: "Oracle DB",
      icon: <GrOracle className="text-red-500 text-4xl" />,
    },
    {
      name: "MySQL",
      icon: <SiMysql className="text-blue-400 text-4xl" />,
    },
    {
      name: "MongoDB",
      icon: <SiMongodb className="text-green-400 text-4xl" />,
    },
    {
      name: "Firebase",
      icon: <SiFirebase className="text-yellow-400 text-4xl" />,
    },
    {
      name: "Git",
      icon: <FaGitAlt className="text-orange-500 text-4xl" />,
    },
    {
      name: "GitHub",
      icon: <FaGithub className="text-white text-4xl" />,
    },
    {
      name: "Docker",
      icon: <FaDocker className="text-blue-400 text-4xl" />,
    },
    {
      name: "Postman",
      icon: <SiPostman className="text-orange-400 text-4xl" />,
    },
    {
      name: "VS Code",
      icon: <VscVscode className="text-blue-400 text-4xl" />,
    },
    {
      name: "IntelliJ IDEA",
      icon: <SiIntellijidea className="text-pink-400 text-4xl" />,
    },
    {
      name: "Eclipse",
      icon: <SiEclipseide className="text-purple-400 text-4xl" />,
    },
    {
      name: "Jaspersoft",
      icon: <TbReportAnalytics className="text-cyan-400 text-4xl" />,
    },
  ];

  return (
    <section
      id="skills"
      className="w-full px-4 sm:px-6 md:px-12 lg:px-20 py-14"
    >
      <div className="flex items-center gap-3 sm:gap-4 mb-10">
        <h2
          className="
            text-2xl
            sm:text-3xl
            md:text-4xl
            font-bold
            text-white
            underline
            underline-offset-8
            decoration-cyan-400
            whitespace-nowrap
          "
        >
          Skills
        </h2>

        <div className="flex-1 h-[2px] bg-slate-600 mt-1"></div>
      </div>

      <div
        className="
          grid
          grid-cols-3
          sm:grid-cols-4
          md:grid-cols-4
          lg:grid-cols-5
          xl:grid-cols-6
          gap-4
          sm:gap-5
        "
      >
        {skills.map((skill, index) => (
          <div
            key={index}
            className="
              bg-slate-900/80
              border
              border-cyan-400/20
              rounded-2xl
              p-4
              sm:p-5
              flex
              flex-col
              items-center
              justify-center
              gap-3
              text-center
              transition-all
              duration-300
              hover:border-cyan-400
              hover:-translate-y-1
              hover:shadow-lg
              hover:shadow-cyan-500/20
            "
          >
            <div className="text-3xl sm:text-4xl">{skill.icon}</div>

            <p className="text-white text-xs sm:text-sm md:text-base font-medium">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
