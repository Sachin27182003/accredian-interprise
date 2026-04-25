import React from 'react';

interface ResultCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const ResultCard = ({ icon, title, description }: ResultCardProps) => {
  return (
    <div className="bg-white rounded-xl p-6 border-t-4 border-t-blue-600 shadow-md">
      <div className="text-blue-600 bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
};