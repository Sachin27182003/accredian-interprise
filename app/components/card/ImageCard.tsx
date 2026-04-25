import React from 'react';

interface ImageCardProps {
  imageSrc: string;
  title: string;
  description: string;
}

export const ImageCard = ({ imageSrc, title, description }: ImageCardProps) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-100">
      <img src={imageSrc} alt={title} className="w-full h-48 object-cover" />
      <div className="p-5">
        <h3 className="text-lg font-bold text-blue-600 mb-2">{title}</h3>
        <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};