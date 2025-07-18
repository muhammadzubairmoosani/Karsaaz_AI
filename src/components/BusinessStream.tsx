import React from "react";

const BusinessStream: React.FC = () => {
  return (
    <section className="container text-center mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <h1 className="text-4xl md:text-4xl font-medium mb-8 font-['Poppins']">
        <span className="bg-gradient-to-b from-[#8351E0] to-[#D3BBFF] bg-clip-text text-transparent">
          Karsaaz Business Stream
        </span>
      </h1>

      {/* Description */}
      <div className="max-w-4xl mx-auto mb-12">
        <p className="text-stone-500 text-sm font-bold font-['Poppins'] mb-10">
          30+ million records of buyers and sellers, including exporters and
          importers, to provide accurate insights and data-driven solutions…
        </p>
      </div>

      {/* Responsive Video Container */}
      {/* <div className="relative w-full mx-auto mb-8">
        <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-4xl ">
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-4xl"
            src="https://www.youtube.com/embed/okjrirJ_cOc?si=HN4fM8ZnXR63EZYG"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div> */}

      <div
        className="relative w-full mx-auto mb-8"
        style={{ pointerEvents: "none" }}
      >
        <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-4xl shadow-2xl">
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-4xl"
            src="https://www.youtube.com/embed/okjrirJ_cOc?si=HN4fM8ZnXR63EZYG&autoplay=1&mute=1&loop=1&playlist=okjrirJ_cOc&controls=0&modestbranding=1&rel=0&fs=0&disablekb=1&iv_load_policy=3&showinfo=0"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen={false}
          />
        </div>
      </div>
    </section>
  );
};

export default BusinessStream;
