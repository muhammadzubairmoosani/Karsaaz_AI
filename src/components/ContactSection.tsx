"use client";
import React from "react";
import Image from "next/image";
import Lottie from "lottie-react";
import robotAnimation from "../../public/robot.json";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="py-20 relative overflow-hidden min-h-[800px]"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/download2.png"
          alt="Get in Touch Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get in touch
          </h2>
          <p className="text-white text-lg max-w-3xl mx-auto opacity-90">
            Reach out, and let&apos;s create a universe of possibilities
            together!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8">
          {/* Left Side - Contact Form */}
          <div>
            <div className="mb-8">
              <h3 className="text-white text-3xl font-semibold mb-4">
                Let&apos;s connect constellations
              </h3>
              <p className="opacity-80  text-white text-[21px] font-normal">
                Let&apos;s align our constellations! Reach out and let the magic
                of collaboration illuminate our skies.
              </p>
            </div>

            <form className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    placeholder="First Name"
                    className="px-3.5 py-3 bg-gradient-to-br from-white/50 to-white/20 rounded outline-1 outline-offset-[-0.50px] outline-white/50 inline-flex flex-col justify-center items-start gap-2.5 w-full"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="px-3.5 py-3 bg-gradient-to-br from-white/50 to-white/20 rounded outline-1 outline-offset-[-0.50px] outline-white/50 inline-flex flex-col justify-center items-start gap-2.5 w-full"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="px-3.5 py-3 bg-gradient-to-br from-white/50 to-white/20 rounded outline-1 outline-offset-[-0.50px] outline-white/50 inline-flex flex-col justify-center items-start gap-2.5 w-full"
                />
              </div>

              {/* Phone */}
              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="px-3.5 py-3 bg-gradient-to-br from-white/50 to-white/20 rounded outline-1 outline-offset-[-0.50px] outline-white/50 inline-flex flex-col justify-center items-start gap-2.5 w-full"
                />
              </div>

              {/* Message */}
              <div>
                <textarea
                  placeholder="Message"
                  rows={4}
                  className="px-3.5 py-3 bg-gradient-to-br from-white/50 to-white/20 rounded outline-1 outline-offset-[-0.50px] outline-white/50 inline-flex flex-col justify-center items-start gap-2.5 w-full"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  className="w-full h-14 px-2.5 py-3 bg-white rounded-[36.76px] inline-flex justify-center items-center gap-2.5 text-violet-500 text-lg font-semibold"
                >
                  Send
                </button>
              </div>
            </form>
          </div>

          {/* Right Side - Contact Details */}
          <div className="space-y-8 h-full">
            <div className="h-full relative">
              {/* Robot/AI Character placeholder */}
              <div className="hidden lg:flex justify-center mb-8 w-full absolute -top-17 ">
                <Lottie animationData={robotAnimation} loop={true} />
              </div>

              {/* Contact Details Card */}
              <div className="bg-gradient-to-br from-white/20 to-white/10 rounded-[41px] outline outline-[1.50px] outline-offset-[-0.75px] outline-white/50 backdrop-blur-[20px] lg:absolute right-0 bottom-0 w-full p-8">
                <h3 className="text-white text-2xl font-semibold mb-8">
                  Contacts Details
                </h3>

                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <span className="opacity-80 justify-start text-white text-lg font-normal">
                      +44 7365 605535
                    </span>
                  </div>

                  {/* Email */}
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <span className="opacity-80 justify-start text-white text-lg font-normal">
                      info@karsaazai.com
                    </span>
                  </div>

                  {/* Address */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center mt-1">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div className="opacity-80 justify-start text-white text-lg font-normal">
                      <p>85 Great Portland Street, First Floor,</p>
                      <p>London, W1W 7LT, United Kingdom</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
