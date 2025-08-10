import React from "react";
import { motion } from "framer-motion";
import innovation from "../assets/innovation.jpg";
import project3 from "../assets/project3.png";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import arrow from "../assets/arrow.png";
import eyeimage from "../assets/eyeimage.png";
import Clients from "../components/Clients";

const Why = () => {
  return (
    <div className="bg-white py-12">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-6">
          <motion.h2
            className="text-4xl font-bold text-gray-600"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            WHY CHOOSE US?
          </motion.h2>
          <motion.h1
            className="text-2xl font-semibold text-black"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Let’s turn your ideas into action and your goals into achievements.
          </motion.h1>
          <motion.p
            className="text-gray-600 text-base leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            At{" "}
            <span className="font-semibold text-[#2563eb]">
              H&M Advertising Solutions
            </span>
            , we believe in forming lasting partnerships. Your success is our
            success, and we work tirelessly to understand your brand, your
            vision, and your audience. Whether you’re launching a new product,
            building brand awareness, or scaling your operations, we have the
            tools, talent, and tenacity to make it happen.
          </motion.p>
        </div>

        <motion.div
          className="flex-1"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.img
            src={innovation}
            alt="Innovation"
            className="rounded-xl shadow-lg object-cover w-full h-[350px]"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          />
        </motion.div>
      </div>

      <SectionBlock
        image={project3}
        title="1. Access to 2500+ Dhaba Locations in Madhya Pradesh"
        subtitle="We provide a network of over 2500 dhabas across Madhya Pradesh, ideal for installing advertisement boards."
        advantages={[
          [
            "Wide Reach",
            "Strategically placed to capture the attention of highway travelers.",
          ],
          [
            "Dynamic Audience",
            "Your brand gets noticed by a constantly changing crowd of commuters.",
          ],
          [
            "Cost-Effective",
            "A highly affordable advertising solution compared to urban alternatives.",
          ],
        ]}
      />

      <SectionBlock
        image={project2}
        title="2. 300+ Highway Wall Wrapping Opportunities"
        subtitle="With 300+ highway wall wrapping locations, we offer an impactful advertising option for businesses."
        advantages={[
          ["Highway Advertising vs. City Hoardings", ""],
          [
            "",
            "Highway walls target a new audience daily, as travelers change frequently.",
          ],
          [
            "",
            "City hoardings mostly cater to repeat customers, limiting reach.",
          ],
        ]}
      />

      {/* Unique Section (Corrected title) */}
      <SectionBlock
        image={project1}
        title="3. Rural Penetration Through Targeted Locations"
        subtitle="Reach deep into rural markets with our extensive network of ad board installations."
        advantages={[
          [
            "Wide Reach",
            "Strategically placed to capture the attention of highway travelers.",
          ],
          [
            "Dynamic Audience",
            "Your brand gets noticed by a constantly changing crowd of commuters.",
          ],
          [
            "Cost-Effective",
            "A highly affordable advertising solution compared to urban alternatives.",
          ],
        ]}
      />

      <div className="py-12 px-4">
        <div className="mx-auto">
          <div className="flex flex-col lg:flex-row gap-12">
            <CardBlock
              icon={arrow}
              title="Our Mission"
              content={[
                "Being a professional web development, mobile application and digital marketing company, our mission is to provide customer-centric, result-oriented, cost-competitive innovative & functional IT Solutions to our valuable global clients.",
                "We stick to the following principles in delivering our mission:",
              ]}
              bullets={[
                "We understand needs and requirements of our customer and make technology to resolve the needs",
                "We believe to explore new opportunities that maximizes the business value, consistent growth and sustainability",
                "Empower our clients to respond faster and more intuitively to changing market dynamics",
                "Enable them to become more agile and competitive through leveraging new technologies",
                "Help our clients to bring great products to market in less time and at less cost",
                "Collaborate with our clients in their continued success.",
              ]}
            />

            <CardBlock
              icon={eyeimage}
              title="Our Vision"
              content={[
                "Our vision is to be the largest global mobile/web development company. Focused on constant innovation as our key for achieving the ultimate goal of success and emerge as globally recognized company by providing the superior quality services and solutions.",
                "We stick to the following principles in delivering our vision:",
              ]}
              bullets={[
                "Das Advertising Solutions believes in exploring new opportunities that maximizes the business value, consistent growth and sustainability using our core competencies.",
                "Meeting expectations of our customers, employees, and partners",
                "Operate globally and bring the benefits of IT to improve the quality of the products and services of our clients",
                "Be a vibrant organization where openness, trust, teamwork, simplicity, and innovation are valued and promoted",
                "We value integrity, commitment, excellence, teamwork, transparency, and satisfaction for our clients and ourselves.",
                "Globally recognized for providing quality services to its customers worldwide while adhering to our core values",
              ]}
            />
          </div>
        </div>
      </div>

      <Clients />
    </div>
  );
};

const SectionBlock = ({ image, title, subtitle, advantages }) => (
  <div className="bg-gray-100 p-8 mt-12">
    <div className="flex flex-col md:flex-row items-center gap-8">
      <div className="flex-1 space-y-6">
        <motion.h2
          className="text-4xl font-bold text-gray-600"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {title}
        </motion.h2>

        <motion.h3
          className="text-black"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {subtitle}
        </motion.h3>

        <motion.div
          className="text-gray-600 text-base leading-relaxed space-y-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="font-semibold">Advantages</p>
          <ul className="list-disc pl-6 space-y-1">
            {advantages.map(([label, text], i) => (
              <li key={i}>
                {label && <span className="font-bold">{label}: </span>}
                {text}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div
        className="flex-1"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <motion.img
          src={image}
          alt={title}
          className="rounded-xl shadow-lg object-cover h-[350px] w-full"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        />
      </motion.div>
    </div>
  </div>
);

const CardBlock = ({ icon, title, content, bullets }) => (
  <div className="flex-1 bg-white p-8 rounded-lg shadow-md">
    <div className="flex items-center gap-4 mb-6">
      <img
        src={icon}
        className="w-12 h-12 object-contain"
        alt={`${title} icon`}
      />
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
    </div>
    <div className="space-y-4 text-gray-700">
      {content.map((para, i) => (
        <p key={i}>{para}</p>
      ))}
      <ul className="list-disc pl-6 space-y-2">
        {bullets.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
    </div>
  </div>
);

export default Why;
