import React, { useState } from "react";
import { motion } from "framer-motion";
import javascript from "../assets/javascript.png";
import html from "../assets/html.png";
import python from "../assets/python.png";

const description = `Education Background:

Bachelor's Degree in Computer Science from Brown University.
Completed courses in Web Development, Data Structures, Algorithms, and Database Management.
Skilled in React, JavaScript, HTML, CSS, and responsive web design.
Continuously learning new technologies and best practices to enhance skills and deliver professional projects.`;

export default function Education() {
  const [modal, setModal] = useState(null);
  const lines = description.split("\n");

  const skills = [
    { icon: javascript, title: "JavaScript" },
    { icon: html, title: "HTML" },
    { icon: python, title: "Python" },
  ];

  return (
    <section className="relative bg-blue-100 pt-8 pb-20 flex flex-col items-center overflow-x-hidden">
      {/* Full-width white gap at top */}
      <div className="w-screen h-8 bg-white mb-4"></div>

      <div className="relative z-10 max-w-5xl w-full text-gray-800 px-4">
        {/* Education description */}
        <div className="space-y-4 text-base sm:text-lg md:text-xl leading-relaxed">
          {lines.map((line, idx) => (
            <motion.p
              key={idx}
              initial={{ x: idx % 2 === 0 ? -120 : 120, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              {line || "\u00A0"}
            </motion.p>
          ))}
        </div>

        {/* Skills */}
        <div className="mt-14 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8">
            My Skills
          </h2>

          <div
            className="grid gap-8 place-items-center"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            }}
          >
            {skills.map((skill, idx) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center cursor-pointer w-full max-w-xs"
                onClick={() => setModal(skill)}
              >
                <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-lg">
                  <img
                    src={skill.icon}
                    alt={skill.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-25 opacity-0 hover:opacity-100 flex items-center justify-center rounded-3xl transition-opacity">
                    <p className="text-white font-bold text-lg text-center px-2">
                      {skill.title}
                    </p>
                  </div>
                </div>
                <span className="mt-4 text-lg sm:text-xl font-bold tracking-wide text-gray-900">
                  {skill.title}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setModal(null)}
        >
          <motion.img
            src={modal.icon}
            alt={modal.title}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-full max-h-full rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
