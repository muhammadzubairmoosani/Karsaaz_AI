export default function Home() {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-purple-100  min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="text-center">
        {/* Main Heading */}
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
            safeguard, and innovate while maintaining complete transparency and
            respect for your expectations.
          </p>
          <p className="text-gray-500 text-sm">
            Full Trust & Transparency Statement
          </p>
        </div>

        {/* Hero Image/Card */}
        <div className="relative max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-purple-400 to-purple-600 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="bg-purple-300/30 rounded-2xl p-8 md:p-16 backdrop-blur-sm">
              <div className="relative">
                {/* 3D Cubes Background Effect */}
                <div className="absolute inset-0 opacity-20">
                  <div className="grid grid-cols-8 gap-2 h-full">
                    {[...Array(64)].map((_, i) => (
                      <div
                        key={i}
                        className="bg-purple-200 rounded-sm transform rotate-3d animate-pulse"
                        style={{
                          animationDelay: `${i * 0.1}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Main Content */}
                <div className="relative z-10">
                  <h2 className="text-white text-3xl md:text-4xl font-bold mb-4">
                    Create Amazing Images
                  </h2>
                  <p className="text-purple-100 text-xl">just in few minutes</p>

                  {/* Decorative Arrow */}
                  <div className="absolute -right-8 top-0 hidden md:block">
                    <svg
                      className="w-24 h-24 text-white/60"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-medium transition-all duration-200 shadow-lg hover:shadow-xl">
            Get Started Free
          </button>
          <button className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50 px-8 py-3 rounded-full font-medium transition-all duration-200">
            Watch Demo
          </button>
        </div>
      </section>
    </div>
  );
}
