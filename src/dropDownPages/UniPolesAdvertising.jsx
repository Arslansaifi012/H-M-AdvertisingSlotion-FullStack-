import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import unipoles from "../assets/dropDownImg/unipoles.png";
import { Link } from "react-router-dom";

const UniPolesAdvertising = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="px-4 sm:px-[2vw] md:px-[3vw] lg:px-[4vw] flex-grow">
        <Navbar />

        <main className="max-w-7xl mx-auto py-8 md:py-12">
          {/* Hero Section */}
          <section className="mb-12 md:mb-16">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
              <div className="lg:w-1/2 order-2 lg:order-1">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
                  <span className="text-[#2563eb]">Uni-Poles</span> & Bipoles
                  Advertising
                </h1>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  Maximize your brand's visibility with our premium unipole and
                  bipole advertising solutions, designed for high-impact
                  exposure in strategic locations.
                </p>

                <div className="grid gap-4 mb-6">
                  <div className="bg-white p-5 rounded-lg shadow-md border-l-4 border-[#2563eb]">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">
                      Unipole Advertising
                    </h3>
                    <p className="text-gray-600">
                      Single-pillar structures with expansive display space,
                      commonly installed along highways and major thoroughfares
                      for maximum visibility.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-lg shadow-md border-l-4 border-[#2563eb]">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">
                      Bipole Advertising
                    </h3>
                    <p className="text-gray-600">
                      Double-pillar hoardings offering enhanced stability and
                      visibility, perfect for high-traffic areas requiring
                      durable, eye-catching displays.
                    </p>
                  </div>
                </div>

                <div className="bg-gray-100 p-4 rounded-lg">
                  <p className="text-gray-700 font-medium">
                    Both options provide 360-degree visibility and premium
                    branding opportunities, making them ideal for high-impact
                    marketing campaigns.
                  </p>
                  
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

              <div className="lg:w-1/2 w-full order-1 lg:order-2">
                <img
                  src={unipoles}
                  alt="Unipole and Bipole advertising examples"
                  className="rounded-xl shadow-2xl object-cover w-full h-auto max-h-[600px]"
                />
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="my-12 md:my-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Why Choose Our Unipole Solutions?
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="text-[#2563eb] text-3xl mb-3">✓</div>
                <h3 className="font-semibold text-lg mb-2">Prime Locations</h3>
                <p className="text-gray-600">
                  Strategically placed in high-traffic areas for maximum
                  exposure
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="text-[#2563eb] text-3xl mb-3">✓</div>
                <h3 className="font-semibold text-lg mb-2">
                  Premium Visibility
                </h3>
                <p className="text-gray-600">
                  Tall structures that dominate the skyline and capture
                  attention
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="text-[#2563eb] text-3xl mb-3">✓</div>
                <h3 className="font-semibold text-lg mb-2">
                  Durable Construction
                </h3>
                <p className="text-gray-600">
                  Weather-resistant materials built to last in all conditions
                </p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mt-12 md:mt-16 text-center px-4">
            <div className="bg-gradient-to-r from-[#2563eb] to-[#2563eb] p-8 rounded-xl shadow-lg">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to Amplify Your Brand's Visibility?
              </h2>
              <p className="text-white text-opacity-90 text-lg mb-6 max-w-2xl mx-auto">
                Our highway hoarding solutions deliver unparalleled exposure for
                your marketing message.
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

export default UniPolesAdvertising;
