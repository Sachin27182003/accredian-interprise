import React from 'react';

interface IconCardProps {
  icon: React.ReactNode;
  title: string;
}

export const IconCard = ({ icon, title }: IconCardProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div className="text-blue-600 mb-4 h-10 w-10 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-slate-800 text-center">{title}</h3>
    </div>
  );
};