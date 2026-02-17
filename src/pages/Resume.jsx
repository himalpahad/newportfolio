import React from "react";
import { motion } from "framer-motion";

export default function Resume() {
  return (
    <section className="relative bg-blue-100 pt-8 pb-20 flex flex-col items-center overflow-x-hidden">
      {/* Full-width white gap at top */}
      <div className="w-screen h-8 bg-white mb-4"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl w-full px-4 flex flex-col gap-16 text-gray-800"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-2xl sm:text-3xl font-semibold mt-3 drop-shadow-md text-gray-900">
            Web Developer | React JS | Front-End Developer
          </p>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="flex flex-col sm:flex-row justify-between text-lg sm:text-xl drop-shadow-md gap-6 sm:gap-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex flex-col gap-2">
            <p>
              <span className="font-semibold text-gray-900">Email:</span>{" "}
              <span className="text-gray-800">himalrijal@example.com</span>
            </p>
            <p>
              <span className="font-semibold text-gray-900">Phone:</span>{" "}
              <span className="text-gray-800">+977-9863462563</span>
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p>
              <span className="font-semibold text-gray-900">Location:</span>{" "}
              <span className="text-gray-800">Kathmandu, Nepal</span>
            </p>
            <p>
              <span className="font-semibold text-gray-900">Portfolio:</span>{" "}
              <span className="text-gray-800">www.himalrijal.co</span>
            </p>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          className="drop-shadow-md"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-3 text-gray-900">Education</h2>
          <ul className="mt-3 text-xl space-y-2 text-gray-800">
            <li>
              <strong>Bachelor of Computer Science</strong>, Tribhuvan University (2018-2022)
            </li>
            <li>
              <strong>High School Diploma</strong>, Brown University (2016-2018)
            </li>
          </ul>
        </motion.div>

        {/* Skills */}
        <motion.div
          className="drop-shadow-md"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-3 text-gray-900">Skills</h2>
          <p className="text-xl text-gray-800">
            React JS, JavaScript, HTML5, CSS3, Tailwind CSS, Material-UI, Git, API Integration, Responsive Web Design
          </p>
        </motion.div>

        {/* Experience */}
        <motion.div
          className="drop-shadow-md"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <h2 className="text-3xl font-bold mb-3 text-gray-900">Experience</h2>
          <ul className="text-xl space-y-3 text-gray-800">
            <li>
              <strong>Front-End Developer</strong> - ABC Web Solutions (2022-Present)
              <p>Developed responsive web applications using React, integrated APIs, and optimized UI/UX for performance.</p>
            </li>
            <li>
              <strong>Intern - Web Development</strong> - XYZ Tech Lab (2021-2022)
              <p>Assisted in building web projects using HTML, CSS, and JavaScript, and collaborated in team projects.</p>
            </li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}



//to make the main container of the resume section, we write
//<section id="resume"
//className="min-h-screen flex flex-col items-center justify-center text-white px-4 relative py-16
// //<p className=""  </p>
//initial vaneko starting point, animate means sending point, transition vaneko how it moves
//opacity:0 vaneko start invisible, opacity:1 vaneko becomes visible 
//intial vitra x:-100 means starts 100 px left  and animate vitra x:0 means moves to normal position
//x means move left or right, y means move up or down 
//transition vitra duration maa 0.6 means animation last 0.6 seconds
//delay means wait before animating 
//span is used to style small pieces of text, it doesnt start a new line
//Email should be bold, so span lets you do that
//you use span when you want to style a part of sentence without moving to  a next line
