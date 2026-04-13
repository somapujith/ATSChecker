import React from 'react';
import { useAnalysisStore } from '../../store/analysisStore';
import IssueCard from './IssueCard';
import { AlertCircle, AlertTriangle, Info, CheckCircle } from 'lucide-react';

export default function IssuesList() {
  const { issues } = useAnalysisStore();
  
  if (!issues || issues.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-center py-12">
        <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
          <CheckCircle size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">No Issues Found!</h3>
        <p className="text-slate-500">Your resume is perfectly formatted for ATS systems.</p>
      </div>
    );
  }

  // Count by severity
  const critical = issues.filter(i => i.severity === 'critical').length;
  const warnings = issues.filter(i => i.severity === 'warning').length;
  const suggestions = issues.filter(i => i.severity === 'suggestion').length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          Detected Issues <span className="text-sm px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-full">{issues.length}</span>
        </h3>
        
        <div className="flex gap-3 text-sm">
          {critical > 0 && (
            <div className="flex items-center gap-1.5 text-red-600 font-medium">
              <AlertCircle size={16} /> {critical} Critical
            </div>
          )}
          {warnings > 0 && (
            <div className="flex items-center gap-1.5 text-amber-600 font-medium">
              <AlertTriangle size={16} /> {warnings} Warnings
            </div>
          )}
          {suggestions > 0 && (
            <div className="flex items-center gap-1.5 text-blue-600 font-medium">
              <Info size={16} /> {suggestions} Info
            </div>
          )}
        </div>
      </div>
      
      <div className="flex flex-col gap-4">
        {issues.map((issue, index) => (
          <IssueCard key={index} issue={issue} />
        ))}
      </div>
    </div>
  );
}
