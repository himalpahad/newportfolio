import React from "react";
import { motion } from "framer-motion";
import frontend from "../assets/frontend.png";
import software from "../assets/software.png";
import webdev from "../assets/webdev.png";

export default function Experience() {
  const experiences = [
    {
      role: "Frontend Engineer",
      company: "Google",
      period: "2023 - Present",
      description:
        "Designed and implemented scalable, responsive web interfaces for Google internal tools and public-facing products using React, TypeScript, and Material-UI. Collaborated closely with UX/UI teams to enhance user experience and accessibility. Optimized performance, ensuring fast loading times and cross-platform compatibility.",
      image: frontend,
    },
    {
      role: "Software Developer",
      company: "Microsoft",
      period: "2021 - 2023",
      description:
        "Developed interactive web applications and dashboards for Microsoft 365 using React, Redux, and Tailwind CSS. Participated in agile development cycles, conducted code reviews, and implemented CI/CD pipelines for faster and reliable deployments. Focused on creating clean, maintainable, and reusable components.",
      image: software,
    },
    {
      role: "Web Development Consultant",
      company: "IBM",
      period: "2020 - 2021",
      description:
        "Worked on client-facing web solutions, providing end-to-end development of responsive web apps with React and Node.js. Improved application performance and scalability while adhering to enterprise-level coding standards. Coordinated with cross-functional teams to deliver high-quality solutions on schedule.",
      image: webdev,
    },
  ];

  return (
    <section className="relative bg-blue-100 pt-8 pb-20 flex flex-col items-center overflow-x-hidden">
      {/* Full-width white gap at top */}
      <div className="w-screen h-8 bg-white mb-4"></div>

      <div className="max-w-4xl w-full space-y-10 px-4 text-gray-800">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ x: idx % 2 === 0 ? -200 : 200, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="bg-white bg-opacity-80 rounded-lg shadow-lg overflow-hidden flex flex-col"
          >
            {/* Hero-style Image */}
            {exp.image && (
              <img
                src={exp.image}
                alt={exp.role}
                className="w-full h-72 sm:h-80 md:h-96 object-cover"
              />
            )}

            {/* Text Content */}
            <div className="p-6 sm:p-8 flex flex-col">
              {/* Role */}
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-center text-gray-900">
                {exp.role}
              </h2>

              {/* Company */}
              {exp.company && (
                <p className="italic mb-2 text-sm sm:text-base text-center text-gray-700">
                  {exp.company}
                </p>
              )}

              {/* Period */}
              <p className="mb-4 text-sm sm:text-base text-center text-gray-600">
                {exp.period}
              </p>

              {/* Description */}
              <p className="text-base sm:text-lg leading-relaxed text-justify text-gray-800">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
