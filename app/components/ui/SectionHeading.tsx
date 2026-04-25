import React from 'react';

interface SectionHeadingProps {
  preText?: string;
  highlightText: string;
  postText?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionHeading = ({ 
  preText, 
  highlightText, 
  postText, 
  align = 'center',
  className = ''
}: SectionHeadingProps) => {
  const alignments = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <h2 className={`text-3xl md:text-4xl font-bold text-slate-900 ${alignments[align]} ${className}`}>
      {preText && <span>{preText} </span>}
      <span className="text-blue-600">{highlightText}</span>
      {postText && <span> {postText}</span>}
    </h2>
  );
};