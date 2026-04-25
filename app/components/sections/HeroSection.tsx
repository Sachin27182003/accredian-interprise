import React from "react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import Image from "next/image";

export const HeroSection = () => {
  return (
    <section className="pt-10 pb-16 bg-white">
      <Container>
        {/* Master Card Container */}
        {/* FIX 1: Removed the border and swapped the halo shadow for a soft, natural drop shadow */}
        {/* Master Card Container */}
        {/* Master Card Container */}
<div className="relative flex flex-col lg:flex-row items-stretch bg-[#F4F8FF] rounded-[2.5rem] border border-blue-50 shadow-[0_0_50px_rgb(0,0,0,0.15)] overflow-hidden">
          {/* Left Content (Text) */}
          <div className="w-full lg:w-[55%] p-8 md:p-12 lg:p-16 xl:py-20 flex flex-col justify-center relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-slate-900 leading-[1.15] tracking-tight mb-6">
              Next-Gen <span className="text-blue-600">Expertise</span>
              <br />
              For Your <span className="text-blue-600">Enterprise</span>
            </h1>

            <p className="text-lg text-slate-800 font-medium max-w-[400px] mb-8 leading-relaxed">
              Cultivate high-performance teams through expert learning.
            </p>

            {/* Checkmarks */}
            <div className="flex flex-wrap items-center gap-y-4 gap-x-6 mb-10">
              {[
                "Tailored Solutions",
                "Industry Insights",
                "Expert Guidance",
              ].map((text, idx) => (
                <div
                  key={idx}
                  className="flex items-center text-sm font-medium text-slate-700"
                >
                  {/* FIX 2: Swapped the SVG path to the hollow circled-check to match the original */}
                  <svg
                    className="w-5 h-5 text-green-500 mr-2 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {text}
                </div>
              ))}
            </div>

            <div>
              {/* Removed the heavy shadow from the button for a cleaner, flatter look */}
              <Button
                size="md"
                className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
              >
                Enquire Now
              </Button>
            </div>
          </div>

          {/* Right Image Container */}
          <div className="w-full lg:w-[45%] min-h-[350px] sm:min-h-[450px] lg:min-h-auto relative z-0 mt-8 lg:mt-0">
            <Image
              src="/hero.png"
              fill
              className="object-contain object-bottom lg:object-bottom"
              alt="Accredian Professionals"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
