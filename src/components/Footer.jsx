import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-blue-100 pt-8">
      {/* Full-width white gap at top */}
      <div className="w-screen h-8 bg-white mb-4"></div>

      {/* Footer box */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="relative bg-white/10 backdrop-blur-md border-t border-white/20"
      >
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col items-center gap-4">

          {/* Social Icons */}
          <div className="flex gap-6 text-2xl text-gray-800">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-600 transition transform hover:scale-110"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition transform hover:scale-110"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition transform hover:scale-110"
            >
              <FaTwitter />
            </a>
          </div>

          {/* Navigation Links */}
          <div className="flex gap-8 text-sm font-semibold text-gray-800 tracking-wide">
            <a href="#home" className="hover:text-cyan-600 transition">
              HOME
            </a>
            <a href="#project" className="hover:text-cyan-600 transition">
              PROJECTS
            </a>
            <a href="#contact" className="hover:text-cyan-600 transition">
              CONTACT
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-gray-700 text-center">
            © {new Date().getFullYear()} Himal Rijal. All rights reserved.
          </p>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-xs font-semibold text-gray-800 hover:text-cyan-600 transition"
          >
            <FaArrowUp />
            TOP
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
