// Project.js
import React from "react";
import { motion } from "framer-motion";
import travel from "../assets/travel.png";
import education from "../assets/edu.png";
import movie from "../assets/movie.png";
import ecommerce from "../assets/ecommerce.png";

export default function Project() {
  const projects = [
    {
      title: "Travel Blog",
      description:
        "A responsive travel blog website built with React, showcasing travel destinations, tips, and experiences. Includes interactive features like image galleries, comments, and search functionality.",
      image: travel,
    },
    {
      title: "Movie Recommendation System",
      description:
        "A movie recommendation web application using React and a third-party API to suggest movies based on user preferences. Features include search, ratings, and watchlist functionality.",
      image: movie,
    },
    {
      title: "Education Consultancy",
      description:
        "A web platform for education consultancy services, providing information about courses, universities, and guidance for students. Built with React and includes contact forms and resource sections.",
      image: education,
    },
    {
      title: "E-Commerce App",
      description:
        "A full-featured e-commerce web application built with React and Firebase, featuring product listing, shopping cart, user authentication, and payment integration. Focused on smooth UX and responsive design.",
      image: ecommerce,
    },
  ];

  return (
    <section className="relative bg-blue-100 pt-8 pb-16">
      {/* Full-width white gap */}
      <div className="w-screen h-8 bg-white mb-4"></div>

      <div className="max-w-6xl mx-auto px-4 grid gap-6 grid-cols-1 md:grid-cols-2">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ x: idx % 2 === 0 ? -200 : 200, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="p-4 bg-white bg-opacity-80 rounded shadow-lg"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 sm:h-72 md:h-80 object-cover rounded mb-4"
            />
            <h2 className="text-gray-900 text-xl sm:text-2xl md:text-3xl font-semibold mb-2">
              {project.title}
            </h2>
            <p className="text-gray-800 text-sm sm:text-base md:text-lg">
              {project.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}





//const projects=[]  creates an array named project and stores its information
//we use array because we want to repeat the same ui for many projects
//max-auto means centre horizontally
//grid-col-1 means 1 column on mobile 
// to loop through each projects in the map we write 
//{projects.map((project,idx)=>}
//target="_blank" open in new tab
