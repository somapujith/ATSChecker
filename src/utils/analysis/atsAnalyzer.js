import analyzeContact from './contactAnalyzer';
import analyzeReadability from './readabilityAnalyzer';
import analyzeKeywords from './keywordAnalyzer';
import analyzeStructure from './structureAnalyzer';
import analyzeFormat from './formatAnalyzer';
import analyzeFont from './fontAnalyzer';
import generateIssues from './issueGenerator';

export const analyzeResume = (text, metadata) => {
  // Score evaluations
  const contactResults = analyzeContact(text);
  const formattingResults = analyzeFormat(text, metadata);
  const structureResults = analyzeStructure(text);
  const keywordsResults = analyzeKeywords(text);
  const readabilityResults = analyzeReadability(text);
  const fontResults = analyzeFont(metadata);

  const scores = {
    contact: contactResults.score,       // max 10
    formatting: formattingResults.score, // max 25
    structure: structureResults.score,   // max 20
    keywords: keywordsResults.score,     // max 20
    readability: readabilityResults.score,// max 10
    font: fontResults.score              // max 15
  };

  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);

  // Collect insights
  const rawIssues = [
    ...contactResults.issues,
    ...formattingResults.issues,
    ...structureResults.issues,
    ...keywordsResults.issues,
    ...readabilityResults.issues,
    ...fontResults.issues
  ];
  
  const issues = generateIssues(rawIssues);
  
  const strengths = [
    ...contactResults.strengths,
    ...formattingResults.strengths,
    ...structureResults.strengths,
    ...keywordsResults.strengths,
    ...readabilityResults.strengths,
    ...fontResults.strengths
  ];

  return {
    scores,
    totalScore,
    issues,
    strengths,
    keywords: keywordsResults.data,
    textStats: readabilityResults.stats
  };
};
