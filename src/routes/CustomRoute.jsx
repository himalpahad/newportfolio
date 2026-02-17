import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Project from "../pages/Project"; 
import Education from "../pages/Education"
import Experience from "../pages/Experience"
import Resume from "../pages/Resume";
import Services from "../pages/Services"
import Contact from "../pages/Contact";
import Footer from "../pages/Footer"

const CustomRoute = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} /> 
        <Route path="/education" element={<Education/>}/>
        <Route path ="/experience" element={<Experience/>}/>
        <Route path="/resume" element={<Resume/>}/>
        <Route path ="/services" element= {<Services/>}/>
         <Route path="/contact" element={<Contact />} />
         <Route path="/footer" element={<Footer/>}/>
      </Routes>
    </div>
  );
};

export default CustomRoute;


//custome routes decides which pages to show for each url