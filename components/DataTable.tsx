
import React, { useState } from 'react';
import { YearData } from '../types';
import { formatCurrency } from '../utils/formatters';

interface Props {
  data: YearData[];
  darkMode?: boolean;
}

const DataTable: React.FC<Props> = ({ data, darkMode }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const exportCSV = () => {
    const headers = ['Year', 'Annual Contribution', 'Cumulative Interest', 'Total Balance', 'Real Value (Inflation Adjusted)'];
    const rows = data.map(y => [
      y.year,
      y.annualContribution.toFixed(2),
      y.interest.toFixed(2),
      y.balance.toFixed(2),
      y.inflationAdjusted.toFixed(2)
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "wealth_projection_breakdown.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`mt-10 rounded-2xl border shadow-sm overflow-hidden transition-colors ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
      <div 
        className={`p-6 flex justify-between items-center cursor-pointer transition-colors ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-50'}`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h3 className={`text-lg md:text-xl font-black ${darkMode ? 'text-white' : 'text-slate-800'}`}>Annual Progress Table</h3>
        <div className="flex gap-4 items-center">
          <button 
            onClick={(e) => { e.stopPropagation(); exportCSV(); }}
            className={`text-xs font-black px-4 py-2 rounded-lg transition-all shadow-sm ${darkMode ? 'bg-blue-900/40 text-blue-300 hover:bg-blue-900/60' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'}`}
          >
            📥 EXPORT
          </button>
          <span className={`transition-transform duration-300 text-slate-400 text-lg ${isExpanded ? 'rotate-180' : ''}`}>▼</span>
        </div>
      </div>

      {isExpanded && (
        <div className="overflow-x-auto animate-in slide-in-from-top-4 duration-500">
          <table className="w-full text-left text-sm md:text-base border-t border-slate-100 dark:border-slate-800">
            <thead className={`uppercase text-[11px] md:text-xs font-black tracking-widest ${darkMode ? 'bg-slate-800/50 text-slate-500' : 'bg-slate-50 text-slate-400'}`}>
              <tr>
                <th className="px-6 py-5">Year</th>
                <th className="px-6 py-5 text-right">Contrib.</th>
                <th className="px-6 py-5 text-right">Interest</th>
                <th className="px-6 py-5 text-right">Balance</th>
                <th className="px-6 py-5 text-right">Real Val.</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${darkMode ? 'divide-slate-800' : 'divide-slate-50'}`}>
              {data.map((row) => (
                <tr key={row.year} className={`transition-colors ${darkMode ? 'hover:bg-blue-900/10' : 'hover:bg-blue-50/30'}`}>
                  <td className={`px-6 py-5 font-black whitespace-nowrap ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>Yr {row.year}</td>
                  <td className={`px-6 py-5 text-right font-bold whitespace-nowrap ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{formatCurrency(row.annualContribution)}</td>
                  <td className="px-6 py-5 text-right text-emerald-600 dark:text-emerald-400 font-black whitespace-nowrap">{formatCurrency(row.interest)}</td>
                  <td className={`px-6 py-5 text-right font-black text-base md:text-lg whitespace-nowrap ${darkMode ? 'text-white' : 'text-slate-900'}`}>{formatCurrency(row.balance)}</td>
                  <td className={`px-6 py-5 text-right italic font-bold whitespace-nowrap text-xs md:text-sm ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>{formatCurrency(row.inflationAdjusted)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DataTable;
