import React, { useState, useMemo } from 'react';
import { MOVEMENT_CONFIGS } from './constants';
import { MovementType, RomState, CalculationResult } from './types';
import { calculateMovementScore, calculateTotalRomScore } from './utils/calculator';
import MotionInput from './components/MotionInput';
import ScoreSummary from './components/ScoreSummary';
import { Calculator, FileText, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  // Initial state for all 5 inputs
  const [degrees, setDegrees] = useState<RomState>({
    [MovementType.Flexion]: 0,
    [MovementType.Abduction]: 0,
    [MovementType.ExtRotation]: 0,
    [MovementType.IntRotation]: 0,
    [MovementType.Adduction]: 0,
  });

  // Derived state: Calculate results for all inputs
  const results = useMemo(() => {
    const res: Record<string, CalculationResult> = {};
    MOVEMENT_CONFIGS.forEach((config) => {
      res[config.id] = calculateMovementScore(degrees[config.id], config);
    });
    return res;
  }, [degrees]);

  // Derived state: Total score
  const totalScore = useMemo(() => {
    return calculateTotalRomScore(Object.values(results));
  }, [results]);

  const handleDegreeChange = (id: MovementType, val: number) => {
    setDegrees((prev) => ({
      ...prev,
      [id]: val,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-200">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">Harris 评分计算器</h1>
              <p className="text-xs text-slate-500 font-medium">关节活动范围 (ROM) 专项评估</p>
            </div>
          </div>
          <a 
            href="https://pubmed.ncbi.nlm.nih.gov/5783124/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-sm text-indigo-600 font-medium hover:text-indigo-800 transition-colors"
          >
            <span>文献参考</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
              <FileText className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800 leading-relaxed">
                <p className="font-semibold mb-1">评分说明</p>
                <p>请输入各项关节活动的测量度数。系统将根据Harris Hip Score标准自动计算指数值（Index）及最终得分。</p>
                <p className="mt-1 opacity-80 text-xs">注：伸展内旋（Internal Rotation）在Harris标准评分中系数通常为0。</p>
              </div>
            </div>

            {MOVEMENT_CONFIGS.map((config) => (
              <MotionInput
                key={config.id}
                config={config}
                value={degrees[config.id]}
                onChange={(val) => handleDegreeChange(config.id, val)}
                result={results[config.id]}
              />
            ))}
          </div>

          {/* Right Column: Results (Sticky) */}
          <div className="lg:col-span-4">
            <ScoreSummary results={results} totalScore={totalScore} />
            
            <div className="mt-8 text-xs text-slate-400 leading-relaxed px-2">
              <p className="font-semibold text-slate-500 mb-2">计算参考标准：</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>依据 W.H. Harris (1969) JBJS 提出的原始评分标准。</li>
                <li>总指数得分 = 各分项指数之和。</li>
                <li>最终 ROM 得分 = 总指数 × 0.05。</li>
                <li>满分为 5 分。</li>
              </ul>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;