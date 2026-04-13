export default function generateIssues(rawIssues) {
  // Sort issues by severity: critical -> warning -> suggestion
  const severityWeight = {
    'critical': 3,
    'warning': 2,
    'suggestion': 1
  };

  return [...rawIssues].sort((a, b) => severityWeight[b.severity] - severityWeight[a.severity]);
}
