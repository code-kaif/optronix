import React, { useState } from "react";

const StoryPage = () => {
  const [activeTab, setActiveTab] = useState("vision");

  const tabContent = {
    vision: `To be a global leader in optical communication and electronic solutions, 
    driving innovation through cutting-edge technology and customer-centric services. 
    We envision a connected world where our premium products and integrated solutions 
    enable seamless communication and progress.`,

    mission: `Our mission is to deliver world-class products and network-integrated 
    solutions in the fields of electronics and telecommunications. We are committed 
    to excellence in manufacturing, research, and after-sales service, ensuring 
    unmatched value to our customers and partners.`,

    values: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Customer Excellence</li>
        <li>Employee Empowerment</li>
        <li>Integrity & Transparency</li>
        <li>Innovation & Collaboration</li>
        <li>Continuous Improvement</li>
      </ul>
    ),
  };

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] py-10">
      {/* Story Section */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#853c0f]">
          Our Story
        </h2>
        <p className="text-gray-700 leading-relaxed text-justify">
          Candid Optronix Pvt. Ltd. traces its origins to Spec Technology,
          established in 1997, which initially focused on CATV, Fiber Optic
          Cable products. Spec Technology Corporation remained the top
          performing company for over two decades. With the advancements in
          technology and new venture possibilities, Candid Optronix was founded
          in 2015 to address the evolving needs of the telecommunications
          sector. The company now offers a range of products, including Sumitomo
          fusion splicing machines, Deviser test and measurement equipment, and
          manufactures optical fiber cables, ONT/OLT devices, and EDFA units in
          India.
        </p>
        <p className="text-gray-700 leading-relaxed text-justify mt-4">
          With a strong presence across India, including offices in Delhi,
          Noida, Ahmedabad, Bangalore, Chennai, Guwahati, Hyderabad, Kochi,
          Mumbai and Patna, Candid Optronix is well-positioned to serve the
          telecommunications industry. The company's focus on research and
          development, coupled with its comprehensive product offerings and
          service infrastructure, underscores its dedication to providing
          reliable and innovative solutions in the fiber optic domain.
        </p>
      </section>

      {/* Vision / Mission / Values Section */}
      <section>
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          <button
            onClick={() => setActiveTab("vision")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "vision"
                ? "bg-[#853c0f] text-white"
                : "bg-gray-100 text-gray-800 hover:bg-gray-200"
            }`}
          >
            Vision
          </button>
          <button
            onClick={() => setActiveTab("mission")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "mission"
                ? "bg-[#853c0f] text-white"
                : "bg-gray-100 text-gray-800 hover:bg-gray-200"
            }`}
          >
            Mission
          </button>
          <button
            onClick={() => setActiveTab("values")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "values"
                ? "bg-[#853c0f] text-white"
                : "bg-gray-100 text-gray-800 hover:bg-gray-200"
            }`}
          >
            Core Values
          </button>
        </div>

        {/* Content Box */}
        <div className="bg-white border rounded-xl shadow-md p-6 text-gray-700 leading-relaxed">
          {activeTab === "values" ? (
            tabContent.values
          ) : (
            <p>{tabContent[activeTab]}</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default StoryPage;
