import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AboutPage from "../components/AboutPage";
import Why from "./Why";

const About = () => {
  return (
    <div className="px-4 sm:px-[2vw] md:px-[3vw] lg:px-[4vw]">
      <Navbar></Navbar>
      <AboutPage></AboutPage>
      <Why></Why>
      <Footer></Footer>
    </div>
  );
};

export default About;
