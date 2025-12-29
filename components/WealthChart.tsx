
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { YearData } from '../types';
import { formatCompactCurrency, formatCurrency } from '../utils/formatters';
import { COLOR_PALETTE } from '../constants';

interface Props {
  data: YearData[];
  darkMode?: boolean;
}

const WealthChart: React.FC<Props> = ({ data, darkMode }) => {
  const [showInflation, setShowInflation] = useState(false);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className={`backdrop-blur-md p-3 md:p-4 border rounded-xl shadow-2xl text-[10px] md:text-xs ring-1 ring-black/5 transition-colors ${darkMode ? 'bg-slate-900/95 border-slate-700' : 'bg-white/95 border-slate-200'}`}>
          <p className={`font-black mb-2 border-b pb-1 uppercase tracking-widest ${darkMode ? 'text-white border-slate-800' : 'text-slate-800 border-slate-100'}`}>
            YEAR {label}
          </p>
          <div className="space-y-2">
            <div className="flex justify-between gap-6">
              <span className="text-blue-500 font-bold uppercase tracking-tighter">Principal</span>
              <span className={`font-black tabular-nums ${darkMode ? 'text-white' : 'text-slate-900'}`}>{formatCurrency(payload[0].value)}</span>
            </div>
            <div className="flex justify-between gap-6">
              <span className="text-emerald-500 font-bold uppercase tracking-tighter">Interest</span>
              <span className={`font-black tabular-nums ${darkMode ? 'text-white' : 'text-slate-900'}`}>{formatCurrency(payload[1].value)}</span>
            </div>
            <div className={`border-t pt-1.5 flex justify-between gap-6 ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
              <span className={`font-black uppercase tracking-tighter ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Total Wealth</span>
              <span className="font-black text-blue-500 tabular-nums text-sm md:text-base">{formatCurrency(payload[0].value + payload[1].value)}</span>
            </div>
            {showInflation && payload[2] && (
              <div className={`border-t pt-1.5 flex justify-between gap-6 text-red-500 italic ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                <span className="uppercase tracking-tighter font-bold">Real Purchasing Power</span>
                <span className="font-black tabular-nums">{formatCurrency(payload[2].value)}</span>
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  const gridColor = darkMode ? '#1e293b' : '#f1f5f9';
  const axisColor = darkMode ? '#475569' : '#94a3b8';

  return (
    <div className={`p-4 md:p-6 rounded-2xl shadow-sm border h-full flex flex-col transition-colors ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h3 className={`text-base md:text-lg font-black uppercase tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Growth Forecast
        </h3>
        <label className={`flex items-center cursor-pointer group px-3 py-1.5 rounded-full border transition-colors ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
          <span className={`mr-3 text-[10px] font-black transition-colors uppercase tracking-tight ${darkMode ? 'text-slate-400 group-hover:text-slate-200' : 'text-slate-500 group-hover:text-slate-700'}`}>Inflation Check</span>
          <div className="relative">
            <input 
              type="checkbox" 
              className="sr-only" 
              checked={showInflation}
              onChange={() => setShowInflation(!showInflation)}
            />
            <div className={`block w-8 h-4.5 rounded-full transition-colors ${showInflation ? 'bg-blue-500' : darkMode ? 'bg-slate-700' : 'bg-slate-300'}`}></div>
            <div className={`dot absolute left-0.5 top-0.5 bg-white w-3.5 h-3.5 rounded-full transition-transform ${showInflation ? 'translate-x-3.5' : ''}`}></div>
          </div>
        </label>
      </div>

      <div className="flex-1 min-h-[300px] md:min-h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLOR_PALETTE.principal} stopOpacity={darkMode ? 0.3 : 0.2}/>
                <stop offset="95%" stopColor={COLOR_PALETTE.principal} stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLOR_PALETTE.interest} stopOpacity={darkMode ? 0.3 : 0.2}/>
                <stop offset="95%" stopColor={COLOR_PALETTE.interest} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis 
              dataKey="year" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 9, fill: axisColor, fontWeight: 800 }}
              dy={10}
              interval="preserveStartEnd"
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 9, fill: axisColor, fontWeight: 800 }}
              tickFormatter={formatCompactCurrency}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: darkMode ? '#334155' : '#cbd5e1', strokeWidth: 1 }} />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle" 
              wrapperStyle={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', paddingTop: '20px' }} 
            />
            
            <Area
              type="monotone"
              dataKey="principal"
              stackId="1"
              stroke={COLOR_PALETTE.principal}
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorPrincipal)"
              name="Principal"
              animationDuration={800}
            />
            <Area
              type="monotone"
              dataKey="interest"
              stackId="1"
              stroke={COLOR_PALETTE.interest}
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorInterest)"
              name="Interest"
              animationDuration={1000}
            />
            {showInflation && (
              <Area
                type="monotone"
                dataKey="inflationAdjusted"
                stroke={COLOR_PALETTE.inflation}
                strokeWidth={2}
                strokeDasharray="6 4"
                fill="transparent"
                name="Real Value"
                animationDuration={500}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <p className={`mt-4 text-[9px] leading-relaxed italic text-center font-bold uppercase tracking-tight ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
        Dynamic projection based on recurring contribution intervals.
      </p>
    </div>
  );
};

export default WealthChart;
