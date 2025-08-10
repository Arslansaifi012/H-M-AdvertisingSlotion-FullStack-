import React from "react";
import video12 from "../assets/Main_Video/video12.mp4";
import { Link } from "react-router-dom";

const Banner = () => {
  return (
    <div className="flex flex-col sm:flex-row border border-gray-400 text-center">
      <div className="w-full sm:w-1/2 flex items-center justify-center p-5 sm:p-12">
        <div className="text-[#414141] max-w-md space-y-8">
          <div className="flex items-center gap-4">
            <p className="font-medium text-sm md:text-base w-full text-gray-600">
              FROM SILENT STREETS TO VIRAL BILLBOARDS WE AMPLIFY YOUR VOICE!
            </p>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl text-center font-italic w-full text-[#2563eb]">
            H&M Advertising Solutions
          </h1>

          <div className="pt-4 border-t border-gray-200">
            <p className="font-medium text-xs md:text-sm tracking-wider text-gray-500 uppercase mb-2">
              Our Advertising Solutions
            </p>
            <div className="flex items-start gap-6">
              <div className="bg-white py-6 px-4 border border-[#2563eb] rounded-lg w-full mt-2 ">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="flex-1 text-center border-b md:border-b-0 md:border-r border-gray-600 pb-3 md:pb-0 md:pr-6 w-full">
                    <span className="text-black font-medium text-sm md:text-base tracking-wide">
                      Custom Branding Solutions Across India
                    </span>
                  </div>
                  <div className="flex-1 text-center border-b md:border-b-0 md:border-r border-gray-600 pb-3 md:pb-0 md:px-6 w-full">
                    <span className="text-black font-medium text-sm md:text-base tracking-wide">
                      Corporate Gifting & Promotional Campaigns
                    </span>
                  </div>
                  <div className="flex-1 text-center pt-3 md:pt-0 md:pl-6 w-full">
                    <span className="text-black font-medium text-sm md:text-base tracking-wide">
                      Hoardings LED Boards Flex Boards
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Link to="/contact">
            <button
              className="cursor-pointer px-8 py-3 bg-[#2563eb]  text-white font-medium text-sm md:text-base rounded-full
                  hover:bg-black hover:border-[#2563eb] hover:border-3 transition-colors duration-200"
            >
              CONTACT US →
            </button>
          </Link>
        </div>
      </div>

      <div className="w-full sm:w-1/2">
        <video
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={video12} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
};

export default Banner;
