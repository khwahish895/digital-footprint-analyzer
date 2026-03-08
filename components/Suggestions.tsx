
import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

interface SuggestionsProps {
  insights: string;
}

const Suggestions: React.FC<SuggestionsProps> = ({ insights }) => {
  const suggestionsList = insights.split('\n').filter(s => s.trim().length > 0);

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="text-blue-200" size={24} />
        <h3 className="text-xl font-bold">Personal Insights</h3>
      </div>

      <div className="space-y-6">
        {suggestionsList.map((suggestion, idx) => (
          <div key={idx} className="flex gap-4 items-start group">
            <div className="mt-1 bg-white/20 p-1 rounded-full shrink-0 group-hover:bg-white/40 transition-all">
              <CheckCircle2 size={16} />
            </div>
            <p className="text-sm leading-relaxed text-blue-50 opacity-90">
              {suggestion.replace(/^\d+\.\s*|-\s*/, '')}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-white/10 text-center">
        <p className="text-xs text-blue-200 italic">
          "Small changes lead to significant impact over time."
        </p>
      </div>
    </div>
  );
};

export default Suggestions;
