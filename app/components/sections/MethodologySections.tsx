import React from 'react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import Image from 'next/image';

// --- INLINE RESULT CARD COMPONENT ---
interface ResultCardProps {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ResultCard = ({ number, icon, title, description }: ResultCardProps) => (
  // Updated background to the Accredian light blue tint and increased vertical padding
  <div className="relative bg-[#F4F8FF] rounded-2xl p-8 py-12 flex flex-col items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-blue-50 hover:shadow-lg transition-shadow h-full w-full overflow-hidden">
    
    {/* Top Left Number Badge: Updated to blue text with a blue border */}
    <div className="absolute top-6 left-6 w-8 h-8 rounded-full border border-blue-200 bg-white flex items-center justify-center text-sm font-bold text-blue-600 shadow-sm z-10">
      {number}
    </div>

    {/* Left Blue Accent Bar: Made slightly thicker and shorter to match screenshot */}
    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-[50%] bg-blue-600 rounded-r-md"></div>

    {/* Right Blue Accent Bar: Made slightly thicker and shorter to match screenshot */}
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-[50%] bg-blue-600 rounded-l-md"></div>

    {/* Blue Circle Icon */}
    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white mb-6 shadow-md relative z-10">
      {icon}
    </div>

    {/* Text Content */}
    <h3 className="text-[19px] font-bold text-slate-900 text-center mb-3">{title}</h3>
    <p className="text-[15px] text-slate-600 text-center leading-relaxed font-medium px-2">{description}</p>
  </div>
);
// ------------------------------------

const deliverySteps = [
  {
    number: "1",
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
    // Updated SVG to the upward trending chart seen in the screenshot
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/><path d="M14 9h5v5"/></svg>
  },
  {
    number: "2",
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
  },
  {
    number: "3",
    title: "Flexible Program Delivery",
    description: "Deliver adaptable programs aligned with industry and organizational needs.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><polygon points="10 8 15 11 10 14 10 8"/></svg>
  }
];

export const MethodologySections = () => {
  return (
    <div className="bg-white">
      
      {/* 1. The CAT Framework Section */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-white via-blue-50 to-white">
        <Container>
          <div className="text-center mb-10 md:mb-14">
            <SectionHeading preText="The" highlightText="CAT" postText="Framework" />
            <p className="mt-3 text-[17px] text-slate-700 font-medium">
              Our Proven Approach to <span className="text-blue-600">Learning Excellence</span>
            </p>
          </div>
          
          {/* Constrained max-width so the infographic doesn't stretch awkwardly on massive screens */}
          <div className="relative w-full max-w-5xl mx-auto h-[250px] sm:h-[300px] md:h-[400px] lg:h-[450px]">
            <Image
              src="/cat-framework.png" 
              alt="The CAT Framework: Concept, Application, Tools"
              fill
              className="object-contain"
            />
          </div>
        </Container>
      </section>

      {/* 2. How We Deliver Results Section */}
      <section className="py-20 md:py-24">
        <Container>
          <div className="text-center mb-16">
            <SectionHeading preText="How We" highlightText="Deliver Results" postText="That Matter?" />
            <p className="mt-3 text-[17px] text-slate-700 font-medium">
              A Structured Three-Step Approach to <span className="text-blue-600">Skill Development</span>
            </p>
          </div>
          
          {/* 3-Column Grid for the Result Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1100px] mx-auto">
            {deliverySteps.map((step, idx) => (
              <ResultCard
                key={idx}
                number={step.number}
                title={step.title}
                description={step.description}
                icon={step.icon}
              />
            ))}
          </div>
        </Container>
      </section>

    </div>
  );
};