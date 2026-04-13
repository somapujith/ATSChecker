export default function analyzeReadability(text) {
  let score = 10;
  const issues = [];
  const strengths = [];

  const words = text.split(/\s+/).filter(w => w.length > 0).length;
  const sentences = text.split(/[.!?]+/).filter(s => s.length > 5).length;
  // Approximation of reading grade level using pseudo Flesch-Kincaid
  const readingLevel = sentences > 0 ? Math.round((words / sentences) * 0.39 + 5) : 0;

  if (words < 100) {
    score -= 5;
    issues.push({
      category: 'readability',
      severity: 'critical',
      code: 'TOO_FEW_WORDS',
      title: 'Insufficient Content',
      description: `Your resume contains only ${words} words.`,
      recommendation: 'Expand on your work experience using bullet points.'
    });
  } else {
    strengths.push('Good overall length and word count.');
  }

  if (readingLevel > 14) {
    score -= 3;
    issues.push({
      category: 'readability',
      severity: 'warning',
      code: 'COMPLEX_READABILITY',
      title: 'Sentences Too Complex',
      description: 'Your sentences are very long and complex.',
      recommendation: 'Break long paragraphs into concise bullet points.'
    });
  } else {
    strengths.push('Clear and accessible language complexity.');
  }

  return { 
    score: Math.max(0, score), 
    issues, 
    strengths,
    stats: { words, sentences, readingLevel }
  };
}
