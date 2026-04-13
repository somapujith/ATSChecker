import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, Info, ChevronDown, ChevronUp } from 'lucide-react';

export default function IssueCard({ issue }) {
  const [expanded, setExpanded] = useState(false);
  
  const getSeverityStyle = (severity) => {
    switch(severity) {
      case 'critical':
        return { icon: <AlertCircle size={20} />, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' };
      case 'warning':
        return { icon: <AlertTriangle size={20} />, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' };
      case 'suggestion':
        return { icon: <Info size={20} />, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' };
      default:
        return { icon: <Info size={20} />, color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-100' };
    }
  };

  const style = getSeverityStyle(issue.severity);

  return (
    <div className={`rounded-xl border ${style.border} overflow-hidden transition-all duration-200 ${expanded ? 'shadow-md' : 'shadow-sm'}`}>
      <div 
        className={`p-4 ${style.bg} flex items-start gap-3 cursor-pointer select-none`}
        onClick={() => setExpanded(!expanded)}
      >
        <div className={`mt-0.5 ${style.color}`}>
          {style.icon}
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-slate-800">{issue.title}</h4>
          <p className="text-sm text-slate-600 mt-1">{issue.description}</p>
        </div>
        <button className={`text-slate-400 hover:${style.color}`}>
          {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>
      
      {expanded && (
        <div className="p-4 bg-white border-t border-slate-100">
          <div className="mb-4">
            <h5 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Recommendation</h5>
            <p className="text-sm text-slate-600">{issue.recommendation}</p>
          </div>
          
          {(issue.before || issue.after) && (
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              {issue.before && (
                <div className="rounded-lg overflow-hidden border border-red-100">
                  <div className="bg-red-50 py-1.5 px-3 text-xs font-bold text-red-700 border-b border-red-100 uppercase">Don't Do This</div>
                  <pre className="p-3 text-xs bg-slate-50 text-slate-600 overflow-x-auto">
                    <code>{issue.before}</code>
                  </pre>
                </div>
              )}
              {issue.after && (
                <div className="rounded-lg overflow-hidden border border-green-100">
                  <div className="bg-green-50 py-1.5 px-3 text-xs font-bold text-green-700 border-b border-green-100 uppercase">Do This</div>
                  <pre className="p-3 text-xs bg-slate-50 text-slate-600 overflow-x-auto">
                    <code>{issue.after}</code>
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
