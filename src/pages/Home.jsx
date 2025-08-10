import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Footer from "../components/Footer";
import Projects from "../components/Projects";
import CardSwiper from "../components/CardSwiper";
import Testimonials from "../components/Testimonials";
import Clients from "../components/Clients";
import Scrolling from "../components/Scrolling";

const Home = () => {
  return (
    <div className="px-4 sm:px-[2vw] md:px-[3vw] lg:px-[4vw]">
      <Navbar></Navbar>
      <Banner></Banner>
      <Projects></Projects>
      <CardSwiper></CardSwiper>
      <Testimonials></Testimonials>
      <Clients></Clients>
      <Scrolling></Scrolling>
      <Footer></Footer>
    </div>
  );
};

export default Home;
