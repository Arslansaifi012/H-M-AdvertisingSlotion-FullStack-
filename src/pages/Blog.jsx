import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import coming from "../assets/coming.png";

const Blog = () => {
  return (
    <div className="px-4 sm:px-[2vw] md:px-[3vw] lg:px-[4vw]">
      <Navbar></Navbar>
      <div className="flex justify-center p-10">
        {" "}
        <img src={coming} className="w-1/2" alt="" />
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Blog;
