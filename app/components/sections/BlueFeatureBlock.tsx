import React from 'react';
import { Container } from '../ui/Container';
import Image from 'next/image';

const skillsList = [
  { 
    title: "Tech Professionals", 
    desc: "Enhance expertise, embrace tech, drive innovation.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-monitor-check w-10 h-10 sm:w-12 sm:h-12 mb-4 text-white"><path d="m9 10 2 2 4-4"></path><rect width="20" height="14" x="2" y="3" rx="2"></rect><path d="M12 17v4"></path><path d="M8 21h8"></path></svg>
  },
  { 
    title: "Non-Tech Professionals", 
    desc: "Adapt digitally, collaborate in tech environments.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-monitor-x w-10 h-10 sm:w-12 sm:h-12 mb-4 text-white"><path d="m14.5 12.5-5-5"></path><path d="m9.5 12.5 5-5"></path><rect width="20" height="14" x="2" y="3" rx="2"></rect><path d="M12 17v4"></path><path d="M8 21h8"></path></svg>
  },
  { 
    title: "Emerging Professionals", 
    desc: "Develop powerful skills for rapid career growth.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap w-10 h-10 sm:w-12 sm:h-12 mb-4 text-white"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path><path d="M22 10v6"></path><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path></svg>
  },
  { 
    title: "Senior Professionals", 
    desc: "Strengthen leadership, enhance strategic decisions.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase w-10 h-10 sm:w-12 sm:h-12 mb-4 text-white"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
  },
];

export const BlueFeatureBlock = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <Container>
        {/* The Blue Card Container */}
        <div className="bg-[#1868DB] rounded-2xl md:rounded-[2rem] p-8 md:p-12 lg:p-16 text-white flex flex-col lg:flex-row relative overflow-hidden shadow-xl">
          
          {/* Left Side: Headings & Image */}
          <div className="w-full lg:w-[45%] flex flex-col relative min-h-[400px] lg:min-h-[450px] mb-12 lg:mb-0">
            {/* Z-index keeps text above the image if they overlap */}
            <div className="relative z-10">
              <p className="text-white text-opacity-90 font-medium mb-2 text-[17px]">
                Who Should Join?
              </p>
              {/* Removed 'truncate' so text wraps naturally */}
              <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold leading-[1.2] tracking-tight pr-4">
                Strategic Skill Enhancement
              </h2>
            </div>
            
            {/* People Image positioned at the bottom left */}
            {/* Increased height so the image scales up beautifully */}
            <div className="absolute bottom-[-2rem] md:bottom-[-3rem] lg:bottom-[-4rem] left-0 md:left-[-1rem] w-full md:w-[85%] h-[320px] md:h-[400px] lg:h-[420px] z-0">
              <Image 
                src="/blue_section.png"
                alt="Professionals" 
                fill 
                className="object-contain object-bottom lg:object-left-bottom"
              />
            </div>
          </div>
          
          {/* Right Side: Skills Grid */}
          <div className="w-full lg:w-[55%] grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12 lg:pl-12 relative z-10">
            {skillsList.map((skill, idx) => (
              <div key={idx} className="flex flex-col items-start">
                {/* SVG Icon */}
                {skill.icon}
                
                {/* Title */}
                <h4 className="font-bold text-lg md:text-[20px] mb-2 text-white">
                  {skill.title}
                </h4>
                
                {/* Description */}
                <p className="text-white text-opacity-80 text-[14px] leading-relaxed max-w-[240px]">
                  {skill.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
};