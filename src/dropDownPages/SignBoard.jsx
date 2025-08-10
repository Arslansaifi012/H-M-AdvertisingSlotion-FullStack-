import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import hm3d from "../assets/SignBoardsImg/hm3d.png";
import sign2 from "../assets/SignBoardsImg/sign2.jpg";
import sign3 from "../assets/SignBoardsImg/sign3.jpg";
import sign4 from "../assets/SignBoardsImg/sign4.jpg";
import sign5 from "../assets/SignBoardsImg/sign5.jpg";
import sign6 from "../assets/SignBoardsImg/sign6.jpg";
import { Link } from "react-router-dom";

const SignBoard = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="px-4 sm:px-6 lg:px-8 flex-grow">
        <Navbar />

        <main className="max-w-7xl mx-auto py-8 sm:py-12">
          {/* Hero Section */}
          <section className="mb-16">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
              <div className="lg:w-1/2">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Sign <span className="text-[#2563eb]">Board</span> Advertising
                </h1>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Custom Sign Boards & Name Boards – 2D & 3D LED Displays. A
                  well-designed signboard enhances brand identity and attracts
                  foot traffic. We manufacture:
                </p>
                <ul className="space-y-4 mb-6">
                  <li className="flex items-start">
                    <span className="text-[#2563eb] mr-2">•</span>
                    <span className="text-gray-600">
                      Digital Boards with Lighting - LED Signage: Bright,
                      energy-efficient displays for shops, offices, and
                      commercial spaces
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#2563eb] mr-2">•</span>
                    <span className="text-gray-600">
                      Animated & Static LED Boards: Customizable for dynamic
                      advertising
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#2563eb] mr-2">•</span>
                    <span className="text-gray-600">
                      2D & 3D Signage with LED Letters - 3D Letters: Acrylic,
                      metal, or foam letters with LED backlighting
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#2563eb] mr-2">•</span>
                    <span className="text-gray-600">
                      Glow Sign Boards: Illuminated boards that stand out at
                      night
                    </span>
                  </li>
                </ul>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Perfect for retail stores, restaurants, corporate offices, and
                  showrooms, enhancing visibility day and night.
                </p>
                <div className="bg-[#F8F5ED] p-6 rounded-lg mb-6">
                  <h3 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
                    <svg
                      className="w-6 h-6 text-[#2563eb] mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Fast Service & Free Installation
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-[#2563eb] mr-2">•</span>
                      <span className="text-gray-600">
                        Quick Production & Delivery: No delays in getting your
                        ads up and running
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#2563eb] mr-2">•</span>
                      <span className="text-gray-600">
                        Professional Installation: Free installation ensures
                        hassle-free setup
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#2563eb] mr-2">•</span>
                      <span className="text-gray-600">
                        Maintenance Support: Regular checks to keep your ads in
                        top condition
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="lg:w-1/2">
                <img
                  src={hm3d}
                  alt="Sign board example"
                  className="rounded-xl shadow-2xl object-cover  h-auto max-h-[500px]"
                />
              </div>
            </div>
          </section>

          {/* Purpose Section */}
          <section className="mb-16 bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-[#2563eb]">
              Purpose of{" "}
              <span className="text-[#2563eb]">Sign Board Advertising</span>
            </h2>
            <ul className="grid md:grid-cols-2 gap-6">
              <li className="flex items-start bg-gray-50 p-4 rounded-lg">
                <div className="bg-[#2563eb] bg-opacity-20 p-3 rounded-full mr-4">
                  <svg
                    className="w-6 h-6 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1 text-lg">
                    Brand Awareness
                  </h3>
                  <p className="text-gray-600">
                    Promote brands to a broad audience of daily commuters and
                    travelers.
                  </p>
                </div>
              </li>
              <li className="flex items-start bg-gray-50 p-4 rounded-lg">
                <div className="bg-[#2563eb] bg-opacity-20 p-3 rounded-full mr-4">
                  <svg
                    className="w-6 h-6 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1 text-lg">
                    Product Launches
                  </h3>
                  <p className="text-gray-600">
                    Announce new products or services with maximum visibility.
                  </p>
                </div>
              </li>
              <li className="flex items-start bg-gray-50 p-4 rounded-lg">
                <div className="bg-[#2563eb] bg-opacity-20 p-3 rounded-full mr-4">
                  <svg
                    className="w-6 h-6 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1 text-lg">
                    Event Promotion
                  </h3>
                  <p className="text-gray-600">
                    Advertise upcoming events, concerts, or sales to a captive
                    audience.
                  </p>
                </div>
              </li>
              <li className="flex items-start bg-gray-50 p-4 rounded-lg">
                <div className="bg-[#2563eb] bg-opacity-20 p-3 rounded-full mr-4">
                  <svg
                    className="w-6 h-6 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1 text-lg">
                    Directional Guidance
                  </h3>
                  <p className="text-gray-600">
                    Direct people to nearby locations like restaurants, gas
                    stations, or retail stores.
                  </p>
                </div>
              </li>
            </ul>
          </section>

          {/* Benefits Section */}
          <section className="mb-16 bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-[#2563eb]">
              Benefits of{" "}
              <span className="text-[#2563eb]">Sign Board Advertising</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  Wide Reach
                </h3>
                <p className="text-gray-600">
                  Exposes your message to thousands or even millions of drivers
                  and passengers daily, ensuring maximum brand exposure.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  Memorability
                </h3>
                <p className="text-gray-600">
                  Large visuals and repetitive exposure help reinforce brand
                  recall and create lasting impressions.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  Cost-Effective
                </h3>
                <p className="text-gray-600">
                  Delivers exceptional value with continuous exposure at a lower
                  cost per impression than many other media.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  Long-Term Visibility
                </h3>
                <p className="text-gray-600">
                  Provides 24/7 visibility for extended periods, unlike
                  temporary digital campaigns.
                </p>
              </div>
            </div>
          </section>

          {/* Gallery Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-[#2563eb]">
              Our <span className="text-[#2563eb]">Sign Board</span> Work
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[sign2, sign3, sign4, sign5, sign6].map((img, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <img
                    src={img}
                    alt={`Sign board example ${index + 2}`}
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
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

export default SignBoard;
