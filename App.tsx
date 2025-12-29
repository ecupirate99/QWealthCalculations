
import React, { useState, useEffect } from 'react';
import { CalcMode, CalculatorState } from './types';
import { DEFAULT_STATE } from './constants';
import { useWealthCalculator } from './hooks/useWealthCalculator';
import TabNavigation from './components/TabNavigation';
import InputPanel from './components/InputPanel';
import WealthChart from './components/WealthChart';
import SummaryCards from './components/SummaryCards';
import DataTable from './components/DataTable';

const App: React.FC = () => {
  const [mode, setMode] = useState<CalcMode>(CalcMode.GROWTH);
  const [state, setState] = useState<CalculatorState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInputExpanded, setIsInputExpanded] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  // Result calculation
  const result = useWealthCalculator(state, mode);

  // Initial animation and theme management
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} pb-12 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Header */}
      <header className={`border-b transition-colors duration-300 sticky top-0 z-30 ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-100'} backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 md:gap-3">
            <div className={`w-fit px-3 h-8 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center text-white font-black text-sm md:text-base shadow-lg transition-all ${darkMode ? 'bg-blue-500 shadow-blue-900/40' : 'bg-blue-600 shadow-blue-200'}`}>
              Q-WC
            </div>
            <div>
              <h1 className={`text-sm md:text-lg font-black leading-tight transition-colors ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Quintin's Wealth Calculations
              </h1>
              <p className={`text-[8px] md:text-[10px] uppercase font-bold tracking-widest ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                Premium Finance Modeler
              </p>
            </div>
          </div>
          
          <div className="flex gap-3 md:gap-4 items-center">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-all hover:scale-110 active:scale-95 ${darkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-100 text-slate-600'}`}
              aria-label="Toggle Theme"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button className={`hidden sm:block text-[10px] md:text-xs font-bold px-4 py-2 rounded-lg transition-all shadow-sm ${darkMode ? 'bg-white text-slate-900 hover:bg-slate-200' : 'bg-slate-800 text-white hover:bg-slate-700'}`}>
              Save Scenario
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 pt-6 md:pt-10">
        <TabNavigation activeMode={mode} onModeChange={setMode} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Sidebar: Inputs */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24 z-20">
            <div className="lg:hidden mb-2">
               <button 
                 onClick={() => setIsInputExpanded(!isInputExpanded)}
                 className={`w-full border rounded-xl py-3 px-4 flex justify-between items-center text-sm font-bold shadow-sm transition-all ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-700'}`}
               >
                 <span className="flex items-center gap-2">⚙️ {isInputExpanded ? 'Hide' : 'Edit'} Parameters</span>
                 <span className={`transition-transform duration-300 ${isInputExpanded ? 'rotate-180' : ''}`}>▼</span>
               </button>
            </div>
            
            <div className={`${isInputExpanded ? 'block' : 'hidden'} lg:block transition-all duration-300 animate-in fade-in slide-in-from-top-4`}>
              <InputPanel state={state} setState={setState} mode={mode} />
            </div>
          </aside>

          {/* Main: Analysis */}
          <section className="lg:col-span-8 space-y-6">
            <SummaryCards result={result} mode={mode} />
            
            <div className="grid grid-cols-1 gap-6">
              <WealthChart data={result.yearlyBreakdown} darkMode={darkMode} />
            </div>

            <DataTable data={result.yearlyBreakdown} darkMode={darkMode} />
          </section>
        </div>
      </main>

      {/* Mobile Sticky Shortcut Button */}
      <div className="lg:hidden fixed bottom-6 right-6 z-40">
        <button 
          onClick={() => {
            setIsInputExpanded(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all ${darkMode ? 'bg-blue-500' : 'bg-blue-600'} text-white`}
          title="Back to Results"
        >
          <span className="text-xl">📊</span>
        </button>
      </div>

      {/* Footer */}
      <footer className={`mt-20 border-t py-10 transition-colors ${darkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className={`${darkMode ? 'text-slate-600' : 'text-slate-400'} text-xs md:text-sm`}>
            Quintin's Wealth Calculations &copy; 2024. Designed for local financial modeling. No data leaves your device.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
