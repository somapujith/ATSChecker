import React from 'react';
import { useAnalysisStore } from '../../store/analysisStore';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function CategoryBreakdown() {
  const { scores } = useAnalysisStore();
  
  // Define max possible scores for categories based on weights
  const maxScores = {
    formatting: 25,
    structure: 20,
    keywords: 20,
    font: 15,
    contact: 10,
    readability: 10
  };

  const data = [
    { name: 'Formatting & Layout', score: scores.formatting, max: maxScores.formatting },
    { name: 'Content Structure', score: scores.structure, max: maxScores.structure },
    { name: 'Keyword Optimization', score: scores.keywords, max: maxScores.keywords },
    { name: 'Font Compliance', score: scores.font, max: maxScores.font },
    { name: 'Contact Info', score: scores.contact, max: maxScores.contact },
    { name: 'Readability', score: scores.readability, max: maxScores.readability }
  ].sort((a, b) => b.max - a.max); // Sort by significance
  
  const getBarColor = (score, max) => {
    const ratio = score / max;
    if (ratio >= 0.8) return '#10B981'; // Green
    if (ratio >= 0.6) return '#F59E0B'; // Amber
    return '#EF4444'; // Red
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-full">
      <h3 className="text-lg font-semibold text-slate-800 mb-6">Category Breakdown</h3>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 0, right: 30, left: 40, bottom: 0 }}
          >
            <XAxis type="number" domain={[0, 25]} hide />
            <YAxis 
              type="category" 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#475569', fontSize: 13, fontWeight: 500 }}
              width={140}
            />
            <Tooltip 
              cursor={{ fill: '#F1F5F9' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-slate-800 text-white p-3 rounded-lg shadow-xl text-sm border border-slate-700">
                      <p className="font-semibold mb-1">{data.name}</p>
                      <p>Score: <span className="font-bold">{data.score} / {data.max}</span></p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={16}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.score, entry.max)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
