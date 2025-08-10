import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import gift from "../assets/dropDownImg/gift.jpg";
import { Link } from "react-router-dom";

const CorporateGift = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="px-4 sm:px-[2vw] md:px-[3vw] lg:px-[4vw] flex-grow">
        <Navbar />

        <main className="max-w-7xl mx-auto py-12">
          {/* Hero Section */}
          <section className="mb-16">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="lg:w-1/2">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Corporate Gift{" "}
                  <span className="text-[#2563eb]">Advertising</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Corporate gift advertising is a marketing strategy where
                  companies distribute branded gifts to clients, employees,
                  partners, and prospects as a way of promoting their brand,
                  strengthening relationships, and increasing brand visibility.
                  These gifts often carry the company’s logo, slogan, or other
                  branding elements, turning them into a subtle yet effective
                  advertising medium.
                </p>
                <div className="bg-[#F8F5ED] p-6 rounded-lg mb-6">
                  <h3 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
                    <svg className="w-6 h-6 text-[#2563eb] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Fast Service & Free Installation
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-[#2563eb] mr-2">•</span>
                      <span className="text-gray-600">Quick Production & Delivery: No delays in getting your ads up and running</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#2563eb] mr-2">•</span>
                      <span className="text-gray-600">Professional Installation: Free installation ensures hassle-free setup</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#2563eb] mr-2">•</span>
                      <span className="text-gray-600">Maintenance Support: Regular checks to keep your ads in top condition</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="lg:w-1/2">
                <img
                  src={gift}
                  alt="Highway hoarding example"
                  className="rounded-xl shadow-2xl object-cover w-full h-96 lg:h-auto"
                />
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mt-16 text-center px-4">
                      <div className="bg-gradient-to-r from-[#2563eb] to-[#2563eb] p-8 md:p-12 rounded-xl text-white">
                        <h2 className="text-3xl font-bold mb-4">Ready to Amplify Your Brand?</h2>
                        <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
                          Our billboard advertising solutions deliver unparalleled visibility for your marketing message.
                        </p>
                        <Link to="/contact">
                          <button className="bg-white hover:bg-gray-100 text-[#2563eb] font-semibold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg">
                            Contact Our Advertising Experts
                          </button>
                        </Link>
                      </div>
                    </section>
        </main>
      <Footer />
      </div>
    </div>
  );
};

export default CorporateGift;
