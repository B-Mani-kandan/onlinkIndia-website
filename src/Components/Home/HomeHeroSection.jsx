"use client";
import { useEffect } from "react";
import "aos/dist/aos.css";
import DynamicButton from "../Buttons/DynamicButton";
import Globe from "./Globe";

const HomeHeroSection = ({ onGlobeLoaded }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onGlobeLoaded) onGlobeLoaded();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onGlobeLoaded]);

  return (
    <div className="px-6 md:px-16  md:mt-15 bg-[#04568c]">
      <div className="w-full flex flex-col lg:flex-row items-center justify-between lg:py-15 max-w-7xl mx-auto relative">
        <div className="flex-1 space-y-6">
          <h1
            data-aos="fade-right"
            className="text-xl md:text-4xl font-extrabold mt-20 md:mt-0 leading-snug text-white"
          >
            YOUR<span className="text-[#16a3e6]"> GLOBAL</span> PARTNER IN
            <span className="flex items-center gap-4">
              SEAMLESS<span className="text-[#16a3e6]"> CARGO SOLUTIONS</span>
            </span>
          </h1>
          <div>
            <p className="text-gray-300 mt-2 text-justify max-w-lg">
              At One Link Logistic, we believe logistics is far more than the
              physical movement of goods – it is the foundation upon which
              lasting global business relationships are built. Every shipment
              benefits from personalized service, carefully tailored to meet the
              specific operational, regulatory, and timing requirements of our
              clients. From the moment visitors arrive on our website, they are
              welcomed with a clear and confident promise: to be your global
              partner in delivering seamless cargo solutions that drive value
              and efficiency in your supply chain.
            </p>
            <p className="text-gray-300 mt-2 text-justify max-w-lg" k>
              Our homepage design combines powerful messaging with easy
              navigation, allowing customers to immediately understand our
              capabilities and access essential tools such as shipment tracking,
              service overviews, and industry updates. We prominently feature
              our world-class LCL Consolidation service for imports and exports
              – the undisputed core of our business and a service in which we
              are recognized globally for excellence. Through strategic calls to
              action, engaging visuals, and relevant information, our homepage
              reflects our dedication to efficiency, transparency, and the
              highest levels of customer satisfaction.
            </p>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center lg:items-end lg:mt-0">
          <Globe />
        </div>
      </div>
    </div>
  );
};

export default HomeHeroSection;
