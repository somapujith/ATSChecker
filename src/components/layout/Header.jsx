import React from 'react';
import { useResumeStore } from '../../store/resumeStore';
import { useUIStore } from '../../store/uiStore';
import { FileText, RefreshCw } from 'lucide-react';

export default function Header() {
  const { file, clearResume } = useResumeStore();
  const { clearAnalysis } = useUIStore(state => ({ clearAnalysis: () => state.setError(null) }));

  const handleReset = () => {
    clearResume();
    clearAnalysis();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
          <div className="bg-blue-600 text-white p-1.5 rounded-lg">
            <FileText size={24} />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">ATS Checker</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Guidelines</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Features</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">FAQ</a>
        </nav>

        <div className="flex items-center">
          {file && (
             <button 
               onClick={handleReset}
               className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-red-600 transition-colors"
             >
               <RefreshCw size={16} />
               <span>Start Over</span>
             </button>
          )}
          {!file && (
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm">
              Upload Resume
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
