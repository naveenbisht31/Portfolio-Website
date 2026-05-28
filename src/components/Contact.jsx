import { FaEnvelope, FaGithub, FaLinkedin, FaPhoneAlt } from "react-icons/fa";
import { SiLeetcode, SiCodechef } from "react-icons/si";

const Contact = () => {
  return (
    <section
      id="contact"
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
          Contact
        </h2>

        <div className="flex-1 h-[2px] bg-slate-600 mt-1"></div>
      </div>

      <div
        className="
          bg-slate-900/80
          border
          border-cyan-400/20
          rounded-2xl
          p-6
          sm:p-8
          flex
          flex-col
          gap-6
        "
      >
        <p
          className="
            text-slate-300
            text-sm
            sm:text-base
            md:text-lg
            leading-relaxed
          "
        >
          Explore my profiles and feel free to connect with me through the
          platforms below or email me at{" "}
          <a
            href="mailto:bishtnaveen66@gmail.com"
            className="
              text-cyan-400
              font-medium
              hover:underline
              underline-offset-4
              break-all
            "
          >
            bishtnaveen66@gmail.com
          </a>
        </p>

        <div
          className="
            flex
            items-center
            gap-4
            flex-wrap
          "
        >
          <a
            href="https://www.linkedin.com/in/naveen-bisht-582509228/"
            target="_blank"
            rel="noreferrer"
            className="
              w-14
              h-14
              rounded-full
              bg-slate-800/80
              border
              border-cyan-400/10
              flex
              items-center
              justify-center
              text-cyan-400
              text-2xl
              transition-all
              duration-300
              hover:border-cyan-400
              hover:-translate-y-1
              hover:shadow-lg
              hover:shadow-cyan-500/20
            "
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com/naveenbisht31"
            target="_blank"
            rel="noreferrer"
            className="
              w-14
              h-14
              rounded-full
              bg-slate-800/80
              border
              border-cyan-400/10
              flex
              items-center
              justify-center
              text-cyan-400
              text-2xl
              transition-all
              duration-300
              hover:border-cyan-400
              hover:-translate-y-1
              hover:shadow-lg
              hover:shadow-cyan-500/20
            "
          >
            <FaGithub />
          </a>

          <a
            href="https://leetcode.com/u/naveenbisht_31/"
            target="_blank"
            rel="noreferrer"
            className="
              w-14
              h-14
              rounded-full
              bg-slate-800/80
              border
              border-cyan-400/10
              flex
              items-center
              justify-center
              text-cyan-400
              text-2xl
              transition-all
              duration-300
              hover:border-cyan-400
              hover:-translate-y-1
              hover:shadow-lg
              hover:shadow-cyan-500/20
            "
          >
            <SiLeetcode />
          </a>

          <a
            href="https://www.codechef.com/users/naveenbisht31"
            target="_blank"
            rel="noreferrer"
            className="
              w-14
              h-14
              rounded-full
              bg-slate-800/80
              border
              border-cyan-400/10
              flex
              items-center
              justify-center
              text-cyan-400
              text-2xl
              transition-all
              duration-300
              hover:border-cyan-400
              hover:-translate-y-1
              hover:shadow-lg
              hover:shadow-cyan-500/20
            "
          >
            <SiCodechef />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
