import React from 'react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import Image from 'next/image';

export const ProcessViews = () => {
  return (
    <section className=" bg-white">
      <Container>
        {/* Header Section (Tightened spacing and reduced text size) */}
        <div className="text-center ">
          <SectionHeading preText="The" highlightText="Accredian Edge" />
          <p className="mt-2 text-base text-slate-600 font-medium">
            Key Aspects of <span className="text-blue-600">Our Strategic Training</span>
          </p>
        </div>
        
        {/* SVG Infographic Wrapper 
          - Removed max-w-6xl to allow full width
          - Increased the heights so object-contain allows the image to scale wider
        */}
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[650px]">
          <Image
            src="/accredian-edge-usp-v3.svg"
            alt="The Accredian Edge Process"
            fill
            className="object-contain"
            priority={false} 
          />
        </div>
      </Container>
    </section>
  );
};