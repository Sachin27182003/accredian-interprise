import React from 'react';

interface FeatureStepProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  isLast?: boolean;
}

export const FeatureStep = ({ icon, title, subtitle, isLast = false }: FeatureStepProps) => {
  return (
    <div className="relative flex flex-col items-center text-center flex-1">
      {/* Connecting Line */}
      {!isLast && (
        <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-blue-200 z-0"></div>
      )}
      
      {/* Circle Icon */}
      <div className="relative z-10 w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg border-4 border-white mb-4">
        {icon}
      </div>
      
      {/* Text Content */}
      <h4 className="text-sm font-bold text-slate-900 mb-1 px-2">{title}</h4>
      <p className="text-xs text-slate-500 px-4">{subtitle}</p>
    </div>
  );
};