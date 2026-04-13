export default function analyzeStructure(text) {
  let score = 20;
  const issues = [];
  const strengths = [];

  const textLower = text.toLowerCase();
  
  // Expanded header patterns that simulate better parsing
  const hasExperience = /(?:experience|work history|employment|career|professional background)/i.test(text);
  const hasEducation = /(?:education|academic|studies|qualifications)/i.test(text);
  const hasSkills = /(?:skills|technologies|core competencies|expertise|proficiencies)/i.test(text);

  // Check if dates exist as a proxy for timeline validation
  const hasDates = /(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*|[0-9]{2})(?:[-.\/\s]*)(?:[0-9]{2,4})[ \t]*[-–][ \t]*(?:present|current|(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*|[0-9]{2})(?:[-.\/\s]*)(?:[0-9]{2,4}))/i.test(text);

  if (!hasExperience) {
    score -= 8;
    issues.push({
      category: 'structure',
      severity: 'critical',
      code: 'MISSING_EXPERIENCE',
      title: 'Missing Experience Section',
      description: 'ATS parsers could not clearly identify your Work Experience.',
      recommendation: 'Use standard exact headers like "Work Experience" and avoid highly creative titles.',
      before: 'Where I worked:\nCompany A (2020-2022)',
      after: 'Work Experience:\nCompany A (2020-2022)'
    });
  } else {
    strengths.push('Professional experience section clearly detected.');
  }

  if (!hasDates) {
    score -= 4;
    issues.push({
      category: 'structure',
      severity: 'critical',
      code: 'MISSING_DATES',
      title: 'Ambiguous Timelines',
      description: 'Could not detect standard date ranges for employment history.',
      recommendation: 'Use standard date formats (e.g., "Jan 2020 - Present") aligned correctly.',
    });
  }

  if (!hasEducation) {
    score -= 6;
    issues.push({
      category: 'structure',
      severity: 'critical',
      code: 'MISSING_EDUCATION',
      title: 'Missing Education Section',
      description: 'No academic qualifications header detected.',
      recommendation: 'Add a distinct "Education" header.',
    });
  }

  if (!hasSkills) {
    score -= 6;
    issues.push({
      category: 'structure',
      severity: 'warning',
      code: 'MISSING_SKILLS',
      title: 'Missing Skills Section',
      description: 'A dedicated competencies section was not flagged.',
      recommendation: 'Group keywords clearly under a "Skills" header.',
    });
  } else {
    strengths.push('Dedicated skills section detected.');
  }

  return { score: Math.max(0, score), issues, strengths };
}
