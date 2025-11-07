import React from "react";
import { FaHome, FaProjectDiagram, FaClipboardList, FaPhone } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import myImage from "../../../assets/img1.png"; // Adjust the path to your image

const Box = () => {
  return (
    <div className="p-4 pl-4 mt-4 md:pl-48 md:p-12 md:mt-10">
      <div className="flex flex-col gap-3 md:gap-3">
        {/* First row of containers */}
        <div className="flex flex-col gap-3 md:flex-row md:gap-3">
          {/* First container */}
          <div className="relative w-full md:w-[50%] bg-white rounded-xl shadow-2xl border-3 p-4 md:p-6 flex items-center">
            <div className="flex-1">
              <h1 className="flex items-center mb-2 text-xl font-bold md:text-2xl">
                <FaHome className="mr-2" /> Home
              </h1>
              <p className="mb-6 text-base md:text-lg md:mb-10">
                Open source DK Group operates as an open<br/>
                source platform, fostering collaboration and<br/>
                innovation with its community-focused <br/>
                initiatives.
              </p>
              <NavLink to="/">
                <button className="px-6 py-2 text-white transition-all duration-300 transform border border-gray-300 rounded-lg shadow-2xl md:px-8 md:py-3 bg-gradient-to-r from-yellow-300 to-yellow-600 hover:bg-yellow-800 hover:scale-105">
                  Learn More
                </button>
              </NavLink>
            </div>
            <img
              src={myImage}
              alt="Decorative"
              className="absolute transform -translate-y-1/2 -right-10 md:-right-32 top-28 h-52 md:h-72"
            />
          </div>

          {/* Second container */}
          <div className="relative w-full md:w-[40%] h-64 md:h-80 bg-white rounded-xl shadow-2xl border-3 p-4 md:p-6 flex items-center">
            <div className="flex-1">
              <h1 className="flex items-center mb-2 text-xl font-bold md:text-2xl">
                <FaProjectDiagram className="mr-2" /> Projects
              </h1>
              <p className="mb-6 text-base md:text-lg md:mb-10">
                Open source DK Group operates as<br/>
                an open-source platform, fostering <br/>
                collaboration and innovation with<br/>
                community-focused initiatives.
              </p>
              <NavLink to="/projects">
                <button className="px-6 py-2 text-white transition-all duration-300 transform border border-gray-300 rounded-lg shadow-2xl md:px-8 md:py-3 bg-gradient-to-r from-yellow-300 to-yellow-600 hover:bg-yellow-800 hover:scale-105">
                  Learn More
                </button>
              </NavLink>
            </div>
            <img
              src={myImage}
              alt="Decorative"
              className="absolute transform -translate-y-1/2 -right-1 md:-right-32 top-28 h-52 md:h-72"
            />
          </div>
        </div>

        {/* Second row of containers */}
        <div className="flex flex-col gap-3 md:flex-row md:gap-3">
          {/* Third container */}
          <div className="relative w-full md:w-[40%] h-64 md:h-80 bg-white rounded-xl shadow-2xl border-3 p-4 md:p-6 flex items-center">
            <div className="flex-1">
              <h1 className="flex items-center mb-2 text-xl font-bold md:text-2xl">
                <FaClipboardList className="mr-2" /> Plans
              </h1>
              <p className="mb-6 text-base md:text-lg md:mb-10">
                Open source DK Group operates as an open-source platform, fostering collaboration and innovation with its community-focused initiatives.
              </p>
              <NavLink  to="/plan">
                <button className="px-6 py-2 text-white transition-all duration-300 transform border border-gray-300 rounded-lg shadow-2xl md:px-8 md:py-3 bg-gradient-to-r from-yellow-300 to-yellow-600 hover:bg-yellow-800 hover:scale-105">
                  Learn More
                </button>
              </NavLink>
            </div>
          </div>

          {/* Fourth container */}
          <div className="relative w-full md:w-[50%] h-64 md:h-80 bg-white rounded-xl shadow-2xl border-3 p-4 md:p-6 flex items-center">
            <div className="flex-1">
              <h1 className="flex items-center mb-2 text-xl font-bold md:text-2xl">
                <FaPhone className="mr-2" /> Contact Us
              </h1>
              <p className="mb-6 text-base md:text-lg md:mb-10">
                Open source DK Group operates as an open-source platform,<br/> fostering collaboration and innovation with its community-focused initiatives.
              </p>
              <NavLink to="/contact">
                <button className="px-6 py-2 text-white transition-all duration-300 transform border border-gray-300 rounded-lg shadow-2xl md:px-8 md:py-3 bg-gradient-to-r from-yellow-300 to-yellow-600 hover:bg-yellow-800 hover:scale-105">
                  Learn More
                </button>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Box;


