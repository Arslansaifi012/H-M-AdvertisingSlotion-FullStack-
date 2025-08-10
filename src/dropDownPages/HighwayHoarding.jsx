import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import highway from "../assets/dropDownImg/highway.jpg";
import { Link } from "react-router-dom";

const HighwayHoarding = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">#2563eb
      <div className="px-4 sm:px-6 lg:px-8 flex-grow">
        <Navbar />

        <main className="max-w-7xl mx-auto py-8 md:py-12">
          {/* Hero Section */}
          <section className="mb-12 md:mb-16">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
              <div className="lg:w-1/2">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
                  Highway <span className="text-[#2563eb]">Hoarding</span> Advertising
                </h1>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Rental hoardings between cities, roads & highways provide unmatched visibility for your brand.
                </p>
                
                <div className="space-y-4 mb-6">
                  <div className="bg-white p-5 rounded-lg shadow-md border-l-4 border-[#2563eb] hover:shadow-lg transition-shadow">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2 flex items-center">
                      <svg className="w-5 h-5 text-[#2563eb] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Inter-City Hoardings
                    </h3>
                    <p className="text-gray-600">
                      Large billboards placed on highways connecting major cities, capturing the attention of travelers.
                    </p>
                  </div>
                  
                  <div className="bg-white p-5 rounded-lg shadow-md border-l-4 border-[#2563eb] hover:shadow-lg transition-shadow">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2 flex items-center">
                      <svg className="w-5 h-5 text-[#2563eb] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Roadside Banners
                    </h3>
                    <p className="text-gray-600">
                      Positioned at busy intersections and main roads for local brand awareness.
                    </p>
                  </div>
                  
                  <div className="bg-white p-5 rounded-lg shadow-md border-l-4 border-[#2563eb] hover:shadow-lg transition-shadow">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2 flex items-center">
                      <svg className="w-5 h-5 text-[#2563eb] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Highway Unipoles & Bipoles
                    </h3>
                    <p className="text-gray-600">
                      Tall, standalone structures that dominate the skyline, perfect for long-distance visibility.
                    </p>
                  </div>
                </div>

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
              
              <div className="lg:w-1/2 w-full">
                <img
                  src={highway}
                  alt="Highway hoarding example"
                  className="rounded-xl shadow-2xl object-cover w-full h-auto max-h-[600px]"
                />
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="mb-16 bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-[#2563eb]">
              Why Choose <span className="text-[#2563eb]">Highway Hoardings?</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 flex items-center">
                  <svg className="w-6 h-6 mr-3 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Maximum Exposure
                </h3>
                <p className="text-gray-600">
                  Reach thousands of daily commuters with strategic highway placements.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 flex items-center">
                  <svg className="w-6 h-6 mr-3 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  24/7 Visibility
                </h3>
                <p className="text-gray-600">
                  Your message is displayed around the clock, day and night.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 flex items-center">
                  <svg className="w-6 h-6 mr-3 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  High Impact
                </h3>
                <p className="text-gray-600">
                  Large formats create lasting impressions on travelers.
                </p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mt-12 md:mt-16 text-center px-4">
            <div className="bg-gradient-to-r from-[#2563eb] to-[#2563eb] p-8 md:p-10 rounded-xl shadow-lg">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to Amplify Your Brand's Visibility?
              </h2>
              <p className="text-white text-opacity-90 text-lg mb-6 max-w-2xl mx-auto">
                Our highway hoarding solutions deliver unparalleled exposure for your marketing message.
              </p>
              <Link to="/contact">
                <button className="bg-white hover:bg-gray-100 text-[#2563eb] font-semibold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105 shadow-md text-lg">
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

export default HighwayHoarding;