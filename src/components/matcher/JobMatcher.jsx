import React, { useState } from 'react';
import { useJDStore } from '../../store/jdStore';
import { useResumeStore } from '../../store/resumeStore';
import { motion } from 'framer-motion';
import nlp from 'compromise';

export default function JobMatcher() {
  const { jobDescriptionText, setJD, matchScore, setMatchScore } = useJDStore();
  const { rawText } = useResumeStore();
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleMatch = () => {
    if (!jobDescriptionText) return;
    setAnalyzing(true);

    setTimeout(() => {
      // Very basic NLP extraction of JD vs Resume
      const jdDoc = nlp(jobDescriptionText);
      const resDoc = nlp(rawText);

      // Extract important nouns/verbs from JD
      const jdKeywords = jdDoc.nouns().out('array').map(w => w.toLowerCase());
      // Deduplicate
      const uniqueJd = [...new Set(jdKeywords)].filter(w => w.length > 3);
      
      let matches = [];
      let missing = [];

      uniqueJd.forEach(kw => {
        if (resDoc.match(kw).found || rawText.toLowerCase().includes(kw)) {
          matches.push(kw);
        } else {
          missing.push(kw);
        }
      });

      const score = Math.round((matches.length / uniqueJd.length) * 100) || 0;
      setMatchScore(score);
      setResults({ matches, missing });
      setAnalyzing(false);
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
    >
      <h3 className="text-xl font-bold text-slate-800 mb-4">Job Description Matcher</h3>
      <p className="text-slate-600 mb-6">Paste the job description you are applying for to see how well your resume aligns with its requirements.</p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="flex flex-col">
          <textarea 
            className="w-full h-64 border border-slate-300 rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none mb-4"
            placeholder="Paste Job Description here..."
            value={jobDescriptionText}
            onChange={(e) => setJD(e.target.value)}
          />
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors w-full disabled:bg-blue-300 shadow-sm"
            onClick={handleMatch}
            disabled={!jobDescriptionText || analyzing}
          >
            {analyzing ? 'Analyzing Match...' : 'Calculate ATS Match'}
          </button>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center relative overflow-hidden">
          {analyzing ? (
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
              <p className="text-slate-500 font-medium">Computing semantics...</p>
            </div>
          ) : results ? (
            <div className="w-full h-full flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-bold text-slate-700">Match Results</h4>
                <div className={`px-4 py-1.5 rounded-full font-bold text-lg ${matchScore > 75 ? 'bg-green-100 text-green-700' : matchScore > 50 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                  {matchScore}% Match
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto">
                <div className="mb-4">
                  <h5 className="text-xs font-bold text-slate-500 uppercase mb-2 border-b pb-1">Matched Concepts</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {results.matches.slice(0, 15).map(m => (
                      <span key={m} className="px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 rounded text-xs">{m}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-500 uppercase mb-2 border-b pb-1">Missing Concepts</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {results.missing.slice(0, 15).map(m => (
                      <span key={m} className="px-2 py-0.5 bg-red-50 text-red-700 border border-red-200 rounded text-xs">{m}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
             <div className="text-center opacity-50">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-slate-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
               </svg>
               <p className="text-slate-600 font-medium">Ready to analyze</p>
               <p className="text-sm text-slate-400 mt-1">Paste a job description to begin</p>
             </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
