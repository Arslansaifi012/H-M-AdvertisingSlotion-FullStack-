import React from "react";
import { motion } from "framer-motion";
import AboutLogo from "../assets/AboutLogo.png";
import { Link } from "react-router-dom";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const AboutPage = () => {
  return (
    <section className="px-4 md: py-10">
      <div className="group text-center mb-10">
        <h1 className="text-3xl font-medium text-gray-600 group-hover:text-gray-900 transition-colors duration-300 inline-block relative">
          ABOUT <span className="text-[#2563eb]">US</span>
          <span className="absolute left-1/2 bottom-[-10px] h-[2px] w-0 bg-gray-700 group-hover:w-full transition-all duration-300 ease-in-out transform -translate-x-1/2"></span>
        </h1>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* LEFT - Image Section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="bg-white rounded-3xl w-full md:w-1/2 p-5 flex justify-center items-center shadow-[0px_2px_8px_0px_rgba(99,99,99,0.2)] hover:scale-105 transition-transform duration-300"
        >
          <img
            src={AboutLogo}
            alt="Tracking Map"
            className="w-full max-w-[400px]"
          />
        </motion.div>

        {/* RIGHT - Text Section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="w-full md:w-1/2 space-y-4"
        >
          <h1 className="text-black uppercase font-bold text-xl">
            About Our Company
          </h1>
          <p className="text-gray-600 text-justify leading-relaxed">
            Welcome to H&M — where creativity blends seamlessly with strategy to
            deliver advertising that makes a real impact. H&M is known for its
            strong presence in outdoor advertising, offering strategic placement
            and high-impact visuals that help your brand stand out wherever your
            audience goes — whether on the move, at work, or out and about.
            <br />
            <br />
            We specialize in creating unique outdoor campaigns through
            hoardings, billboards, bus shelters, pole kiosks, LED displays, wall
            wraps, and complete transit and retail branding. Every campaign is
            tailored to capture attention and ensure your message leaves a
            lasting impression.
            <br />
            <br />
            What sets us apart is our deep understanding of market behavior, a
            sharp eye for design, and a focus on delivering results. At H&M,
            visibility is just the beginning — we aim to create meaningful
            connections between brands and their audience.
            <br />
            <br />
            H&M — powering brands with outdoor advertising that truly connects.
          </p>

          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#2563eb]  text-white cursor-pointer font-bold py-3 px-6 rounded-md inline-flex items-center gap-2 transition-all"
            >
              Contact With Us <span>→</span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPage;
