import React, { useState } from "react";
import { assets } from "../assets/assets";
import { SiGmail } from "react-icons/si";
import { IoCallOutline } from "react-icons/io5";
import { FaTimes, FaBars } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navItems = ["SERVICES", "PROJECT", "ABOUT US", "BLOG", "CONTACT"];
  const link = ["/services", "/project", "/about", "/blog", "/contact"];
  const link2 = [
    "/billboard",
    "/inshopbranding",
    "/unipoles",
    "/highwayhoarding",
    "/dhabaadvertising",
    "/wallwrapping",
    "/corporategift",
    "/signboard",
  ];

  const serviceItems = [
    "BillBoard Advertising",
    "In-Shop Branding Advertising",
    "Uni-Poles Advertising",
    "Highway Hoarding Advertising",
    "Dhaba Advertising",
    "Wall Wrapping Advertising",
    "Corporate Gift Advertising",
    "Sign Boards",
  ];

  const contactInfo = {
    email: "hnmadvertisingsolution@proton.me",
    phone: "+91-863-005-6200",
 
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleDropdown = (item) =>
    setActiveDropdown(activeDropdown === item ? null : item);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    show: { y: 0, opacity: 1 },
  };

  const dropdownVariants = {
    hidden: { opacity: 0, height: 0, transition: { duration: 0.3 } },
    show: { opacity: 1, height: "auto", transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      className="sticky top-0 z-50 bg-gray-50 backdrop-blur-md shadow-md"
      initial={{ y: 2 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="container ">
        {/* ---------------------------------------------------------------- */}
        {/* Top bar: logo | nav | contact | burger */}
        {/* ---------------------------------------------------------------- */}
        <div className="flex items-center justify-between  p-1">
          {/* Logo */}
          <NavLink to="/">
            <motion.img
              src={assets.logo}
              className="w-16"
              alt="Logo"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            />
          </NavLink>

          {/* ---------------- Desktop nav (centered) ---------------- */}
          <div className="hidden md:flex flex-1 justify-center">
            <motion.ul
              className="flex text-lg"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {navItems.map((item, index) => (
                <motion.li
                  key={index}
                  className="relative group"
                  variants={itemVariants}
                >
                  {/* ----------- SERVICES button (with dropdown) ----------- */}
                  {item === "SERVICES" ? (
                    <motion.button
                      className="py-2 px-4 font-bold text-gray-800 cursor-pointer hover:text-[#2563eb] transition-colors duration-300"
                      onClick={() => toggleDropdown(item)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {item}
                      <motion.span
                        className="ml-1 inline-block"
                        animate={{ rotate: activeDropdown === item ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        ▼
                      </motion.span>
                    </motion.button>
                  ) : (
                    /* ------------- Regular nav links ------------- */
                    <Link
                      to={link[index]}
                      className="py-2 px-4 font-bold text-gray-800 hover:text-[#2563eb] transition-colors duration-300 block"
                    >
                      {item}
                    </Link>
                  )}

                  {/* ----------------- Desktop Services dropdown ----------------- */}
                  {item === "SERVICES" && (
                    <AnimatePresence>
                      {activeDropdown === item && (
                        <motion.div
                          className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-64 bg-white shadow-lg rounded-md py-2 z-50"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 20,
                          }}
                        >
                          {serviceItems.map((service, i) => (
                            <motion.div
                              key={i}
                              whileHover={{ x: 5 }}
                              transition={{ type: "spring", stiffness: 400 }}
                            >
                              <Link
                                to={link2[i]}
                                onClick={() => setActiveDropdown(null)}
                                className="block px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors duration-200 hover:pl-6"
                              >
                                {service}
                              </Link>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* ---------------- Contact info (desktop) ---------------- */}
          <motion.div
            className="hidden md:flex items-center space-x-6 px-2 "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-2 text-gray-700 hover:text-[#2563eb] transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <SiGmail className="text-lg" />
              <span className="text-md">{contactInfo.email}</span>
            </motion.a>

            <motion.a
              href={`tel:${contactInfo.phone.replace(/-/g, "")}`}
              className="flex items-center gap-2  text-gray-700 hover:text-[#2563eb] transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <IoCallOutline className="text-lg" />
              <span className="text-md">{contactInfo.phone}</span>
            </motion.a>
          </motion.div>

          {/* ---------------- Burger (mobile) ---------------- */}
          <motion.button
            className="md:hidden text-gray-800 focus:outline-none"
            onClick={toggleMenu}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </motion.button>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Mobile drawer */}
        {/* ---------------------------------------------------------------- */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden bg-white py-4 px-4 shadow-lg rounded-b-lg"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.ul className="space-y-3">
                {navItems.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {/* ---------- SERVICES (mobile) ---------- */}
                    {item === "SERVICES" ? (
                      <>
                        <motion.button
                          className="w-full text-left py-2 px-3 font-bold text-gray-800 hover:bg-gray-100 rounded transition-colors duration-300 flex justify-between items-center"
                          onClick={() => toggleDropdown(item)}
                          whileHover={{ x: 5 }}
                        >
                          {item}
                          <motion.span
                            animate={{
                              rotate: activeDropdown === item ? 180 : 0,
                            }}
                            transition={{ duration: 0.2 }}
                          >
                            ▼
                          </motion.span>
                        </motion.button>

                        <AnimatePresence>
                          {activeDropdown === item && (
                            <motion.div
                              className="pl-4 mt-1 space-y-2"
                              variants={dropdownVariants}
                              initial="hidden"
                              animate="show"
                              exit="hidden"
                            >
                              {serviceItems.map((service, i) => (
                                <motion.div
                                  key={i}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.05 }}
                                >
                                  <Link
                                    to={link2[i]}
                                    onClick={() => {
                                      setIsMenuOpen(false);
                                      setActiveDropdown(null);
                                    }}
                                    className="block px-3 py-2 hover:bg-gray-100 rounded cursor-pointer transition-colors duration-200"
                                  >
                                    {service}
                                  </Link>
                                </motion.div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      /* ---------- Regular nav links (mobile) ---------- */
                      <Link
                        to={link[index]}
                        onClick={() => setIsMenuOpen(false)}
                        className="w-full text-left py-2 px-3 font-bold text-gray-800 hover:bg-gray-100 rounded transition-colors duration-300 block"
                      >
                        {item}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </motion.ul>

              {/* ---------------- Contact info (mobile) ---------------- */}
              <motion.div
                className="mt-4 pt-4 border-t border-gray-200 space-y-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: navItems.length * 0.1 + 0.2 }}
              >
                <motion.a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-2 text-gray-700 hover:text-[#2563eb] transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <SiGmail />
                  <span>{contactInfo.email}</span>
                </motion.a>

                <motion.a
                  href={`tel:${contactInfo.phone.replace(/-/g, "")}`}
                  className="flex items-center gap-2 text-gray-700 hover:text-[#2563eb] transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <IoCallOutline />
                  <span>{contactInfo.phone}</span>
                </motion.a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Navbar;
