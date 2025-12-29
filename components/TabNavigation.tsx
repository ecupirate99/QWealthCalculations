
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
    <div className="flex flex-col space-y-4 mb-6 md:mb-10">
      <div className="flex p-1.5 rounded-2xl w-full max-w-lg mx-auto shadow-inner bg-slate-200/70 dark:bg-slate-900 border dark:border-slate-800">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onModeChange(tab.id)}
            className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-black transition-all duration-300 flex items-center justify-center gap-2 ${
              activeMode === tab.id
                ? 'bg-white dark:bg-slate-700 text-blue-800 dark:text-white shadow-md transform scale-[1.02]'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100/50 dark:hover:bg-slate-800'
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            <span className="inline">{tab.label}</span>
          </button>
        ))}
      </div>
      <p className="text-center text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest px-4">
        {activeTabDesc}
      </p>
    </div>
  );
};

export default TabNavigation;
