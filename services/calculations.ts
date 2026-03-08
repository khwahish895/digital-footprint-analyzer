
import { UserData, AnalysisResults } from '../types';

export const calculateScores = (data: UserData): AnalysisResults => {
  // Productivity Score: Ratio of productive hours to a goal of 8 hours
  const prodScore = Math.min(Math.round((data.productiveHours / 8) * 100), 100);

  // Digital Overload logic
  let overload: 'Low' | 'Medium' | 'High' = 'Low';
  if (data.totalScreenTime > 8 || data.socialMedia > 5) {
    overload = 'High';
  } else if (data.totalScreenTime > 5 || data.socialMedia > 3) {
    overload = 'Medium';
  }

  // Balance Status logic
  let status: 'Good' | 'Needs Attention' | 'At Risk' = 'Good';
  if (data.sleepHours < 6 || data.totalScreenTime > 10) {
    status = 'At Risk';
  } else if (data.sleepHours < 7 || data.socialMedia > data.productiveHours) {
    status = 'Needs Attention';
  }

  return {
    productivityScore: prodScore,
    overloadScore: overload,
    balanceStatus: status,
    insights: "" // Will be populated by AI
  };
};
