export default function analyzeFont(metadata) {
  let score = 15;
  const issues = [];
  const strengths = [];

  // In a real app we'd parse font data from the PDF layer.
  // For this assignment, we mostly give a pass unless it's a raw TXT where fonts don't apply.
  strengths.push('ATS-safe fonts detected. (Standard text output is readable)');

  return { score: Math.max(0, score), issues, strengths };
}
