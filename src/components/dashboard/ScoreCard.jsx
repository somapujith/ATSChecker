import React from 'react';
import { useAnalysisStore } from '../../store/analysisStore';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function ScoreCard() {
  const { totalScore } = useAnalysisStore();
  
  let color = '#EF4444'; // Red
  let label = 'Needs Work';
  
  if (totalScore >= 80) {
    color = '#10B981'; // Green
    label = 'Excellent';
  } else if (totalScore >= 61) {
    color = '#F59E0B'; // Yellow/Amber
    label = 'Good';
  } else if (totalScore >= 31) {
    color = '#F97316'; // Orange
    label = 'Improvement Needed';
  }

  const data = [
    { name: 'Score', value: totalScore },
    { name: 'Remaining', value: 100 - totalScore }
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-full flex flex-col items-center justify-center relative overflow-hidden">
      <h3 className="text-lg font-semibold text-slate-800 self-start absolute top-6 left-6">ATS Match Score</h3>
      
      <div className="relative w-48 h-48 mt-8">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={90}
              startAngle={180}
              endAngle={0}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
              cornerRadius={10}
            >
              <Cell key="cell-1" fill={color} />
              <Cell key="cell-2" fill="#E2E8F0" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center mt-[-10px]">
          <span className="text-5xl font-extrabold text-slate-800">{totalScore}</span>
          <span className="text-sm font-medium text-slate-500">/ 100</span>
        </div>
      </div>
      
      <div className={`mt-2 px-4 py-1.5 rounded-full text-sm font-bold bg-opacity-10 border`} 
           style={{ backgroundColor: `${color}15`, color: color, borderColor: `${color}30` }}>
        {label}
      </div>
    </div>
  );
}
