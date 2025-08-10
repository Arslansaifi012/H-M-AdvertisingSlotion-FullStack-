import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import inst1 from "../assets/delivery/inst1.jpg";
import insta2 from "../assets/delivery/insta2.jpeg";
import insta3 from "../assets/delivery/insta3.avif";
import insta4 from "../assets/delivery/insta4.jpg";
import insta5 from "../assets/delivery/insta5.jpg";

const mediaData = [
  { src: inst1, alt: "BTL Activity 1" },
  { src: insta2, alt: "BTL Activity 2" },
  { src: insta3, alt: "BTL Activity 3" },
  { src: insta4, alt: "BTL Activity 4" },
  { src: insta5, alt: "BTL Activity 5" },
];

const BTLActivities = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const goToPrevious = () => {
    const newIndex = (currentIndex - 1 + mediaData.length) % mediaData.length;
    setSelectedImage(mediaData[newIndex]);
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const newIndex = (currentIndex + 1) % mediaData.length;
    setSelectedImage(mediaData[newIndex]);
    setCurrentIndex(newIndex);
  };

  return (
    <div className="px-4 sm:px-[2vw] md:px-[3vw] lg:px-[4vw]">
      <div className="min-h-screen flex flex-col bg-gray-50 ">
        <Navbar />

        <main className="flex-grow px-4 sm:px-8 py-12">
          {/* Hero Section */}
          <div className="max-w-7xl mx-auto mb-16 text-center">
            <h1 className="text-4xl md:text-5xl font-bold ">
              <span className="text-gray-900">Installation &</span>{" "}
              <span className="text-gold-600 text-[#2563eb]">Delivery</span>
            </h1>
            <div className="w-24 h-1 bg-gold-500 mx-auto mb-8"></div>
            <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We ensure fast, hassle-free installation and on-time delivery for
              all our advertising and signage solutions. Our experienced team
              handles everything from delivery to final setup, ensuring perfect
              alignment, safety, and visual appeal. With our free installation
              service, clients can sit back while we bring their vision to life
              — professionally and efficiently. Whether it's a flex banner, LED
              board, or hoarding, we guarantee a smooth, stress-free execution
              every time.
            </p>
          </div>

          {/* Gallery Section */}
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {mediaData.map((item, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
                  onClick={() => openModal(item, index)}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg
                      className="w-12 h-12 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 text-white hover:text-gold-500 transition-colors duration-200 cursor-pointer"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <button
              onClick={goToPrevious}
              className="absolute left-6 text-white hover:text-gold-500 transition-colors duration-200"
            >
              <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <div className="relative max-w-6xl w-full">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[90vh] w-full object-contain"
              />
              <div className="absolute bottom-4 left-0 right-0 text-center text-white text-sm md:text-base">
                {selectedImage.alt}
              </div>
            </div>

            <button
              onClick={goToNext}
              className="absolute right-6 text-white hover:text-gold-500 transition-colors duration-200"
            >
              <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        )}

        <Footer />
      </div>
    </div>
  );
};

export default BTLActivities;
