
import React from 'react';
import { LayoutDashboard, ShieldCheck, Zap } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
  isAuthenticated: boolean;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart, isAuthenticated }) => {
  return (
    <div className="flex flex-col items-center text-center mt-12 md:mt-24 max-w-3xl animate-fadeIn">
      <div className="bg-blue-100 p-3 rounded-2xl mb-6">
        <LayoutDashboard className="w-12 h-12 text-blue-600" />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
        Digital Footprint Analyzer
      </h1>
      <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
        Understand how your screen habits affect your productivity and well-being.
        A calm, clear, and mindful dashboard for your digital life.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full">
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
          <Zap className="w-8 h-8 text-blue-500 mb-3" />
          <h3 className="font-semibold text-slate-800">Productivity</h3>
          <p className="text-sm text-slate-500">Analyze your focus hours</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
          <ShieldCheck className="w-8 h-8 text-green-500 mb-3" />
          <h3 className="font-semibold text-slate-800">Well-being</h3>
          <p className="text-sm text-slate-500">Monitor sleep and screen time</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
          <LayoutDashboard className="w-8 h-8 text-teal-500 mb-3" />
          <h3 className="font-semibold text-slate-800">Insights</h3>
          <p className="text-sm text-slate-500">AI-driven life suggestions</p>
        </div>
      </div>

      <button 
        onClick={onStart}
        className="px-8 py-4 bg-blue-600 text-white rounded-full font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl active:scale-95"
      >
        {isAuthenticated ? 'Analyze My Digital Habits' : 'Log In to Get Started'}
      </button>
      
      <p className="mt-8 text-slate-400 text-sm">
        Private. Secure. Simple.
      </p>
    </div>
  );
};

export default LandingPage;
