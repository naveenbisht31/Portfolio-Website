import coder from "../assets/coder.png";
import { Typewriter } from "react-simple-typewriter";

const About = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 md:py-24 text-white gap-10">
      <div className="space-y-6 md:w-1/2 text-center md:text-left">
        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
          Hello, I'm <span className="text-cyan-400">Naveen Bisht</span>
        </h2>

        <p className="text-slate-300 text-base md:text-lg">
          I am a{" "}
          <span className="text-white font-semibold">
            <Typewriter
              words={["Programmer", "Full-Stack Developer"]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
          . I love building modern web applications.
        </p>

        <a
          href="https://drive.google.com/file/d/177dVBW_LXlyezCVByiL-kqf5I6tOFhqO/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 bg-cyan-500 hover:bg-cyan-600 transition rounded-lg text-black font-semibold w-fit mx-auto md:mx-0"
        >
          Resume
        </a>
      </div>

      <div className="md:w-1/2 flex justify-center">
        <img
          src={coder}
          alt="coder"
          className="w-64 md:w-[380px] lg:w-[420px] drop-shadow-xl"
        />
      </div>
    </div>
  );
};

export default About;
