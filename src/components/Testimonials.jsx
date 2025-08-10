import React from "react";
import user from "../assets/user.png";


const cardLength = ([
  {user1:user, H3:"Villasita Resort", P:"Working with H&M Advertising was an outstanding experience. Their team delivered creative solutions tailored to our brand’s needs. The designs were fresh, messaging was clear, and results spoke for themselves. We truly value their commitment and professionalism. H&M is our trusted partner for future campaigns."},

  {user1:user, H3:"Khaira", P:"We had an incredible experience with H&M Advertising. Their attention to detail and creative thinking helped us engage with our customers more effectively. Every step was well-planned and delivered on time. Thanks to H&M, our brand visibility has increased noticeably across all platforms."},

  {user1:user, H3:"Shri Rudra", P:"H&M Advertising understood our brand vision from day one. Their creative approach, timely execution, and strategic insights made a real difference. Every detail was handled with care and clarity. We’re extremely happy with the outcome and look forward to future collaborations with their talented team."},

  {user1:user, H3:"Ola", P:"Choosing H&M Advertising proved to be a wise decision. Their expertise in design, communication, and audience targeting gave us the results we were hoping for. From consultation to final delivery, everything was handled professionally. They’re our go-to team for every future campaign."},

]);

const Testimonials = () => {
  

  return (
    <div className="card-div text-center bg-gray-50 border-t border-gray-200 py-8 px-4 sm:px-6">
      <div className="group text-center py-6 ">
        <h1 className="text-3xl font-medium text-gray-600 group-hover:text-gray-900 transition-colors duration-300 inline-block relative">
          OUR <span className="text-[#2563eb]">TESTIMONIAL</span>
          <span className="absolute left-1/2 bottom-[-10px] h-[2px] w-0 bg-gray-700 group-hover:w-full transition-all duration-300 ease-in-out transform -translate-x-1/2"></span>
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {cardLength.map((card, ind) => {
          return (
            <div
              className="child-div bg-white shadow-md rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              key={ind}
            >
              <div className="imgae-div flex justify-center p-4">
                <img
                  src={card.user1}
                  alt=""
                  className="h-48 w-48 object-cover rounded-full border-4 border-white hover:border-[#0081CC] transition-all duration-300"
                />
              </div>

              <div className="content-div p-4">
                <h3 className="text-lg text-black font-bold pb-2">
                 {card.H3}
                </h3>
                {/* <p className="text-[#2563eb] mb-4">(CEO, Lorem Advertising)</p> */}
                <p className="text-gray-600">
                {card.P}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Testimonials;
