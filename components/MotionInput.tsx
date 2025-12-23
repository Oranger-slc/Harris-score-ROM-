import React from 'react';
import { MovementConfig, CalculationResult } from '../types';
import { Info, CheckCircle2 } from 'lucide-react';

interface Props {
  config: MovementConfig;
  value: number;
  onChange: (val: number) => void;
  result: CalculationResult;
}

const MotionInput: React.FC<Props> = ({ config, value, onChange, result }) => {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
      <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            {config.label}
            {result.indexScore > 0 && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
          </h3>
          <p className="text-xs text-slate-500 mt-1 bg-slate-100 inline-block px-2 py-1 rounded">
            规则: {config.description}
          </p>
        </div>
        <div className="flex flex-col items-end">
            <span className="text-sm text-slate-500 uppercase tracking-wider font-bold">指数得分</span>
            <span className="text-2xl font-bold text-indigo-600 tabular-nums">
              {result.indexScore.toFixed(1)}
            </span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex-grow">
          <input
            type="range"
            min="0"
            max={config.maxInput}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
          <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium">
            <span>0°</span>
            <span>{config.maxInput / 2}°</span>
            <span>{config.maxInput}°</span>
          </div>
        </div>
        
        <div className="relative group">
            <input
            type="number"
            min="0"
            max="180"
            value={value}
            onChange={(e) => {
                const val = Math.max(0, Math.min(180, Number(e.target.value)));
                onChange(val);
            }}
            className="w-24 px-3 py-2 text-right text-lg font-bold border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
            />
            <span className="absolute right-8 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                °
            </span>
        </div>
      </div>
    </div>
  );
};

export default MotionInput;