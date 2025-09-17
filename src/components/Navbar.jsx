import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold" style={{ color: "#853c0f" }}>
          Optronix
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            Home
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            Product
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            EMS Facility
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            Fiber Optics
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            Partner
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            Educational
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            About Us
          </li>
        </ul>

        {/* Enquire Button (Desktop) */}
        <div className="hidden md:block">
          <button
            className="px-5 py-2 rounded text-white font-medium transition-transform transform hover:scale-105"
            style={{ backgroundColor: "#853c0f" }}
          >
            Enquire
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white shadow-md transition-all duration-500 overflow-hidden ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-4 p-6 text-gray-700 font-medium">
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            Home
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            Product
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            EMS Facility
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            Fiber Optics
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            Partner
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            Educational
          </li>
          <li className="hover:text-[#853c0f] cursor-pointer transition">
            About Us
          </li>
          <li>
            <button
              className="w-full px-5 py-2 rounded text-white font-medium transition-transform transform hover:scale-105"
              style={{ backgroundColor: "#853c0f" }}
            >
              Enquire
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
