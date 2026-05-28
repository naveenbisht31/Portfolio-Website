import { FaExternalLinkAlt } from "react-icons/fa";

import certifications from "../data/certifications";

const CertificationsPage = () => {
  return (
    <section
      id="certifications"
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
          Certifications
        </h2>

        <div className="flex-1 h-[2px] bg-slate-600 mt-1"></div>
      </div>

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-6
        "
      >
        {certifications.map((certification, index) => (
          <div
            key={index}
            className="
              bg-slate-900/80
              border
              border-cyan-400/20
              rounded-2xl
              overflow-hidden
              transition-all
              duration-300
              hover:border-cyan-400
              hover:-translate-y-1
              hover:shadow-lg
              hover:shadow-cyan-500/10
              flex
              flex-col
            "
          >
            <img
              src={certification.image}
              alt={certification.title}
              className="
                w-full
                h-48
                object-cover
              "
            />

            <div className="p-6 flex-1">
              <div className="flex items-start gap-4 h-full">
                <div className="flex flex-col justify-between h-full flex-1">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                      {certification.title}
                    </h3>

                    <p className="text-cyan-400 text-sm sm:text-base mt-2">
                      {certification.company}
                    </p>
                  </div>

                  {certification.link != "#" ? (
                    <a
                      href={certification.link}
                      target="_blank"
                      rel="noreferrer"
                      className="
                      inline-flex
                      items-center
                      gap-2
                      text-sm
                      text-cyan-300
                      hover:text-cyan-200
                      transition-all
                      duration-300
                      pt-6
                    "
                    >
                      View Certificate
                      <FaExternalLinkAlt className="text-xs" />
                    </a>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CertificationsPage;
