import { Link } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import projects from "../data/projects";

const ProjectsPage = () => {
  return (
    <section
      id="projects"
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
          Projects
        </h2>

        <div className="flex-1 h-[2px] bg-slate-600 mt-1"></div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project, index) => (
          <div
            key={index}
            className="
              bg-slate-900/80
              border
              border-cyan-400/10
              rounded-2xl
              overflow-hidden
              transition-all
              duration-300
              hover:border-cyan-400
              hover:-translate-y-1
              hover:shadow-lg
              hover:shadow-cyan-500/10
            "
          >
            <img
              src={project.image}
              alt={project.title}
              className="
                w-full
                h-72
                object-cover
                object-top
              "
            />

            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white">
                    {project.title}
                  </h3>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.split(", ").map((skill, idx) => (
                      <span
                        key={idx}
                        className="
                          px-3
                          py-1
                          text-xs
                          sm:text-sm
                          rounded-full
                          bg-cyan-400/10
                          border
                          border-cyan-400/20
                          text-cyan-300
                        "
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    text-cyan-400
                    text-2xl
                    transition-all
                    duration-300
                    hover:scale-110
                  "
                >
                  <FaGithub />
                </a>
              </div>

              <p
                className="
                  text-slate-300
                  text-sm
                  sm:text-base
                  leading-relaxed
                  mt-5
                "
              >
                {project.overview}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsPage;
