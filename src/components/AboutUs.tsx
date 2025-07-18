import React from "react";

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Phone Mockup */}
          <div className="relative flex justify-center">
            {/* Dot Background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src="/dot.svg"
                alt="Dot Background"
                className=" object-contain opacity-80"
              />
            </div>

            {/* iPhone Mockup */}
            <div className="relative z-10">
              <img
                src="/iPhone.svg"
                alt="iPhone Mockup"
                className=" object-contain transform"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="text-left">
            <h2 className="text-neutral-900 text-4xl font-semibold font-['Poppins'] mb-8">
              ABOUT US
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-neutral-500 text-lg font-extrabold font-['Poppins'] mb-4">
                  Our Vision
                </h3>
                <p className="text-neutral-500 text-xs font-medium font-['Poppins'] leading-7">
                  We at Karsaaz AI think everyone should have access to
                  intelligence. Our goal is to provide responsible, secure, and
                  multilingual AI tools that empower governments, businesses,
                  doctors, lawyers, and students through a single, potent
                  platform as AI moves closer to artificial general intelligence
                  (AGI).
                </p>
              </div>

              <div>
                <h3 className="text-neutral-500 text-lg font-extrabold font-['Poppins'] mb-4">
                  Our Journey
                </h3>
                <p className="text-neutral-500 text-xs font-medium font-['Poppins'] leading-7">
                  What started out as a straightforward invention has now
                  developed into a positive force on a global scale. Karsaaz AI
                  combines state-of-the-art AI with practical usability to turn
                  routine tasks into intelligent, effective, and scalable
                  solutions. Our goal is to help you lead more intelligently,
                  save money, and save time.
                </p>
              </div>

              <div className="pt-6 flex justify-end ">
                <img
                  src="/explore-btn.svg"
                  alt="Explore More"
                  className="cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
