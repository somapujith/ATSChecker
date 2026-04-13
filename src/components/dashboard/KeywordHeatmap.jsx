import React from 'react';
import { useAnalysisStore } from '../../store/analysisStore';

export default function KeywordHeatmap() {
  const { keywords } = useAnalysisStore();
  const { detected, missing } = keywords || { detected: [], missing: [] };

  if (detected.length === 0 && missing.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Industry Keywords</h3>
          <p className="text-sm text-slate-500 mt-1">Found terminology that ATS algorithms look for.</p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">Detected Keywords</h4>
          <div className="flex flex-wrap gap-2">
            {detected.map((kw, i) => (
              <span key={i} className="px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-medium">
                {kw}
              </span>
            ))}
            {detected.length === 0 && <span className="text-sm text-slate-400">None detected.</span>}
          </div>
        </div>
        
        <div>
          <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">Suggested Keywords</h4>
          <div className="flex flex-wrap gap-2">
            {missing.map((kw, i) => (
              <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 border border-slate-200 rounded-full text-xs font-medium">
                {kw}
              </span>
            ))}
            {missing.length === 0 && <span className="text-sm text-slate-400">None suggested.</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
