import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import print1 from "../assets/Printing/print1.jpg";
import print2 from "../assets/Printing/print2.jpg";
import print3 from "../assets/Printing/print3.jpg";
import print4 from "../assets/Printing/print4.jpg";
import print5 from "../assets/Printing/print5.jpg";

const mediaData = [
  { src: print1, alt: "Printing Activity 1" },
  { src: print2, alt: "Printing Activity 2" },
  { src: print3, alt: "Printing Activity 3" },
  { src: print4, alt: "Printing Activity 4" },
  { src: print5, alt: "Printing Activity 5" },
];

const ElectronicMedia = () => {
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
              <span className="text-gray-900">Flex</span>{" "}
              <span className="text-gold-600 text-[#2563eb]">Printing</span>
            </h1>
            <div className="w-24 h-1 bg-gold-500 mx-auto mb-8"></div>
            <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We offer high-quality flex printing solutions that combine
              durability, vibrant colors, and sharp detailing — perfect for both
              indoor and outdoor advertising. Our prints are weather-resistant,
              long-lasting, and suitable for hoardings, banners, events, and
              promotions. With advanced printing technology and quality
              materials, we ensure your brand stands out with clarity and
              impact. Whether you need custom sizes or bulk printing, our team
              delivers fast, reliable, and professional results.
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

export default ElectronicMedia;
