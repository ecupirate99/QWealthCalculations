
import React, { useState } from 'react';
import { CalculatorState, Frequency, CalcMode } from '../types';
import { parseRawNumber, formatCurrency } from '../utils/formatters';

interface Props {
  state: CalculatorState;
  setState: React.Dispatch<React.SetStateAction<CalculatorState>>;
  mode: CalcMode;
}

const InputPanel: React.FC<Props> = ({ state, setState, mode }) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const updateField = (field: keyof CalculatorState, value: any) => {
    setState(prev => ({ ...prev, [field]: value }));
  };

  const InputGroup = ({ label, field, min, max, step, isCurrency = false, isPercent = false }: any) => {
    const value = state[field as keyof CalculatorState] as number;
    
    return (
      <div className="space-y-2 mb-4 md:mb-6">
        <div className="flex justify-between items-center">
          <label className="text-xs md:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">{label}</label>
          <input
            type="text"
            inputMode="decimal"
            value={isCurrency ? formatCurrency(value) : value}
            onChange={(e) => updateField(field, parseRawNumber(e.target.value))}
            className="w-28 md:w-32 text-right border rounded-lg py-1 px-2 md:px-3 text-sm font-black focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-blue-800 dark:text-blue-400"
          />
        </div>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => updateField(field, parseFloat(e.target.value))}
            className="flex-1 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 h-auto flex flex-col transition-colors">
      <h3 className="hidden lg:flex text-lg font-black text-slate-800 dark:text-white mb-6 items-center gap-2">
        <span>⚙️</span> Variables
      </h3>
      
      <div className="space-y-1">
        <InputGroup label="Initial Deposit" field="initialDeposit" min={0} max={1000000} step={1000} isCurrency />
        
        {mode !== CalcMode.GOAL && (
          <InputGroup label="Monthly Contrib." field="monthlyContribution" min={0} max={10000} step={100} isCurrency />
        )}
        
        {mode !== CalcMode.TIME && (
          <InputGroup label="Duration (Years)" field="durationYears" min={1} max={50} step={1} />
        )}
        
        {mode === CalcMode.GOAL || mode === CalcMode.TIME ? (
          <InputGroup label="Target Amount" field="targetAmount" min={1000} max={10000000} step={10000} isCurrency />
        ) : null}

        <InputGroup label="Annual Return (%)" field="annualReturn" min={0} max={20} step={0.1} isPercent />
      </div>

      <div className="mt-4 md:mt-6">
        <button 
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full py-3 flex justify-between items-center text-xs font-black text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors border-t border-slate-100 dark:border-slate-800"
        >
          <span className="flex items-center gap-2">🛠 ADVANCED SETTINGS</span>
          <span className={`transition-transform duration-200 ${showAdvanced ? 'rotate-180' : ''}`}>▼</span>
        </button>
        
        {showAdvanced && (
          <div className="space-y-4 pt-2 pb-2 animate-in fade-in slide-in-from-top-2 duration-300">
             <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Compounding</label>
                <select 
                  value={state.compoundFrequency}
                  onChange={(e) => updateField('compoundFrequency', parseInt(e.target.value))}
                  className="w-full border rounded-lg py-2 px-2 text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                >
                  <option value={Frequency.DAILY}>Daily</option>
                  <option value={Frequency.MONTHLY}>Monthly</option>
                  <option value={Frequency.QUARTERLY}>Quarterly</option>
                  <option value={Frequency.ANNUALLY}>Annually</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Timing</label>
                <select 
                  value={state.contributionTiming}
                  onChange={(e) => updateField('contributionTiming', e.target.value)}
                  className="w-full border rounded-lg py-2 px-2 text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                >
                  <option value="BEGINNING">Beginning</option>
                  <option value="END">End</option>
                </select>
              </div>
            </div>

            <InputGroup label="Escalation (%)" field="annualContributionIncrease" min={0} max={20} step={1} />
            <InputGroup label="Expected Inflation (%)" field="inflationRate" min={0} max={15} step={0.1} />
          </div>
        )}
      </div>

      <div className="mt-4 md:mt-6 p-3 md:p-4 rounded-xl border transition-colors bg-blue-50/50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-900/30">
        <p className="text-[10px] leading-relaxed font-bold text-blue-700 dark:text-blue-400">
          <strong className="text-blue-900 dark:text-blue-300 uppercase tracking-tighter mr-1 font-black">Pro Tip:</strong>
          7% represents historical inflation-adjusted S&P 500 growth.
        </p>
      </div>
    </div>
  );
};

export default InputPanel;
