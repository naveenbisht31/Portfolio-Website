const Achievements = () => {
  const achievements = [
    {
      title: "CodeChef",
      description: "3 ★ Programmer with a maximum rating of 1653.",
    },
    {
      title: "IICC",
      description:
        "Secured AIR 6.2K among 1 lakh+ participants in the Indian Industry Coding Championship (IICC) organized by Coding Ninjas and AICTE.",
    },
    {
      title: "Codekaze’23",
      description:
        "Successfully cleared Round 1 of Codekaze’23, a national-level competitive programming contest organized by Coding Ninjas.",
    },
    {
      title: "Event Organizer",
      description:
        "Organized and managed an Escape Room event at college, coordinating participants, event flow, and puzzle execution to ensure a smooth and engaging experience.",
    },
  ];

  return (
    <section
      id="achievements"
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
          Achievements
        </h2>

        <div className="flex-1 h-[2px] bg-slate-600 mt-1"></div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((achievement, index) => (
          <div
            key={index}
            className="
              bg-slate-900/80
              border
              border-cyan-400/20
              rounded-2xl
              p-6
              transition-all
              duration-300
              hover:border-cyan-400
              hover:-translate-y-1
              hover:shadow-lg
              hover:shadow-cyan-500/10
            "
          >
            <div className="flex items-start gap-3">
              <div
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-cyan-400/10
                  flex
                  items-center
                  justify-center
                  text-cyan-400
                  text-lg
                  font-bold
                  shrink-0
                "
              >
                ★
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">
                  {achievement.title}
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
