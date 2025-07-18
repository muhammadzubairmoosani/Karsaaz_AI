import React from "react";

interface Statistic {
  id: number;
  icon: string;
  iconAlt: string;
  iconClass: string;
  containerClass: string;
  value: string;
  label: string;
}

interface HelpingBusinessesProps {
  statisticsData: Statistic[];
}

const HelpingBusinesses: React.FC<HelpingBusinessesProps> = ({
  statisticsData,
}) => {
  return (
    <section className="py-20  mb-20 bg-gradient-to-r from-purple-100 to-purple-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left Side - Content */}
          <div className="text-center lg:text-left mb-8 lg:mb-0 lg:col-span-3">
            <h2 className="text-3xl md:text-4xl  mb-2 font-semibold font-['Poppins'] leading-12">
              <span className="text-neutral-600">
                Helping businesses{" "}
                <span className="text-violet-400">innovate</span>
              </span>
              <br />
              <span className="text-violet-400">
                and grow with AI-driven insights
              </span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              We empower users worldwide with smart AI tools and trusted data.
            </p>
          </div>

          {/* Right Side - Statistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 lg:col-span-2">
            {statisticsData.map((stat) => (
              <div key={stat.id} className="text-left">
                <div className="flex items-start mb-4">
                  <div
                    className={`${stat.containerClass} flex items-center justify-center mr-4`}
                  >
                    <img
                      src={stat.icon}
                      alt={stat.iconAlt}
                      className={`${stat.iconClass} object-contain`}
                    />
                  </div>
                  <div>
                    <h3 className="text-neutral-600 text-3xl font-bold font-['Poppins'] leading-9">
                      {stat.value}
                    </h3>
                    <p className="text-neutral-500 text-base font-normal font-['Poppins'] leading-normal">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HelpingBusinesses;
