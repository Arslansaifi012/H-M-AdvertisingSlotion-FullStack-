import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import projectElectronic from "../assets/project3.png"; // ELECTRONIC MEDIA
import projectPrint from "../assets/project2.png"; // PRINT MEDIA
import projectOoh from "../assets/project1.png"; // OUT‑OF‑HOME
import { motion } from "framer-motion";

const cards = [
  { title: "ELECTRONIC MEDIA", img: projectElectronic },
  { title: "PRINT MEDIA", img: projectPrint },
  { title: "OUT-OF-HOME (OOH)", img: projectOoh },
];

const hoverAnim = {
  rest: { scale: 1, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" },
  hover: { scale: 1.04, boxShadow: "0 8px 24px rgba(0,0,0,0.2)" },
};

export default function Project() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col px-4 sm:px-[2vw] md:px-[3vw] lg:px-[4vw]">
      <Navbar />

      <div className="group text-center  py-8">
        <h1 className="text-3xl font-medium text-gray-600 group-hover:text-gray-900 transition-colors duration-300 inline-block relative">
          Our Work at a <span className="text-[#2563eb]">Glance</span>
          <span className="absolute left-1/2 bottom-[-10px] h-[2px] w-0 bg-gray-700 group-hover:w-full transition-all duration-300 ease-in-out transform -translate-x-1/2"></span>
        </h1>
      </div>

      <section className="flex flex-wrap justify-center gap-10  pb-16">
        {cards.map(({ title, img }, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-xl shadow-lg w-[300px] md:w-[340px] p-4 flex flex-col items-center text-center"
            initial="rest"
            whileHover="hover"
            variants={hoverAnim}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-[#2563eb] text-lg font-semibold uppercase tracking-wide mb-4">
              {title}
            </h2>

            <div className="w-full h-[240px] flex justify-center items-center overflow-hidden rounded-md">
              <motion.img
                src={img}
                alt={title}
                className="max-h-full max-w-full object-contain"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </motion.div>
        ))}

        {cards.map(({ title, img }, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-xl shadow-lg w-[300px] md:w-[340px] p-4 flex flex-col items-center text-center"
            initial="rest"
            whileHover="hover"
            variants={hoverAnim}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-[#2563eb] text-lg font-semibold uppercase tracking-wide mb-4">
              {title}
            </h2>

            <div className="w-full h-[240px] flex justify-center items-center overflow-hidden rounded-md">
              <motion.img
                src={img}
                alt={title}
                className="max-h-full max-w-full object-contain"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </motion.div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
