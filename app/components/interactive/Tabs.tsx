import React from 'react';

interface TabsProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Tabs = ({ tabs, activeTab, onTabChange }: TabsProps) => {
  return (
    <div className="flex flex-col space-y-2 w-full max-w-xs">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`w-full text-left px-6 py-4 rounded-lg text-sm font-medium transition-colors ${
            activeTab === tab
              ? 'bg-white text-blue-600 shadow-md border-l-4 border-blue-600'
              : 'bg-transparent text-slate-600 hover:bg-slate-50 border-l-4 border-transparent'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};