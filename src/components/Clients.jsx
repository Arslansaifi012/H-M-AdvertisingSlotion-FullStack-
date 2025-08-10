import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import test1 from "../assets/test1.png";
import test2 from "../assets/test2.png";

import project3 from "../assets/project3.png";
import BELKotdwar from "../assets/BELKotdwar.png";
import vilasitaHaridwar from "../assets/vilasitaHaridwar.png";
import akashkotdar from "../assets/akashkotdar.png";

const Clients = () => {
  const [swiperCard, setswiperCard] = useState([
    test1,
    test2,
    vilasitaHaridwar,
    akashkotdar,
    project3,
    BELKotdwar,
  ]);

  return (
    <div className="bg-gray-200 py-12 px-4 text-white text-3xl">
      <div className="group text-center py-6 ">
        <h1 className="text-3xl font-medium text-gray-600 group-hover:text-gray-900 transition-colors duration-300 inline-block relative">
          OUR <span className="text-[#2563eb]">CLIENTS</span>
          <span className="absolute left-1/2 bottom-[-10px] h-[2px] w-0 bg-gray-700 group-hover:w-full transition-all duration-300 ease-in-out transform -translate-x-1/2"></span>
        </h1>
      </div>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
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
                className="w-full object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Clients;
