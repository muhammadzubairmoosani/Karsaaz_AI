export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-50 to-purple-100 pt-48 pb-20">
        <section className="text-center container mx-auto px-4 sm:px-6 lg:px-8 ">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8">
            <span className="text-purple-400">Empowering Your</span>
            <br />
            <span className="text-purple-400">Everyday with Karsaaz AI</span>
          </h1>

          {/* Description */}
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-gray-600 text-lg mb-4">
              Our goal is to provide intelligent, AI-driven insights to
              professionals, businesses, and entrepreneurs so they can expand,
              safeguard, and innovate while maintaining complete transparency
              and respect for your expectations.
            </p>
            <p className="text-gray-500 text-sm">
              Full Trust & Transparency Statement
            </p>
          </div>

          {/* Responsive Video Container */}
          <div className="relative w-full mx-auto mb-8">
            <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-xl shadow-2xl">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-xl"
                src="https://www.youtube.com/embed/jiLi3lrUDQU?si=XFxTCTvao8EMnSfB"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </div>

      {/* About Us Section */}
      <section className="my-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Phone Mockup */}
            <div className="relative flex justify-center">
              {/* Dot Background */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="/dot.png"
                  alt="Dot Background"
                  className=" object-contain opacity-80"
                />
              </div>

              {/* iPhone Mockup */}
              <div className="relative z-10">
                <img
                  src="/iPhone.png"
                  alt="iPhone Mockup"
                  className="  object-contain transform"
                />
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="text-left">
              <h2 className="text-5xl font-bold text-black mb-8">ABOUT US</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                    Our Vision
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    We at Karsaaz AI think everyone should have access to
                    intelligence. Our goal is to provide responsible, secure,
                    and multilingual AI tools that empower governments,
                    businesses, doctors, lawyers, and students through a single,
                    potent platform as AI moves closer to artificial general
                    intelligence (AGI).
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                    Our Journey
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    What started out as a straightforward invention has now
                    developed into a positive force on a global scale. Karsaaz
                    AI combines state-of-the-art AI with practical usability to
                    turn routine tasks into intelligent, effective, and scalable
                    solutions. Our goal is to help you lead more intelligently,
                    save money, and save time.
                  </p>
                </div>

                <div className="pt-6 flex justify-end ">
                  <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-200 shadow-lg hover:shadow-xl">
                    EXPLORE MORE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Stream Section */}
      <section className="text-center container mx-auto px-4 sm:px-6 lg:px-8 my-20">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8">
          <span className="text-purple-400">Karsaaz Business Stream</span>
        </h1>

        {/* Description */}
        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-gray-600 text-lg mb-4">
            30+ million records of buyers and sellers, including exporters and
            importers, to provide accurate insights and data-driven solutions…
          </p>
        </div>

        {/* Responsive Video Container */}
        <div className="relative w-full mx-auto mb-8">
          <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-xl ">
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-xl"
              src="https://www.youtube.com/embed/okjrirJ_cOc?si=HN4fM8ZnXR63EZYG"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
