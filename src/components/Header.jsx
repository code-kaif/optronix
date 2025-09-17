import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

const Header = () => {
  return (
    <header className="bg-[#853c0f] text-white px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] py-3">
      <div className="flex flex-wrap justify-between items-center gap-y-2">
        {/* Left Side */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm">
          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-white" />
            <span className="break-all">+91-9811308000</span>
          </div>
          <div className="flex items-center gap-2">
            <FaEnvelope className="text-white" />
            <span className="break-all">info@optronix.in</span>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4 sm:gap-6 text-lg">
          <a href="#" className="hover:text-blue-500">
            <FaFacebookF />
          </a>
          <a href="#" className="hover:text-sky-400">
            <FaTwitter />
          </a>
          <a href="#" className="hover:text-pink-500">
            <FaInstagram />
          </a>
          <a href="#" className="hover:text-green-500">
            <FaWhatsapp />
          </a>
          <a href="#" className="hover:text-red-500">
            <FaYoutube />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
