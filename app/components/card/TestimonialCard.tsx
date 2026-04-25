import React from "react";

interface TestimonialCardProps {
  logoSrc: string;
  quote: string;
}

export const TestimonialCard = ({ logoSrc, quote }: TestimonialCardProps) => {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
      <img
        src={logoSrc}
        alt="Partner Logo"
        className="h-12 object-contain mb-6"
      />
      <p className="text-slate-600 italic text-sm leading-relaxed">
        &ldquo;{quote}&rdquo;
      </p>
    </div>
  );
};
