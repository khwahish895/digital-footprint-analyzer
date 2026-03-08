
import React, { useState } from 'react';
import { UserData, AnalysisResults } from '../types';
import SummaryCard from './SummaryCard';
import ChartsSection from './ChartsSection';
import Suggestions from './Suggestions';
import { RefreshCw, FileText, LogOut, User } from 'lucide-react';

interface DashboardProps {
  results: AnalysisResults;
  userData: UserData;
  onShowReport: () => void;
  onReset: () => void;
  onLogout: () => void;
  userName?: string;
}

const Dashboard: React.FC<DashboardProps> = ({ results, userData, onShowReport, onReset, onLogout, userName }) => {
  const [viewMode, setViewMode] = useState<'today' | 'weekly'>('today');

  return (
    <div className="w-full space-y-8 animate-fadeIn">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-bold text-xl">
            {userName?.charAt(0) || <User />}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 leading-tight">Welcome, {userName || 'Student'}</h1>
            <p className="text-slate-500 text-sm">Here's your digital footprint breakdown.</p>
          </div>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={onReset}
            className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 flex items-center gap-2 transition-all"
            title="Recalculate"
          >
            <RefreshCw size={18} />
          </button>
          <button 
            onClick={onShowReport}
            className="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 flex items-center gap-2 shadow-lg transition-all"
          >
            <FileText size={18} />
            <span className="font-semibold">Full Report</span>
          </button>
          <button 
            onClick={onLogout}
            className="p-3 bg-white border border-slate-200 rounded-xl text-red-500 hover:bg-red-50 flex items-center gap-2 transition-all"
            title="Log Out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* Summary Score Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard 
          title="Productivity Score"
          value={`${results.productivityScore}/100`}
          description="Based on your study vs usage ratio"
          type="score"
          level={results.productivityScore > 70 ? 'success' : results.productivityScore > 40 ? 'warning' : 'danger'}
        />
        <SummaryCard 
          title="Digital Overload"
          value={results.overloadScore}
          description="High usage impacts concentration"
          type="status"
          level={results.overloadScore === 'Low' ? 'success' : results.overloadScore === 'Medium' ? 'warning' : 'danger'}
        />
        <SummaryCard 
          title="Balance Status"
          value={results.balanceStatus}
          description="Overall digital-life harmony"
          type="status"
          level={results.balanceStatus === 'Good' ? 'success' : results.balanceStatus === 'Needs Attention' ? 'warning' : 'danger'}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts and Data Visuals */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg text-slate-800">Activity Breakdown</h3>
              <div className="bg-slate-100 p-1 rounded-lg flex">
                <button 
                  onClick={() => setViewMode('today')}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${viewMode === 'today' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
                >
                  Today
                </button>
                <button 
                  onClick={() => setViewMode('weekly')}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${viewMode === 'weekly' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
                >
                  Weekly
                </button>
              </div>
            </div>
            
            <ChartsSection userData={userData} mode={viewMode} />
            
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:gap-6 text-xs md:text-sm">
              <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-blue-500 rounded-full"></span> Social</div>
              <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-teal-500 rounded-full"></span> Productive</div>
              <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-slate-400 rounded-full"></span> Other</div>
              <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-indigo-400 rounded-full"></span> Sleep</div>
            </div>
          </div>
        </div>

        {/* Sidebar Insights */}
        <div className="space-y-6">
          <Suggestions insights={results.insights} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
