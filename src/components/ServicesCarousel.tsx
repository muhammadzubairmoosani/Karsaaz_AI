import React from "react";

const ServicesCarousel: React.FC = () => {
  return (
    <section className="py-12 mt-20 overflow-hidden bg-gradient-to-r from-purple-100 to-purple-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-4xl font-medium font-['Poppins'] text-center">
          <span className="bg-gradient-to-b from-[#8351E0] to-[#D3BBFF] bg-clip-text text-transparent">
            Our AI-Powered Services
          </span>
        </h2>
        {/* <p className="text-center max-w-3xl mx-auto text-stone-500 text-xs font-bold font-['Poppins']  leading-5">
          Comprehensive business intelligence tools powered by artificial
          intelligence
        </p> */}
      </div>

      {/* Infinite Scrolling Carousel */}
      <div className="relative">
        <div className="flex animate-scroll space-x-8">
          {/* First set of images */}
          <div className="flex space-x-8 shrink-0">
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/2.png"
                alt="Smart Market Research and Intelligence"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/3.png"
                alt="Import Analysis"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/5.png"
                alt="URL Reputation Checker"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/6.png"
                alt="IP Reputation Checker"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Duplicate set for infinite scroll effect */}
          <div className="flex space-x-8 shrink-0">
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/2.png"
                alt="Smart Market Research and Intelligence"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/3.png"
                alt="Import Analysis"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/5.png"
                alt="URL Reputation Checker"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/6.png"
                alt="IP Reputation Checker"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Third set for seamless loop */}
          <div className="flex space-x-8 shrink-0">
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/2.png"
                alt="Smart Market Research and Intelligence"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/3.png"
                alt="Import Analysis"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/5.png"
                alt="URL Reputation Checker"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
              <img
                src="/6.png"
                alt="IP Reputation Checker"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesCarousel;
