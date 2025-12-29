
import React from 'react';
import { CalculationResult, CalcMode } from '../types';
import { formatCurrency } from '../utils/formatters';

interface Props {
  result: CalculationResult;
  mode: CalcMode;
}

const SummaryCards: React.FC<Props> = ({ result, mode }) => {
  const cards = [
    {
      title: mode === CalcMode.GOAL ? 'Goal Savings' : 'Total Future Value',
      value: mode === CalcMode.GOAL ? formatCurrency(result.requiredMonthly || 0) : formatCurrency(result.finalBalance),
      icon: mode === CalcMode.GOAL ? '💰' : '💎',
      color: 'blue',
      description: mode === CalcMode.GOAL ? 'Required monthly' : 'Total wealth projection'
    },
    {
      title: 'Your Principal',
      value: formatCurrency(result.totalPrincipal),
      icon: '💵',
      color: 'indigo',
      description: 'Your total capital invested'
    },
    {
      title: 'Wealth Growth',
      value: formatCurrency(result.totalInterest),
      icon: '📈',
      color: 'emerald',
      description: 'Interest earnings'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-8">
      {cards.map((card, idx) => (
        <div 
          key={idx} 
          className={`p-4 md:p-5 rounded-2xl border shadow-sm flex items-center sm:items-start gap-3 md:gap-4 transition-all active:scale-[0.98] cursor-default bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800`}
        >
          <div className={`text-xl md:text-2xl w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors bg-${card.color}-50 dark:bg-${card.color}-900/20 text-${card.color}-600 dark:text-${card.color}-400`}>
            {card.icon}
          </div>
          <div className="overflow-hidden">
            <h4 className="text-[9px] md:text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5 md:mb-1 truncate">{card.title}</h4>
            <div className="text-xl md:text-3xl font-black tabular-nums leading-none truncate text-slate-900 dark:text-white">
              {card.value}
            </div>
            <p className="hidden sm:block text-[10px] text-slate-400 dark:text-slate-500 mt-1 font-medium">{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
