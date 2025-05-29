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

      {/* Services Carousel Section */}
      <section className="py-20 overflow-hidden bg-gradient-to-r from-purple-100 to-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="text-purple-600">Our AI-Powered Services</span>
          </h2>
          <p className="text-gray-600 text-lg text-center max-w-3xl mx-auto">
            Comprehensive business intelligence tools powered by artificial
            intelligence
          </p>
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

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-r from-purple-100 to-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div className="text-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-gray-700">Helping businesses</span>
                <br />
                <span className="text-purple-400">innovate and grow with</span>
                <br />
                <span className="text-purple-400">AI-driven insights</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                We empower users worldwide with smart AI tools and trusted data.
              </p>
            </div>

            {/* Right Side - Statistics Grid */}
            <div className="grid grid-cols-2 gap-8">
              {/* Active Users */}
              <div className="text-left">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12  flex items-center justify-center mr-4">
                    <img
                      src="/users.png"
                      alt="Users Icon"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-1">
                      150,000+
                    </h3>
                    <p className="text-gray-500">Active Users</p>
                  </div>
                </div>
              </div>

              {/* AI-Generated Reports */}
              <div className="text-left">
                <div className="flex items-start mb-4">
                  <div className="w-14 h-14 flex items-center justify-center mr-4">
                    <img
                      src="/hands.png"
                      alt="Hands Icon"
                      className="w-14 h-14 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-1">
                      500,000+
                    </h3>
                    <p className="text-gray-500">AI-Generated Reports</p>
                  </div>
                </div>
              </div>

              {/* Verified Trade Records */}
              <div className="text-left">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 flex items-center justify-center mr-4">
                    <img
                      src="/click.png"
                      alt="Click Icon"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-1">
                      3,000,000+
                    </h3>
                    <p className="text-gray-500">Verified Trade Records</p>
                  </div>
                </div>
              </div>

              {/* Security Checks */}
              <div className="text-left">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 flex items-center justify-center mr-4">
                    <img
                      src="/visa.png"
                      alt="Visa Icon"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-1">
                      1,200,000+
                    </h3>
                    <p className="text-gray-500">Security Checks</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
