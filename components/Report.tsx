
import React from 'react';
import { UserData, AnalysisResults } from '../types';
import { ArrowLeft, Printer } from 'lucide-react';

interface ReportProps {
  results: AnalysisResults;
  userData: UserData;
  onBack: () => void;
  userName?: string;
}

const Report: React.FC<ReportProps> = ({ results, userData, onBack, userName }) => {
  const date = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', month: 'long', day: 'numeric' 
  });

  return (
    <div className="w-full max-w-4xl bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 animate-slideUp">
      <div className="flex items-center justify-between mb-12 no-print">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-medium">
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>
        <div className="flex gap-4">
          <button onClick={() => window.print()} className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 flex items-center gap-2">
            <Printer size={18} />
            Print PDF
          </button>
        </div>
      </div>

      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Digital Well-being Analysis</h1>
        <p className="text-slate-400">Student Profile: {userName || 'Self-Reported'} • {date}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
        <div className="space-y-6">
          <h2 className="text-lg font-bold border-b pb-2 text-slate-700">Daily Statistics</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-2xl">
              <p className="text-xs text-slate-400 mb-1">Total Screen Time</p>
              <p className="text-xl font-bold text-slate-800">{userData.totalScreenTime} hrs</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl">
              <p className="text-xs text-slate-400 mb-1">Social Media</p>
              <p className="text-xl font-bold text-slate-800">{userData.socialMedia} hrs</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl">
              <p className="text-xs text-slate-400 mb-1">Study Hours</p>
              <p className="text-xl font-bold text-slate-800">{userData.productiveHours} hrs</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl">
              <p className="text-xs text-slate-400 mb-1">Sleep Quality</p>
              <p className="text-xl font-bold text-slate-800">{userData.sleepHours} hrs</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-lg font-bold border-b pb-2 text-slate-700">Analysis Summary</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 border-b border-slate-50">
              <span className="text-slate-600">Productivity Score</span>
              <span className="font-bold text-blue-600">{results.productivityScore}%</span>
            </div>
            <div className="flex justify-between items-center p-3 border-b border-slate-50">
              <span className="text-slate-600">Overload Level</span>
              <span className="font-bold text-slate-800">{results.overloadScore}</span>
            </div>
            <div className="flex justify-between items-center p-3 border-b border-slate-50">
              <span className="text-slate-600">Harmony Balance</span>
              <span className="font-bold text-slate-800">{results.balanceStatus}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
        <h2 className="text-lg font-bold text-blue-900 mb-4">Core Recommendations</h2>
        <div className="text-blue-800 leading-relaxed whitespace-pre-line text-sm md:text-base">
          {results.insights}
        </div>
      </div>

      <div className="mt-16 text-center text-slate-300 text-xs italic">
        This report is generated using the Digital Footprint Analyzer tool.
        Habits are tracked over self-reported data.
      </div>

      <style>{`
        @media print {
          .no-print { display: none; }
          body { background-color: white; padding: 0; }
          .rounded-3xl { border-radius: 0; border: none; box-shadow: none; }
        }
      `}</style>
    </div>
  );
};

export default Report;
