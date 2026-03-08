
import React, { useState } from 'react';
import { UserData } from '../types';
import { Clock, Moon, Monitor, AppWindow, Briefcase, Loader2, Sparkles } from 'lucide-react';

interface InputFormProps {
  onAnalyze: (data: UserData) => void;
  isLoading: boolean;
  userName?: string;
}

const SliderField: React.FC<{
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  icon: React.ReactNode;
  helperText: string;
}> = ({ label, value, onChange, min = 0, max = 15, icon, helperText }) => (
  <div className="mb-8">
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2">
        <span className="p-2 bg-blue-50 text-blue-600 rounded-lg">{icon}</span>
        <label className="font-medium text-slate-700">{label}</label>
      </div>
      <span className="text-2xl font-bold text-blue-600">{value}<span className="text-sm font-normal text-slate-400 ml-1">hrs</span></span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={0.5}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
    />
    <p className="text-xs text-slate-400 mt-2">{helperText}</p>
  </div>
);

const InputForm: React.FC<InputFormProps> = ({ onAnalyze, isLoading, userName }) => {
  const [data, setData] = useState<UserData>({
    socialMedia: 2,
    otherApps: 3,
    totalScreenTime: 5,
    sleepHours: 7,
    productiveHours: 4
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze(data);
  };

  return (
    <div className="w-full max-w-2xl bg-white p-8 rounded-3xl shadow-xl border border-slate-100 animate-slideUp">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-amber-100 p-2 rounded-xl">
           <Sparkles className="text-amber-600" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Hi, {userName || 'Student'}!
          </h2>
          <p className="text-slate-500 text-sm">Let's check your digital footprint for today.</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          <div className="p-6 bg-slate-50 rounded-2xl mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6">Digital Activity</h3>
            <SliderField 
              label="Social Media Usage" 
              value={data.socialMedia} 
              onChange={(v) => setData({...data, socialMedia: v})}
              icon={<AppWindow size={20} />}
              helperText="Time spent on Instagram, TikTok, YouTube, etc."
            />
            <SliderField 
              label="Other App Usage" 
              value={data.otherApps} 
              onChange={(v) => setData({...data, otherApps: v})}
              icon={<Monitor size={20} />}
              helperText="Gaming, streaming, browsing, etc."
            />
            <SliderField 
              label="Total Screen Time" 
              value={data.totalScreenTime} 
              onChange={(v) => setData({...data, totalScreenTime: v})}
              icon={<Clock size={20} />}
              min={Math.max(data.socialMedia + data.otherApps, 0)}
              max={24}
              helperText="Your reported total usage today."
            />
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl mb-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6">Lifestyle & Recovery</h3>
            <SliderField 
              label="Sleep Hours" 
              value={data.sleepHours} 
              onChange={(v) => setData({...data, sleepHours: v})}
              icon={<Moon size={20} />}
              max={12}
              helperText="Total hours of rest last night."
            />
            <SliderField 
              label="Productive / Study Time" 
              value={data.productiveHours} 
              onChange={(v) => setData({...data, productiveHours: v})}
              icon={<Briefcase size={20} />}
              max={15}
              helperText="Deep work, attending lectures, or focused study."
            />
          </div>
        </div>

        <button 
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" />
              Generating Your Report...
            </>
          ) : (
            "Generate My Report"
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;
