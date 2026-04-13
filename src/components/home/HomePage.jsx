import React from 'react';
import HeroUpload from '../upload/HeroUpload';

export default function HomePage() {
  return (
    <div className="w-full flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white pt-20 pb-24 md:pt-28 md:pb-32 px-4">
        {/* Background shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-12 -right-24 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-green-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/50 border border-blue-200 text-blue-700 text-sm font-medium mb-6">
            <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
            Instant ATS compatibility scoring
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Is Your Resume <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">ATS-Ready?</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            Over 75% of resumes are rejected by Applicant Tracking Systems before a human ever sees them. Get an instant, actionable score to ensure yours isn't one of them.
          </p>
          
          <HeroUpload />
        </div>
      </section>

      {/* Guidelines Section Mock */}
      <section className="py-20 bg-white px-4 border-t border-slate-100">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why use an ATS Checker?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h3 className="text-xl font-bold mb-3">Beat the Bots</h3>
              <p className="text-slate-600">Most companies use ATS software to filter candidates. Our tool ensures your resume format and keywords can be read perfectly.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h3 className="text-xl font-bold mb-3">Instant Feedback</h3>
              <p className="text-slate-600">Get an immediate score out of 100 with a detailed breakdown of formatting, readability, and content issues.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h3 className="text-xl font-bold mb-3">Actionable Fixing</h3>
              <p className="text-slate-600">We don't just find problems. We provide code examples, recommended fonts, and step-by-step solutions.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
