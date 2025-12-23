import React from 'react';
import { CalculationResult } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { AlertCircle } from 'lucide-react';

interface Props {
  results: Record<string, CalculationResult>;
  totalScore: number;
}

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#14b8a6'];

const ScoreSummary: React.FC<Props> = ({ results, totalScore }) => {
  const sumIndices = (Object.values(results) as CalculationResult[]).reduce((acc, r) => acc + r.indexScore, 0);
  const rawCalculatedScore = sumIndices * 0.05;
  const isCapped = rawCalculatedScore > 5.001;
  
  const data = Object.keys(results).map((key, index) => ({
    name: key, // We will map this to label in render
    value: results[key as any].indexScore,
    label: results[key as any].degrees + '°',
  })).filter(d => d.value > 0);

  return (
    <div className="sticky top-6">
      <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        
        <h2 className="text-slate-400 text-sm font-semibold uppercase tracking-widest mb-1">
          ROM 总评分 (0-5分)
        </h2>
        <div className="flex flex-col gap-1 mb-6 relative z-10">
            <div className="flex items-baseline gap-2">
                <span className="text-5xl font-extrabold tracking-tight text-white">
                    {totalScore.toFixed(2)}
                </span>
                <span className="text-slate-400 font-medium">/ 5.00</span>
            </div>
            {isCapped && (
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-medium bg-amber-400/10 py-1 px-2 rounded w-fit mt-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>已达评分上限 (原计算值 {rawCalculatedScore.toFixed(3)})</span>
                </div>
            )}
        </div>

        <div className="space-y-3 relative z-10">
          <div className="flex justify-between text-sm text-slate-300 border-b border-slate-700 pb-2">
            <span>指数总和 (Index Sum)</span>
            <span className="font-mono text-white">{sumIndices.toFixed(1)}</span>
          </div>
          <div className="flex justify-between text-sm text-slate-300">
            <span>系数 (Multiplier)</span>
            <span className="font-mono text-white">× 0.05</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 mt-6 rounded-2xl border border-slate-200 shadow-sm hidden lg:block">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">得分构成分析</h3>
        <div className="h-48 w-full">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                    formatter={(value: number) => value.toFixed(1)}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400 text-sm">
              输入度数查看图表
            </div>
          )}
        </div>
        <p className="text-center text-xs text-slate-400 mt-2">各部位指数得分占比</p>
      </div>
    </div>
  );
};

export default ScoreSummary;