import React from "react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import Image from "next/image";

// --- INLINE COMPONENT UPDATES FOR PERFECT STYLING ---
const IconCard = ({
  title,
  icon,
}: {
  title: string;
  icon: React.ReactNode;
}) => (
  // Forced flex-col so the icon is ALWAYS above the text, added rounded-2xl
  <div className="flex flex-col items-center justify-center bg-white p-0 py-2 rounded-2xl shadow-[0_20px_20px_rgba(0,0,0,0.08)] border border-slate-300 hover:shadow-lg transition-shadow h-full w-full">
    {icon}
    <h3 className="text-[17px] font-extrabold text-slate-900 text-center">
      {title}
    </h3>
  </div>
);

const ImageCard = ({
  imageSrc,
  title,
  description,
}: {
  imageSrc: string;
  title: string;
  description: string;
}) => (
  // Increased to rounded-[2rem] for the softer look, tweaked shadow
  <div className="bg-white rounded-[2rem] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-slate-50 flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
    {/* Increased image height from h-44 to h-[220px] */}
    <div className="relative w-full h-[220px]">
      <Image src={imageSrc} alt={title} fill className="object-cover" />
    </div>
    {/* Increased padding around text */}
    <div className="p-8 text-center flex flex-col flex-grow items-center">
      <h3 className="text-lg md:text-[19px] font-bold text-blue-600 mb-3">
        {title}
      </h3>
      <p className="text-[15px] text-slate-600 font-medium leading-relaxed">
        {description}
      </p>
    </div>
  </div>
);
// ----------------------------------------------------

// Cleaned up the hardcoded classes inside these SVGs to ensure they are always w-12 h-12 and have a bottom margin.
const domains = [
  {
    title: "Product & Innovation Hub",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600 w-12 h-12 mb-5"
      >
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
        <path d="M9 18h6"></path>
        <path d="M10 22h4"></path>
      </svg>
    ),
  },
  {
    title: "Gen-AI Mastery",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600 w-12 h-12 mb-5"
      >
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"></path>
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"></path>
        <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"></path>
        <path d="M17.599 6.5a3 3 0 0 0 .399-1.375"></path>
        <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"></path>
        <path d="M3.477 10.896a4 4 0 0 1 .585-.396"></path>
        <path d="M19.938 10.5a4 4 0 0 1 .585.396"></path>
        <path d="M6 18a4 4 0 0 1-1.967-.516"></path>
        <path d="M19.967 17.484A4 4 0 0 1 18 18"></path>
      </svg>
    ),
  },
  {
    title: "Leadership Elevation",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600 w-12 h-12 mb-5"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    ),
  },
  {
    title: "Tech & Data Insights",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600 w-12 h-12 mb-5"
      >
        <line x1="12" x2="12" y1="20" y2="10"></line>
        <line x1="18" x2="18" y1="20" y2="4"></line>
        <line x1="6" x2="6" y1="20" y2="16"></line>
      </svg>
    ),
  },
  {
    title: "Operations Excellence",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600 w-12 h-12 mb-5"
      >
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>
    ),
  },
  {
    title: "Digital Enterprise",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600 w-12 h-12 mb-5"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
        <path d="M2 12h20"></path>
      </svg>
    ),
  },
  {
    title: "Fintech Innovation Lab",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600 w-12 h-12 mb-5"
      >
        <rect width="20" height="12" x="2" y="6" rx="2"></rect>
        <circle cx="12" cy="12" r="2"></circle>
        <path d="M6 12h.01M18 12h.01"></path>
      </svg>
    ),
  },
];

const courses = [
  {
    title: "Program Specific",
    description: "Certificate, Executive, Post Graduate Certificate",
    image: "/program.png",
  },
  {
    title: "Industry Specific",
    description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    image: "/industry.png",
  },
  {
    title: "Topic Specific",
    description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    image: "/topic.png",
  },
  {
    title: "Level Specific",
    description: "Senior Leadership, Mid-Career Professionals, Freshers",
    image: "/level.png",
  },
];

export const GridSections = () => {
  return (
    <div className="bg-white py-20 space-y-28">
      {/* 1. Domain Expertise */}
      <section>
        <Container>
          <div className="text-center mb-14">
            <SectionHeading preText="Our" highlightText="Domain Expertise" />
            <p className="mt-4 text-[17px] text-slate-700 font-medium">
              <span className="text-blue-600">Specialized Programs</span>{" "}
              Designed to Fuel Innovation
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 max-w-[1100px] mx-auto">
            {domains.map((domain, idx) => (
              <div
                key={idx}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-sm flex"
              >
                <IconCard title={domain.title} icon={domain.icon} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. Course Segmentation */}
      <section>
        <Container>
          <div className="text-center mb-14">
            <SectionHeading
              preText="Tailored"
              highlightText="Course Segmentation"
            />
            <p className="mt-4 text-[17px] text-slate-700 font-medium">
              Explore <span className="text-blue-600">Custom-fit Courses</span>{" "}
              Designed to Address Every Professional Focus
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.map((course, idx) => (
              <ImageCard
                key={idx}
                title={course.title}
                description={course.description}
                imageSrc={course.image}
              />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};
