import React from "react";
import { assets } from "../assets/assets";
import { IoCallOutline } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700 py-8">
      <div className="flex flex-col sm:grid sm:grid-cols-[4fr_1fr_1fr] gap-8 container mx-auto px-4 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={assets.logo} className="w-20" alt="company logo" />
            <p className="font-serif text-xl italic text-[#2563eb]">
              H&M Advertising Solutions
            </p>
          </div>
          <p className="w-full md:w-2/3 flex items-start gap-2 mb-4 text-lg">
            <FaLocationDot className="mt-1 flex-shrink-0" />
            Near Fuel Pump, Bharat Petroleum Pump, Mohalla Maqbara, Najibabad,
            District Bijnor, U.P.
          </p>
        </div>

        <div>
          <p className="text-lg font-semibold mb-4">COMPANY</p>
          <ul className="flex flex-col  text-gray-600">
            <li className="hover:text-[#2563eb] text-lg cursor-pointer transition">
              Services
            </li>
            <Link to="/project">
              <li className="hover:text-[#2563eb] text-lg cursor-pointer transition">
                Project
              </li>
            </Link>
            <Link to="/about">
              {" "}
              <li className="hover:text-[#2563eb] text-lg cursor-pointer transition">
                About Us
              </li>
            </Link>
            <Link to="/blog">
              {" "}
              <li className="hover:text-[#2563eb] text-lg cursor-pointer transition">
                Blog
              </li>
            </Link>
            <Link to="/contact">
              {" "}
              <li className="hover:text-[#2563eb] text-lg cursor-pointer transition">
                Contact
              </li>
            </Link>
          </ul>
        </div>

        <div>
          <p className="text-lg font-semibold mb-4">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="flex items-center hover:text-[#2563eb] cursor-pointer transition text-lg">
              <IoCallOutline className="mr-2" /> +91-78953-47401
            </li>
            <li className="flex items-center text-lg hover:text-[#2563eb] cursor-pointer transition">
              <MdEmail className="mr-2" />hnmadvertisingsolution@proton.me
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <hr className="border-t border-gray-200" />
        <p className="py-2 text-md text-center text-gray-500">
          Copyright © 2025 H&M Advertising Solutions - All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
