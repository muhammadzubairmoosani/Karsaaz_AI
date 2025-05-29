export default function Home() {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-purple-100 min-h-screen pt-48">
      <section className="text-center container mx-auto  px-4 sm:px-0 lg:px-0">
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

        {/* Responsive Video Container */}
        <div className="relative w-full  mx-auto mb-8">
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
  );
}
