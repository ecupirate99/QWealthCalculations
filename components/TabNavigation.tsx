
import React from 'react';
import { CalcMode } from '../types';

interface Props {
  activeMode: CalcMode;
  onModeChange: (mode: CalcMode) => void;
}

const TabNavigation: React.FC<Props> = ({ activeMode, onModeChange }) => {
  const tabs = [
    { id: CalcMode.GROWTH, label: 'Growth', icon: '📈' },
    { id: CalcMode.GOAL, label: 'Goal', icon: '🎯' },
    { id: CalcMode.TIME, label: 'Time', icon: '⏳' },
  ];

  const activeTabDesc = activeMode === CalcMode.GROWTH ? 'See how wealth grows over time' : 
                        activeMode === CalcMode.GOAL ? 'Find how much to save monthly' : 
                        'Calculate years to reach goal';

  return (
    <div className="flex flex-col space-y-3 md:space-y-4 mb-6 md:mb-8">
      <div className="flex p-1 rounded-xl w-full max-w-lg mx-auto shadow-inner bg-slate-200/70 dark:bg-slate-900 border dark:border-slate-800">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onModeChange(tab.id)}
            className={`flex-1 py-2 md:py-2.5 px-2 md:px-4 rounded-lg text-xs md:text-sm font-black transition-all duration-300 flex items-center justify-center gap-1.5 ${
              activeMode === tab.id
                ? 'bg-white dark:bg-slate-700 text-blue-800 dark:text-white shadow-md transform scale-[1.02]'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span className="text-base">{tab.icon}</span>
            <span className="inline">{tab.label}</span>
          </button>
        ))}
      </div>
      <p className="text-center text-[10px] md:text-xs font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest">
        {activeTabDesc}
      </p>
    </div>
  );
};

export default TabNavigation;
