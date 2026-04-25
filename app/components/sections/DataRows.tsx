import React from 'react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import Image from 'next/image';
import { StatCard } from '../card/StatCard';

// Track Record Data
const statsData = [
  { number: '10K+', label: 'Professionals Trained For Exceptional Career Success' },
  { number: '200+', label: 'Sessions Delivered With Unmatched Learning Excellence' },
  { number: '5K+', label: 'Active Learners Engaged In Dynamic Courses' }
];

// Partnerships Data referencing your public folder images
const partnersData = [
  { src: '/reliance.png', alt: 'Reliance Industries Limited' },
  { src: '/hcl.png', alt: 'HCL' },
  { src: '/ibm.png', alt: 'IBM' },
  { src: '/crif.png', alt: 'CRIF' },
  { src: '/adp.svg', alt: 'ADP' },
  { src: '/bayer.png', alt: 'Bayer' }
];

export const DataRows = () => {
  return (
    <>
      {/* Track Record Section */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <SectionHeading preText="Our" highlightText="Track Record" />
            <p className="mt-4 text-lg text-slate-600 font-medium">
              The Numbers Behind <span className="text-blue-600">Our Success</span>
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 md:gap-y-0 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {statsData.map((stat, index) => (
              <StatCard key={index} number={stat.number} label={stat.label} />
            ))}
          </div>
        </Container>
      </section>

      {/* Partnerships Section */}
      <section className="pb-24 pt-10 bg-white">
        <Container>
          {/* Header wrapper to center both heading and subheading */}
          <div className="text-center mb-16">
            <SectionHeading preText="Our Proven" highlightText="Partnerships" />
            <p className="mt-4 text-lg text-slate-600 font-medium">
              Successful Collaborations With the <span className="text-blue-600">Industry’s Best</span>
            </p>
          </div>
          
          {/* Logo Grid: Adjusted gaps and widths to fit all 6 on one row for large screens */}
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-10 lg:gap-14 xl:gap-16 px-4">
            {partnersData.map((partner, idx) => (
              <div key={idx} className="relative w-24 h-12 sm:w-28 sm:h-14 md:w-32 md:h-16 lg:w-36 lg:h-16 transition-transform hover:scale-105 duration-300">
                <Image
                  src={partner.src}
                  alt={partner.alt}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};