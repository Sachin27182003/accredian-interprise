import React from 'react';

interface StatCardProps {
  number: string;
  label: string;
}

export const StatCard = ({ number, label }: StatCardProps) => {
  return (
    <div className="flex flex-col items-center justify-start px-6 text-center">
      {/* Light blue pill container for the number */}
      <div className="bg-[#F4F8FF] text-blue-600 font-bold text-2xl md:text-3xl px-10 py-3 rounded-full mb-6 inline-block">
        {number}
      </div>
      {/* Label text */}
      <p className="text-[15px] font-semibold text-slate-800 leading-relaxed max-w-[260px]">
        {label}
      </p>
    </div>
  );
};