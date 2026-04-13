// Note: Perfect formatting analysis requires actual layout data. We mock some of this for text/pdf.
export default function analyzeFormat(text, metadata) {
  let score = 25;
  const issues = [];
  const strengths = [];

  // Check file type
  if (metadata.fileType === 'application/pdf' || metadata.fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    strengths.push('Standard, ATS-friendly file format used (PDF/DOCX).');
  } else {
    score -= 10;
    issues.push({
      category: 'formatting',
      severity: 'critical',
      code: 'BAD_FILETYPE',
      title: 'Suboptimal File Format',
      description: `You used a ${metadata.fileType} file, which may lose formatting.`,
      recommendation: 'Export your resume as a standard standard .PDF or .DOCX format.',
    });
  }

  // Check length
  if (text.length < 500) {
    score -= 5;
    issues.push({
      category: 'formatting',
      severity: 'warning',
      code: 'TOO_SHORT',
      title: 'Resume is Too Short',
      description: 'Your resume seems significantly shorter than average.',
      recommendation: 'Ensure you have fully detailed your past experiences with bullet points describing your impact.',
    });
  }

  // Check for complex characters indicative of bad encoding/tables (Mock heuristic)
  if ((text.match(/\t/g) || []).length > 20) {
    score -= 5;
    issues.push({
      category: 'formatting',
      severity: 'warning',
      code: 'EXCESSIVE_TABS',
      title: 'Complex Formatting/Tables Detected',
      description: 'Extensive use of tabs or columns might break ATS parsers.',
      recommendation: 'Avoid multi-column layouts and complex tables. Use simple, single-column formatting.',
    });
  } else {
    strengths.push('Clean, simple text formatting without complex tables.');
  }

  return { score: Math.max(0, score), issues, strengths };
}
