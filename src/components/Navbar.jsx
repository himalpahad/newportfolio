import React, { useState } from "react";
import { RiMenuFill, RiCloseFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

export default function Navbar({ setActiveSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick = (section) => {
    setActiveSection(section);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn"); // clear login
    localStorage.removeItem("currentUser"); // optional
    navigate("/login"); // redirect to login
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-gray-900 bg-opacity-70 backdrop-blur">
      <div className="w-[90%] mx-auto flex justify-between h-20 items-center">
        <h1 className="text-xl font-bold text-white">My Portfolio</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center">
          <a href="#home" onClick={() => handleNavClick("home")} className="mx-4 text-white font-semibold">Home</a>
          <a href="#about" onClick={() => handleNavClick("about")} className="mx-4 text-white font-semibold">About</a>
          <a href="#project" onClick={() => handleNavClick("project")} className="mx-4 text-white font-semibold">Project</a>
          <a href="#education" onClick={() => handleNavClick("education")} className="mx-4 text-white font-semibold">Education</a>
          <a href="#experience" onClick={() => handleNavClick("experience")} className="mx-4 text-white font-semibold">Experience</a>
          <a href="#resume" onClick={() => handleNavClick("resume")} className="mx-4 text-white font-semibold">Resume</a>
          <a href="#contact" onClick={() => handleNavClick("contact")} className="mx-4 text-white font-semibold">Contact</a>

          {/* GET IN TOUCH Button */}
          <a href="#contact" className="ml-4 px-5 py-2 bg-lime-400 rounded-2xl text-gray-800 font-semibold">GET IN TOUCH</a>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="ml-4 px-5 py-2 bg-red-600 rounded-2xl text-white font-semibold hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          {menuOpen ? (
            <RiCloseFill className="text-white text-3xl cursor-pointer" onClick={() => setMenuOpen(false)} />
          ) : (
            <RiMenuFill className="text-white text-3xl cursor-pointer" onClick={() => setMenuOpen(true)} />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-900 bg-opacity-80">
          <div className="flex flex-col items-start px-6 py-4">
            <a href="#home" onClick={() => handleNavClick("home")} className="py-2 text-white font-semibold w-full">Home</a>
            <a href="#about" onClick={() => handleNavClick("about")} className="py-2 text-white font-semibold w-full">About</a>
            <a href="#project" onClick={() => handleNavClick("project")} className="py-2 text-white font-semibold w-full">Project</a>
            <a href="#education" onClick={() => handleNavClick("education")} className="py-2 text-white font-semibold w-full">Education</a>
            <a href="#experience" onClick={() => handleNavClick("experience")} className="py-2 text-white font-semibold w-full">Experience</a>
            <a href="#resume" onClick={() => handleNavClick("resume")} className="py-2 text-white font-semibold w-full">Resume</a>
            <a href="#contact" onClick={() => handleNavClick("contact")} className="py-2 text-white font-semibold w-full">Contact</a>

            {/* GET IN TOUCH */}
            <a href="#contact" className="mt-4 px-5 py-2 bg-lime-400 rounded-2xl text-gray-800 font-semibold">GET IN TOUCH</a>

            {/* Logout for mobile */}
            <button
              onClick={handleLogout}
              className="mt-4 px-5 py-2 bg-red-600 rounded-2xl text-white font-semibold hover:bg-red-700 w-full"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}


//usestate lets your component remembers data
//RiMenuFill means hamburger menu
//RiCloseFill means close icon
//menuOpen means current value
//setmenuOpen means change current value 
//setmenuOpen(false) means closes mobile menu after opening
//href='#home' means scroll to section , onClick means calls function
