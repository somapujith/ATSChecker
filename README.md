# ATS Resume Checker & Optimizer

<p align="center">
  <img src="public/favicon.svg" width="80" height="80" alt="ATS Checker Logo">
</p>

A production-ready React web application that checks your resume for Applicant Tracking System (ATS) compatibility. Get an instant score, actionable feedback, and NLP-driven context matching without your data ever leaving your browser.

## ✨ Features
- **100% Client-Side Parsing:** Your resume is analyzed securely inside your browser using local web workers. Complete privacy.
- **Support for PDF, DOCX, and TXT files.**
- **6-Category ATS Scoring Algorithm:**
  1. Formatting & Layout
  2. Content Structure
  3. Keyword Optimization
  4. Font Compliance
  5. Contact Information
  6. Readability
- **Immediate Actionable Feedback:** See what's missing, exactly how to fix it, and before/after code blocks.
- **Job Description Matcher (NLP):** Leverages `compromise.js` natural language processing to extract nouns and semantic concepts from any JD and compares them against your resume.
- **Local Storage Persistence:** Refreshing the page won't wipe your data.

## 🚀 Tech Stack
- Frontend: **React 18** + **Vite**
- State Management: **Zustand** (with `persist` middleware)
- Styling: **Tailwind CSS**
- Visuals & Animations: **Recharts** + **Framer Motion**
- Parsing: **pdfjs-dist** (Offline PDF worker) / **mammoth.js**
- NLP Engine: **compromise.js**

---

## 🛠️ Installation & Setup

1. **Clone the repository**
```bash
git clone https://github.com/somapujith/ATSChecker.git
cd ATSChecker
```

2. **Install dependencies**
Make sure you have Node.js 18+ installed.
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
npm run preview
```

---

## 📂 Folder Structure
```
src/
├── components/      # Contains modular UI slices (home, dashboard, layout)
├── data/            # Static knowledge base matrices (industry keywords, rules)
├── store/           # Zustand state definition & persistence engines
├── styles/          # Tailwind setup directives
└── utils/           # Extractor algorithms, File parsing, NLP processing
```

---

## 👤 Author
Developed and maintained by **Soma Pujith**
- GitHub: [@somapujith](https://github.com/somapujith)

---
*If you found this tool helpful, feel free to give it a ⭐ on GitHub!*