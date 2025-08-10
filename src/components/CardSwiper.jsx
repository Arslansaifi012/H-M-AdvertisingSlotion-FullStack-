import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";

const CardSwiper = () => {
  const [swiperCard, setswiperCard] = useState([
    project1,
    project2,
    project3,
    project4,
  ]);
  return (
    <div className="bg-gray-200 py-12 px-4 text-white text-3xl">
      <div className="group text-center py-6 ">
        <h1 className="text-3xl font-medium text-gray-600 group-hover:text-gray-900 transition-colors duration-300 inline-block relative">
          OUR <span className="text-[#2563eb]">WORK</span>
          <span className="absolute left-1/2 bottom-[-10px] h-[2px] w-0 bg-gray-700 group-hover:w-full transition-all duration-300 ease-in-out transform -translate-x-1/2"></span>
        </h1>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {swiperCard.map((card, i) => (
          <SwiperSlide key={i}>
            <div className="bg-white text-black rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">
              <img
                src={card}
                alt={card.title}
                className="w-full  object-cover h-[300px]"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CardSwiper;
