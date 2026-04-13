export default function analyzeContact(text) {
  let score = 10;
  const issues = [];
  const strengths = [];

  // Robust international regex
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const phoneRegex = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{4,6}/;
  const linkedinRegex = /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9-]{3,100}/i;

  const hasEmail = emailRegex.test(text);
  const hasPhone = phoneRegex.test(text);
  const hasLinkedIn = linkedinRegex.test(text);

  if (!hasEmail) {
    score -= 4;
    issues.push({
      category: 'contact',
      severity: 'critical',
      code: 'MISSING_EMAIL',
      title: 'Missing Email Address',
      description: 'No valid email address was found in your resume.',
      recommendation: 'Ensure your email is correctly spelled and placed at the top of your resume.',
      before: 'John Doe | 555-555-5555',
      after: 'John Doe | john.doe@email.com | 555-555-5555'
    });
  } else {
    strengths.push('Email address successfully detected.');
  }

  if (!hasPhone) {
    score -= 4;
    issues.push({
      category: 'contact',
      severity: 'critical',
      code: 'MISSING_PHONE',
      title: 'Missing Phone Number',
      description: 'No valid phone number was found.',
      recommendation: 'Add a standard 10-digit phone number in your contact section.',
      before: 'John Doe | john.doe@email.com',
      after: 'John Doe | john.doe@email.com | (555) 555-5555'
    });
  } else {
    strengths.push('Phone number successfully detected.');
  }

  if (!hasLinkedIn) {
    score -= 2;
    issues.push({
      category: 'contact',
      severity: 'suggestion',
      code: 'MISSING_LINKEDIN',
      title: 'Missing LinkedIn Profile',
      description: 'No LinkedIn URL was found in your resume.',
      recommendation: 'Including a customized LinkedIn URL allows recruiters to see your full professional network.',
      before: 'John Doe | john.doe@email.com | 555-555-5555',
      after: 'John Doe | john.doe@email.com | 555-555-5555 | linkedin.com/in/johndoe'
    });
  } else {
    strengths.push('LinkedIn profile URL detected.');
  }

  return { score: Math.max(0, score), issues, strengths };
}
