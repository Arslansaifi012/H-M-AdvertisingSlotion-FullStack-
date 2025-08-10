import React from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "7fb33d2f-be46-4525-8a4f-6c3bdabed7bc");
formData.append("from_name", "HNM Advertising");
formData.append("subject", "📩 New Contact Request from Website");
formData.append("replyto", formData.get("email"));

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      toast.success("Form Submitted Successfully");
      setResult("")
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <>
      <div className="px-4 sm:px-[2vw] md:px-[3vw] lg:px-[4vw]">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 py-8 md:flex md:gap-12 ">
          <div className="md:w-1/2">
            <form
              onSubmit={onSubmit}
              className="flex flex-col w-full mx-auto mt-8 gap-4 text-black-500"
            >
              <div className="inline-flex items-center gap-2 mb-6">
                <p className="prata-regular text-3xl">Contact Us</p>
                <hr className="border-none h-[1.5px] w-8 bg-gray-700" />
              </div>

              <div className="space-y-4">
                <div>
                  <input
                    name="name"
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                    placeholder="Name"
                    required
                  />
                </div>

                <div>
                  <input
                    name="email"
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                    placeholder="Email"
                    required
                  />
                </div>
                <div>
                  <input
                    name="phone"
                    type="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                    placeholder="phone"
                    required
                  />
                </div>

                <div>
                  <input
                    name="subject"
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                    placeholder="Subject"
                    required
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    className="border border-gray-300 w-full px-4 py-3 rounded-md h-32 focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                    placeholder="Your message"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#2563eb] hover:bg-[#9c8652] text-white w-full py-3 rounded-md transition duration-300 mt-4 cursor-pointer"
              >
                Submit
              </button>
            </form>
            <span>{result}</span>
          </div>

          <div className="md:w-1/2 mt-12 md:mt-8">
            <div className="bg-gray-100 p-8 rounded-lg h-full">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
                alt="Contact us"
                className="w-full h-64 object-cover rounded-md mb-6"
              />

              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Get in Touch</h3>

                <div className="flex items-start gap-4">
                  <svg
                    className="w-5 h-5 mt-1 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <p>
                    Near Fuel Pump, Bharat Petroleum Pump, Mohalla Maqbara,
                    Najibabad, District Bijnor, U.P.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <svg
                    className="w-5 h-5 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <p>+91-8630056200</p>
                </div>

                <div className="flex items-center gap-4">
                  <svg
                    className="w-5 h-5 text-[#2563eb]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <p>hnmadvertisingsolution@proton.me</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Contact;
