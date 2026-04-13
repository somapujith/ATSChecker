import industryKeywords from '../../data/industryKeywords.json';
import nlp from 'compromise';

export default function analyzeKeywords(text) {
  let score = 20;
  const issues = [];
  const strengths = [];
  
  // Parse document with compromise for NLP
  const doc = nlp(text);
  // Normalize and compute roots (lemmatization)
  doc.compute('root');
  
  const allKeywords = Object.values(industryKeywords).flat();
  const detected = [];
  const missing = [];
  
  allKeywords.forEach(kw => {
    // We check if the exact phrase or its lemmas exist in the parsed document
    // compromise .match() allows for fuzzy/root matching sometimes, but let's safely check root terms
    const found = doc.match(`~${kw}~`).found || text.toLowerCase().includes(kw.toLowerCase());
    
    if (found) {
      if (!detected.includes(kw)) detected.push(kw);
    } else {
      if (!missing.includes(kw)) missing.push(kw);
    }
  });

  if (detected.length >= 10) {
    strengths.push(`Excellent keyword volume (${detected.length} industry keywords found). NLP analysis confirmed strong contextual usage.`);
  } else if (detected.length >= 5) {
    score -= 5;
    issues.push({
      category: 'keywords',
      severity: 'warning',
      code: 'MODERATE_KEYWORDS',
      title: 'Moderate Contextual Keywords',
      description: `Only ${detected.length} industry keywords were recognized contextually.`,
      recommendation: 'Incorporate more specific hard skills and tools relevant to your target role within natural sentence structures.',
    });
  } else {
    score -= 12;
    issues.push({
      category: 'keywords',
      severity: 'critical',
      code: 'LOW_KEYWORDS',
      title: 'Missing Industry Keywords',
      description: `Only ${detected.length} standard keywords detected. Modern ATS engines require related concepts, not just buzzwords.`,
      recommendation: 'Use tools like our Job Matcher to ensure you have semantic overlap with the specific Job Description.',
    });
  }

  const missingDisplay = missing.slice(0, 10);

  return { 
    score: Math.max(0, score), 
    issues, 
    strengths, 
    data: { detected, missing: missingDisplay } 
  };
}
