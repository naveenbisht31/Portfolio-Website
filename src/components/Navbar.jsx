import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome } from "react-icons/fa";

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      className="
        flex
        items-center
        justify-between
        px-6
        py-4
        sticky
        top-0
        z-[100]
        text-white
        bg-gradient-to-r
        from-[#102040]
        via-[#0b1a3a]
        to-[#091428]
      "
    >
      <div className="text-2xl font-bold">Naveen Bisht</div>

      {isHome ? (
        <button
          className="
            md:hidden
            text-3xl
            transition
          "
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {!menuOpen ? "☰" : "✕"}
        </button>
      ) : (
        <Link
          to="/"
          className="
            md:hidden
            text-3xl
            text-white
            hover:text-cyan-400
            transition
          "
        >
          <FaHome />
        </Link>
      )}

      {isHome ? (
        <div
          className="
            hidden
            md:flex
            gap-6
            text-slate-300
          "
        >
          <Link to="/" className="hover:text-cyan-400">
            Home
          </Link>

          <a href="#skills" className="hover:text-cyan-400">
            Skills
          </a>

          <a href="#experience" className="hover:text-cyan-400">
            Experience
          </a>

          <a href="#projects" className="hover:text-cyan-400">
            Projects
          </a>

          <a href="#certifications" className="hover:text-cyan-400">
            Certifications
          </a>

          <a href="#achievements" className="hover:text-cyan-400">
            Achievements
          </a>

          <a href="#contact" className="hover:text-cyan-400">
            Contact
          </a>
        </div>
      ) : (
        <div
          className="
            hidden
            md:flex
            gap-6
            text-slate-300
          "
        >
          <Link to="/" className="hover:text-cyan-400">
            Home
          </Link>
        </div>
      )}

      {isHome && menuOpen && (
        <div
          className="
            fixed
            top-16
            left-0
            w-full
            h-[calc(100vh-4rem)]
            z-40
            backdrop-blur-xl
          "
        >
          <div
            className="
              flex
              flex-col
              items-center
              justify-center
              h-full
              gap-8
              text-white
              text-2xl
            "
          >
            <Link to="/" onClick={closeMenu} className="hover:text-cyan-400">
              Home
            </Link>

            <a
              href="/#skills"
              onClick={closeMenu}
              className="hover:text-cyan-400"
            >
              Skills
            </a>

            <a
              href="/#experience"
              onClick={closeMenu}
              className="hover:text-cyan-400"
            >
              Experience
            </a>

            <a
              href="/#projects"
              onClick={closeMenu}
              className="hover:text-cyan-400"
            >
              Projects
            </a>

            <a
              href="/#certifications"
              onClick={closeMenu}
              className="hover:text-cyan-400"
            >
              Certifications
            </a>

            <a
              href="/#achievements"
              onClick={closeMenu}
              className="hover:text-cyan-400"
            >
              Achievements
            </a>

            <a
              href="/#contact"
              onClick={closeMenu}
              className="hover:text-cyan-400"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
