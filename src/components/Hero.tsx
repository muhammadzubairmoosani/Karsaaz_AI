import React from "react";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-purple-50 to-purple-100 pt-40  relative overflow-hidden"
    >
      {/* Bottom Fade-Out Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 bottom-0 w-full h-24 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%)",
        }}
      />
      <section className="container text-center mx-auto px-4 sm:px-6 lg:px-8 relative z-20 ">
        <h1 className="text-4xl md:text-6xl mb-6 font-medium font-['Poppins']">
          <span className="bg-gradient-to-b pb-6 from-[#8351E0] to-[#D3BBFF] bg-clip-text text-transparent">
            Empowering Your
          </span>
        </h1>
        <h1 className="text-4xl md:text-6xl font-medium  font-['Poppins']">
          <span className="bg-gradient-to-b from-[#8351E0] to-[#D3BBFF] bg-clip-text text-transparent">
            Everyday with Karsaaz AI
          </span>
        </h1>

        {/* Description */}
        <div className="max-w-4xl mx-auto mb-8 mt-6  text-stone-500 text-xs font-bold font-['Poppins'] leading-5">
          <p className="mb-0">
            Our goal is to provide intelligent, AI-driven insights to
            professionals, businesses, and entrepreneurs so they can expand,
            safeguard, and innovate while maintaining complete transparency and
            respect for your expectations.
          </p>
          <p className="underline">Full Trust & Transparency Statement</p>
        </div>

        {/* Responsive Video Container */}
        <div
          className="relative w-full mx-auto "
          style={{ pointerEvents: "none" }}
        >
          {/* <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-4xl shadow-2xl max-h-[445px] "> */}
          {/* <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-4xl shadow-2xl max-h-[445px] "> */}
          <div className="relative pb-[50.25%] h-0 overflow-hidden rounded-4xl max-h-[445px] ">
            <iframe
              className="absolute top-0 left-0 w-full h-full max-h-[445px] rounded-4xl "
              src="https://www.youtube.com/embed/jiLi3lrUDQU?autoplay=1&mute=1&loop=1&playlist=jiLi3lrUDQU&controls=0&modestbranding=1&rel=0&fs=0&disablekb=1&iv_load_policy=3&showinfo=0"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen={false}
            />
          </div>
        </div>
      </section>
    </section>
  );
};

export default Hero;
