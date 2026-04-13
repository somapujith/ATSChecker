import React from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './components/home/HomePage';
import Dashboard from './components/dashboard/Dashboard';
import { useResumeStore } from './store/resumeStore';

function App() {
  const file = useResumeStore(state => state.file);

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-slate-50/50 selection:bg-blue-100 selection:text-blue-900">
      <Header />
      
      <main className="flex-1 flex flex-col">
        {file ? <Dashboard /> : <HomePage />}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
