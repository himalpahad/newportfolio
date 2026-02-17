import React from "react";
import { IoLocationSharp } from "react-icons/io5";
import { IoIosCall } from "react-icons/io";
import { FaGoogle, FaShareAlt, FaLinkedin } from "react-icons/fa";
import { AiFillGithub } from "react-icons/ai";
import { TfiEmail } from "react-icons/tfi";

const Contact = () => {
  return (
    <section className="relative bg-blue-100 pt-8 pb-20 flex flex-col items-center overflow-x-hidden">
      {/* Full-width white gap at top */}
      <div className="w-screen h-8 bg-white mb-4"></div>

      <div className="text-gray-800 md:mx-20 w-full max-w-6xl px-4">
        {/* Centered Heading */}
        <h1 className="text-3xl font-semibold text-center mb-12">
          Contact Me
        </h1>

        <div className="w-[85%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">

            {/* Address */}
            <div className="bg-white bg-opacity-80 rounded-lg hover:scale-105 transition-transform duration-300">
              <div className="flex gap-6 m-6">
                <IoLocationSharp size={50} className="bg-gray-300 rounded-full p-2 text-gray-800" />
                <div>
                  <h1 className="text-xl md:text-2xl font-bold text-gray-900">Address</h1>
                  <p className="text-sm md:text-lg text-gray-700">Hamburg</p>
                  <p className="text-sm md:text-lg text-gray-700">Christchurch</p>
                </div>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="bg-white bg-opacity-80 rounded-lg hover:scale-105 transition-transform duration-300">
              <div className="flex gap-6 m-6">
                <div className="bg-gray-300 w-12 h-12 flex items-center justify-center rounded-full text-gray-800">
                  <FaShareAlt size={30} />
                </div>
                <div>
                  <h1 className="text-xl md:text-2xl font-bold text-gray-900">Social Profiles</h1>
                  <div className="flex mt-4 gap-4 text-gray-800">
                    <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                      <FaLinkedin size={30} />
                    </a>
                    <a href="https://www.github.com/aashishkun12" target="_blank" rel="noopener noreferrer">
                      <AiFillGithub size={30} />
                    </a>
                    <a href="https://www.google.com" target="_blank" rel="noopener noreferrer">
                      <FaGoogle size={30} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white bg-opacity-80 rounded-lg hover:scale-105 transition-transform duration-300">
              <div className="flex gap-6 m-6">
                <div className="bg-gray-300 w-12 h-12 flex items-center justify-center rounded-full text-gray-800">
                  <TfiEmail size={30} />
                </div>
                <div>
                  <h1 className="text-xl md:text-2xl font-bold text-gray-900">Email</h1>
                  <p className="text-sm md:text-lg break-all text-gray-700">himalrijl@gmail.com</p>
                  <p className="text-sm md:text-lg break-all text-gray-700">redrivercries@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white bg-opacity-80 rounded-lg hover:scale-105 transition-transform duration-300">
              <div className="flex gap-6 m-6">
                <IoIosCall size={50} className="bg-gray-300 rounded-full p-2 text-gray-800" />
                <div>
                  <h1 className="text-xl md:text-2xl font-bold text-gray-900">Contact</h1>
                  <p className="text-sm md:text-lg text-gray-700">+977-9863462563</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
