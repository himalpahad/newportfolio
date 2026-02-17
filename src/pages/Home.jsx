import React from "react";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import About from "./About";
import Project from "./Project";
import Education from "./Education";
import Experience from "./Experience";
import Resume from "./Resume";
import Contact from "./Contact";

import man from "../assets/man.png";

export default function Home() {
  const description = `Hello! I am Himal Rijal, a passionate web developer specializing in creating modern, responsive, and interactive web applications using React, JavaScript, HTML, and CSS.

I have experience building dynamic websites, integrating APIs, and working with modern tools and frameworks like React Router, Tailwind CSS, and Material-UI.

I love problem-solving and building scalable solutions. I have worked on projects that involve state management, component-based architecture, API integrations, and responsive UI design.

Continuous learning and exploring new technologies is my passion. I am always seeking innovative ways to improve my skills and create impactful web solutions that solve real-world problems.

When I am not coding, I enjoy exploring AI and machine learning, keeping up with tech trends, and experimenting with creative web design ideas.

My mission is to deliver high-quality projects while pushing the boundaries of web development, staying curious, and making a positive impact through technology.`;

  const paragraphs = description.split("\n\n");

  return (
    <div className="overflow-x-hidden bg-blue-100">
      <Navbar />

      {/* HOME SECTION */}
      <section
        id="home"
        className="min-h-screen px-4 pt-28 pb-8 flex flex-col items-center justify-center"
      >
        <motion.img
          src={man}
          alt="Profile"
          className="w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-full object-cover shadow-2xl mb-6"
          initial={{ scale: 0.6 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
        />

        <motion.h1
          className="text-gray-900 text-4xl md:text-5xl font-bold mb-4"
          initial={{ x: -200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Himal Rijal
        </motion.h1>

        <motion.div
          className="text-gray-800 text-base sm:text-lg md:text-xl leading-relaxed text-center max-w-4xl"
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {paragraphs.map((para, idx) => (
            <p key={idx} className="mb-4">
              {para}
            </p>
          ))}
        </motion.div>
      </section>

      {/* Slightly bigger white gap before About */}
      <div className="w-full h-8 bg-white"></div>

      {/* ABOUT SECTION */}
      <About />

      {/* PROJECT SECTION */}
      <section id="project" className="overflow-hidden w-full pt-28 pb-12">
        <Project />
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="overflow-hidden w-full pt-28 pb-12">
        <Education />
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="overflow-hidden w-full pt-28 pb-12">
        <Experience />
      </section>

      {/* RESUME SECTION */}
      <section id="resume" className="overflow-hidden w-full pt-28 pb-12">
        <Resume />
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="overflow-hidden w-full pt-28 pb-12">
        <Contact />
      </section>

      <Footer />
    </div>
  );
}
