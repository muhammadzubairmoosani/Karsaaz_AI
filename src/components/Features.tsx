import React from "react";
import Image from "next/image";

interface FeatureCard {
  icon: string;
  alt: string;
  title: string;
  description: string;
}

interface FeaturesProps {
  featuresCards: FeatureCard[];
}

const Features: React.FC<FeaturesProps> = ({ featuresCards }) => {
  return (
    <section
      id="features"
      className="py-20 md:py-16 lg:py-20 relative overflow-hidden min-h-[1046px]"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/features-bg.png"
          alt="Features Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-white text-4xl font-semibold font-['Poppins'] mb-4">
            FEATURES
          </h2>
          <p className="max-w-4xl mx-auto text-white text-base font-normal font-['Poppins'] leading-normal">
            Our Tools Simplify And Accelerate Workflows, Foster Creativity, And
            Enable Others
            <br />
            To Create New Products
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14  mx-auto">
          {/* Feature Cards */}
          {featuresCards.map((card, idx) => (
            <div
              key={idx}
              className="group relative backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl py-10 px-14 transition-all duration-300 hover:bg-white/15 hover:backdrop-blur-2xl hover:border-white/40 hover:shadow-2xl hover:shadow-white/10"
            >
              <div className="text-center">
                {/* Icon */}
                <div className="w-20 h-20 mx-auto mb-6 backdrop-blur-xl bg-white/5 rounded-2xl flex items-center justify-center">
                  <img
                    src={card.icon}
                    alt={card.alt}
                    className="w-16 h-16 object-contain"
                  />
                </div>
                {/* Title */}
                <h3 className="text-white text-lg font-bold font-['Poppins'] leading-normal mb-4">
                  {card.title}
                </h3>
                {/* Description */}
                <p className="text-white text-sm font-light leading-tight font-['Poppins']">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
