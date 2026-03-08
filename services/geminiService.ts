
import { GoogleGenAI, Type } from "@google/genai";
import { UserData, AnalysisResults } from "../types";

export const getAIInsights = async (data: UserData, results: AnalysisResults): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze this student's digital habits and provide 3 short, friendly suggestions.
    Data:
    - Social Media: ${data.socialMedia} hours
    - Other Apps: ${data.otherApps} hours
    - Total Screen Time: ${data.totalScreenTime} hours
    - Sleep: ${data.sleepHours} hours
    - Productive Time: ${data.productiveHours} hours
    
    Results:
    - Productivity Score: ${results.productivityScore}/100
    - Overload: ${results.overloadScore}
    - Balance: ${results.balanceStatus}
    
    Output format: A concise bulleted list of 3 actionable items. Avoid being judgmental. Be encouraging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Keep monitoring your habits for more detailed insights.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Focus on maintaining a healthy sleep schedule and balancing screen time with physical activities.";
  }
};
