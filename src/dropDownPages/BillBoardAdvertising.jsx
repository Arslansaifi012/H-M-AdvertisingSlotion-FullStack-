import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BillBoard from "../assets/dropDownImg/BillBoard.jpg";
import BillBoad1 from "../assets/BillBoardImg/BillBoard1.jpg";
import BillBoad2 from "../assets/BillBoardImg/BillBoard2.jpg";
import BillBoad3 from "../assets/BillBoardImg/BillBoard3.jpg";
import BillBoad4 from "../assets/BillBoardImg/BillBoard4.jpg";
import BillBoad5 from "../assets/BillBoardImg/BillBoard5.jpg";
import { Link } from "react-router-dom";

const BillBoardAdvertising = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="px-4 sm:px-6 lg:px-8 flex-grow">
        <Navbar />

        <main className="max-w-7xl mx-auto py-8 md:py-12">
          {/* Hero Section */}
          <section className="mb-16">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
              <div className="lg:w-1/2">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Billboard <span className="text-[#2563eb]">Advertising</span>
                </h1>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  High-quality flex printing for maximum visibility. Flex printing is one of the most 
                  cost-effective and durable methods for outdoor advertising.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <svg className="w-5 h-5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <p className="ml-3 text-gray-600">Premium quality UV-resistant, weatherproof materials</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <svg className="w-5 h-5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <p className="ml-3 text-gray-600">Vibrant colors and sharp graphics with advanced digital printing</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <svg className="w-5 h-5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <p className="ml-3 text-gray-600">Custom sizes and shapes tailored to your needs</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <svg className="w-5 h-5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <p className="ml-3 text-gray-600">Quick turnaround without compromising quality</p>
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
                
              </div>
              <div className="lg:w-1/2 w-full">
                <img
                  src={BillBoard}
                  alt="Highway billboard example"
                  className="rounded-xl shadow-xl object-cover w-full h-auto max-h-[500px]"
                />
              </div>
            </div>
          </section>

          {/* Purpose Section */}
          <section className="mb-16 bg-white p-6 md:p-8 rounded-xl shadow-sm">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
              Purpose of <span className="text-[#2563eb]">Billboard Advertising</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-5 rounded-lg">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                    <svg className="w-5 h-5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">Brand Awareness</h3>
                    <p className="text-gray-600">
                      Promote brands to a broad audience of daily commuters and travelers with high-impact visuals.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-5 rounded-lg">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                    <svg className="w-5 h-5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">Product Launches</h3>
                    <p className="text-gray-600">
                      Announce new products or services with maximum visibility in strategic locations.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-5 rounded-lg">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                    <svg className="w-5 h-5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">Event Promotion</h3>
                    <p className="text-gray-600">
                      Advertise upcoming events, concerts, or sales to a captive audience on major routes.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-5 rounded-lg">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                    <svg className="w-5 h-5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">Directional Guidance</h3>
                    <p className="text-gray-600">
                      Direct people to nearby businesses, attractions, or services with clear wayfinding.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Our <span className="text-[#2563eb]">Billboard</span> Work
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <img src={BillBoad1} alt="Billboard example 1" className="w-full h-64 object-cover" />
              </div>
              <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <img src={BillBoad2} alt="Billboard example 2" className="w-full h-64 object-cover" />
              </div>
              <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <img src={BillBoad3} alt="Billboard example 3" className="w-full h-64 object-cover" />
              </div>
              <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <img src={BillBoad4} alt="Billboard example 4" className="w-full h-64 object-cover" />
              </div>
              <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <img src={BillBoad5} alt="Billboard example 5" className="w-full h-64 object-cover" />
              </div>
              {/* <div className="bg-[#2563eb] bg-opacity-10 rounded-xl flex items-center justify-center p-6">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-3 text-gray-900">Your Billboard Here</h3>
                  <p className="text-gray-600 mb-4">Let us create a stunning billboard for your brand</p>
                  <Link to="/contact" className="inline-block bg-[#2563eb] text-white px-6 py-2 rounded-lg hover:bg-[#9a8452] transition">
                    Get Started
                  </Link>
                </div>
              </div> */}
            </div>
          </section>

          {/* Benefits Section */}
          <section className="mb-16 bg-white p-6 md:p-8 rounded-xl shadow-sm">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Benefits of <span className="text-[#2563eb]">Billboard Advertising</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="bg-[#2563eb] bg-opacity-20 p-3 rounded-full mr-4">
                    <svg className="w-6 h-6 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">Wide Reach</h3>
                </div>
                <p className="text-gray-600">
                  Exposes your message to thousands of drivers and passengers daily, ensuring maximum brand exposure.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="bg-[#2563eb] bg-opacity-20 p-3 rounded-full mr-4">
                    <svg className="w-6 h-6 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">Memorability</h3>
                </div>
                <p className="text-gray-600">
                  Large visuals and repetitive exposure reinforce brand recall and create lasting impressions.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="bg-[#2563eb] bg-opacity-20 p-3 rounded-full mr-4">
                    <svg className="w-6 h-6 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">Cost-Effective</h3>
                </div>
                <p className="text-gray-600">
                  Delivers exceptional value with continuous exposure at a lower cost per impression than digital media.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="bg-[#2563eb] bg-opacity-20 p-3 rounded-full mr-4">
                    <svg className="w-6 h-6 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">24/7 Visibility</h3>
                </div>
                <p className="text-gray-600">
                  Provides constant visibility for extended periods, unlike temporary digital campaigns.
                </p>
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

export default BillBoardAdvertising;