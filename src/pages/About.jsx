import React, { useState } from "react";
import { motion } from "framer-motion";
import Artificial from "../assets/Artificial.png";
import datascience from "../assets/datascience.png";
import Machine from "../assets/Machine.png";
import Web from "../assets/web.png";

export default function About() {
  const [modal, setModal] = useState(null);

  const description = `Himal Rijal is a web developer specializing in modern, responsive web applications using React, JavaScript, HTML, and CSS. Experienced in building interactive, user-friendly, and performance-focused websites. Skilled in frontend development, component-based design, and state management.

Passionate about learning new technologies, improving user experience, and delivering high-quality solutions. Familiar with React Router, Tailwind CSS, API integration, and version control with Git. Focused on creating clean, maintainable code and websites that are fast, accessible, and visually engaging.`;

  const interests = [
    { name: "Artificial Intelligence", img: Artificial },
    { name: "Data Science", img: datascience },
    { name: "Machine Learning", img: Machine },
    { name: "Web Development", img: Web },
  ];

  const paragraphs = description.split("\n\n");

  return (
    <motion.section
      id="about"
      className="relative px-4 overflow-x-hidden bg-blue-100 pt-4 pb-12" // small gap at top
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1 }}
    >
      <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto">
        {paragraphs.map((para, idx) => (
          <motion.p
            key={idx}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="mb-4 text-gray-800 text-sm sm:text-base md:text-lg lg:text-xl text-center"
          >
            {para}
          </motion.p>
        ))}

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 text-center">
          Interests
        </h2>

        <div className="w-full px-4 sm:px-0">
          <div
            className="grid gap-6 place-items-center"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}
          >
            {interests.map((interest, idx) => (
              <motion.div
                key={interest.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center cursor-pointer w-full max-w-xs"
                onClick={() => setModal(interest)}
              >
                <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-lg">
                  <img
                    src={interest.img}
                    alt={interest.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 flex items-center justify-center rounded-3xl transition-opacity">
                    <p className="text-white font-bold text-lg text-center px-2">
                      {interest.name}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {modal && (
          <div
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            onClick={() => setModal(null)}
          >
            <motion.img
              src={modal.img}
              alt={modal.name}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="max-w-full max-h-full rounded-2xl shadow-2xl"
            />
          </div>
        )}
      </div>
    </motion.section>
  );
}
