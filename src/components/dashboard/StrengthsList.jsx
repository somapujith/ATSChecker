import React from 'react';
import { useAnalysisStore } from '../../store/analysisStore';
import { CheckCircle } from 'lucide-react';

export default function StrengthsList() {
  const { strengths } = useAnalysisStore();
  
  if (!strengths || strengths.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
        Resume Strengths
      </h3>
      
      <div className="flex flex-col gap-3">
        {strengths.map((strength, index) => (
          <div key={index} className="flex gap-3">
            <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
            <p className="text-sm text-slate-700">{strength}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
