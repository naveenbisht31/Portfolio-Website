const Experience = () => {
  return (
    <section
      id="experience"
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
          Experience
        </h2>

        <div className="flex-1 h-[2px] bg-slate-600 mt-1"></div>
      </div>

      <div
        className="
          bg-slate-900/80
          border
          border-cyan-400/20
          rounded-2xl
          p-5
          sm:p-7
          transition-all
          duration-300
          hover:border-cyan-400
          hover:shadow-lg
          hover:shadow-cyan-500/10
        "
      >
        <div
          className="
            flex
            flex-col
            md:flex-row
            md:items-center
            md:justify-between
            gap-2
            mb-4
          "
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-white">
              Tata Consultancy Services
            </h3>

            <p className="text-cyan-400 text-sm sm:text-base mt-1">
              Java Developer
            </p>
          </div>

          <div className="text-left md:text-right">
            <p className="text-slate-300 text-sm sm:text-base">
              Aug 2024 – Present
            </p>

            <p className="text-slate-400 text-sm mt-1">Noida, Uttar Pradesh</p>
          </div>
        </div>

        <ul
          className="
            space-y-3
            text-slate-300
            text-sm
            sm:text-base
            leading-relaxed
            mt-6
          "
        >
          <li className="flex gap-3">
            <span className="text-cyan-400 mt-1">▹</span>

            <span>
              Developed and maintained scalable backend services using Java,
              designing REST APIs for data processing and integration.
            </span>
          </li>

          <li className="flex gap-3">
            <span className="text-cyan-400 mt-1">▹</span>

            <span>
              Implemented business logic improving code maintainability and
              application performance.
            </span>
          </li>

          <li className="flex gap-3">
            <span className="text-cyan-400 mt-1">▹</span>

            <span>
              Optimized complex SQL queries and database interactions in Oracle
              DB, reducing response time and improving performance by 30%.
            </span>
          </li>

          <li className="flex gap-3">
            <span className="text-cyan-400 mt-1">▹</span>

            <span>
              Developed PL/SQL functions and views, and integrated reporting
              solutions for business insights.
            </span>
          </li>

          <li className="flex gap-3">
            <span className="text-cyan-400 mt-1">▹</span>

            <span>
              Improved application reliability through debugging, performance
              tuning, and code reviews in Agile environments.
            </span>
          </li>

          <li className="flex gap-3">
            <span className="text-cyan-400 mt-1">▹</span>

            <span>
              Achieved 98% on-time project delivery by proactively managing
              tasks and resolving issues.
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Experience;
