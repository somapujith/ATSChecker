import React, { useEffect, useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import { useAnalysisStore } from '../../store/analysisStore';
import { useUIStore } from '../../store/uiStore';
import ScoreCard from './ScoreCard';
import CategoryBreakdown from './CategoryBreakdown';
import IssuesList from './IssuesList';
import StrengthsList from './StrengthsList';
import KeywordHeatmap from './KeywordHeatmap';
import JobMatcher from '../matcher/JobMatcher';
import { analyzeResume } from '../../utils/analysis/atsAnalyzer';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
  const { file, fileName, rawText, metadata } = useResumeStore();
  const setAnalysis = useAnalysisStore(state => state.setAnalysis);
  const { totalScore } = useAnalysisStore();
  const { setLoading, loading, activeTab, setActiveTab } = useUIStore();
  
  const [analyzed, setAnalyzed] = useState(false);

  useEffect(() => {
    // If we have rawText but analysis is empty, we must analyze
    if (rawText && !analyzed) {
      setLoading(true, 'Analyzing your resume...');
      
      // Allow UI to render loading state
      setTimeout(() => {
        const results = analyzeResume(rawText, metadata);
        setAnalysis(results);
        setAnalyzed(true);
        setLoading(false);
      }, 800);
    }
  }, [rawText, analyzed, setAnalysis, setLoading, metadata]);

  useEffect(() => {
    if (rawText && totalScore > 0) setAnalyzed(true);
  }, [totalScore, rawText]);

  if (loading || !analyzed) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-20 px-4">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-6"></div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Analyzing Resume</h2>
        <p className="text-slate-500">Checking ATS compatibility, formatting, and keywords...</p>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="flex-1 bg-slate-50 py-8 px-4">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="container mx-auto max-w-6xl"
      >
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Analysis Results</h1>
            <p className="text-slate-500 text-sm mt-1">File: <span className="font-semibold text-slate-700">{fileName || 'Restored Session'}</span></p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-50 transition">
              Export PDF
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 shadow-sm transition">
              Export Word
            </button>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div variants={itemVariants} className="flex space-x-1 bg-slate-200/50 p-1 rounded-xl mb-8 w-full md:w-fit">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'overview' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('matcher')}
            className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'matcher' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            JD Matcher
          </button>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'overview' ? (
            <motion.div 
              key="overview"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <div className="grid lg:grid-cols-12 gap-6 mb-6">
                <div className="lg:col-span-4 flex flex-col">
                  <ScoreCard />
                </div>
                <div className="lg:col-span-8 flex flex-col">
                  <CategoryBreakdown />
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
                  <IssuesList />
                  <KeywordHeatmap />
                </div>
                
                <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
                  <StrengthsList />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="matcher"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <JobMatcher />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
