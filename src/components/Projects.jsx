import React from "react";
import offline1 from "../assets/servicesimg/offline1.png";
import image7 from "../assets/image7.jpg";
import signage1 from "../assets/signage1.avif";
import image4 from "../assets/image4.jpg";


import { useState } from "react";
import { Link } from "react-router-dom";

const Projects = () => {
  const [cardLength] = useState([
    {
      image: offline1,
      title: "Offline Advertising",
      content:
        "Rental hoardings on city roads, highways, and between cities Unipole and Bipole advertising boards Prime location outdoor advertising",

      link: "/electronicmedia",
    },

    {
      image: image7,
      title: "Flex Printing",
      content:
        "High-quality flex manufacturing Durable and weather-resistant prints Custom-sized flex for various display types",
      link: "/printmedia",
    },
    {
      image: signage1,
      title: "Signage & Name Board",
      content:
        "LED digital boards with lighting 2D and 3D boards with LED letters Custom sign boards and name boards for shops, offices, and institutions",
      link: "/outofhomemedia",
    },
    {
      image: image4,
      title: "Installation & Delivery",
      content:
        "Fast service with on-time delivery provide a Free installation service at client location Complete setup & support.",
      link: "/btlactivities",
    },

  ]);

  return (
    <div className="card-div text-center bg-gray-50 border-t border-gray-200 py-8 px-4 sm:px-6">
      <div className="group text-center py-6 ">
        <h1 className="text-3xl font-medium text-gray-600 group-hover:text-gray-900 transition-colors duration-300 inline-block relative">
          OUR <span className="text-[#2563eb]">SPECIALIZATION</span>
          <span className="absolute left-1/2 bottom-[-10px] h-[2px] w-0 bg-gray-700 group-hover:w-full transition-all duration-300 ease-in-out transform -translate-x-1/2"></span>
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {cardLength.map((card, ind) => {
          return (
            <div
              className="child-div bg-white shadow-md rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              key={ind}
            >
              <div className="imgae-div flex justify-center p-4">
                <img
                  src={card.image}
                  alt=""
                  className="h-48 w-48 object-cover rounded-full border-4 border-white hover:border-[#2563eb] transition-all duration-300"
                />
              </div>

              <div className="content-div p-4 pt-2">
                <h3 className="font-bold text-lg mb-2">{card.title}</h3>
                <p className="text-gray-600 mb-4">{card.content}</p>
                <Link to={card.link}>
                  <button className="bg-[#2563eb] hover:bg-black hover:border-2 hover:border-[#2563eb] cursor-pointer text-white font-medium py-2 px-6 rounded-full transition-colors duration-300">
                    Read More
                  </button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
