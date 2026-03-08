
import React, { useState, useEffect } from 'react';
import { Page, UserData, AnalysisResults, AuthUser } from './types';
import LandingPage from './components/LandingPage';
import InputForm from './components/InputForm';
import Dashboard from './components/Dashboard';
import Report from './components/Report';
import AuthPage from './components/AuthPage';
import { calculateScores } from './services/calculations';
import { getAIInsights } from './services/geminiService';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Landing);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [results, setResults] = useState<AnalysisResults | null>(null);
  const [loading, setLoading] = useState(false);

  // Persistence logic
  useEffect(() => {
    const savedUser = localStorage.getItem('da_session');
    if (savedUser) {
      setAuthUser(JSON.parse(savedUser));
    }
  }, []);

  const handleStart = () => {
    if (authUser) {
      setCurrentPage(Page.Input);
    } else {
      setCurrentPage(Page.Auth);
    }
  };

  const handleAuthSuccess = (user: AuthUser) => {
    setAuthUser(user);
    localStorage.setItem('da_session', JSON.stringify(user));
    setCurrentPage(Page.Input);
  };

  const handleLogout = () => {
    setAuthUser(null);
    localStorage.removeItem('da_session');
    setCurrentPage(Page.Landing);
  };

  const handleAnalyze = async (data: UserData) => {
    setLoading(true);
    setUserData(data);
    const basicResults = calculateScores(data);
    
    // Fetch AI insights
    const aiInsights = await getAIInsights(data, basicResults);
    const finalResults = { ...basicResults, insights: aiInsights };
    
    setResults(finalResults);
    setLoading(false);
    setCurrentPage(Page.Dashboard);
  };

  const handleShowReport = () => setCurrentPage(Page.Report);
  const handleBackToDashboard = () => setCurrentPage(Page.Dashboard);
  const handleReset = () => {
    setUserData(null);
    setResults(null);
    setCurrentPage(Page.Input);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 md:p-8 max-w-6xl mx-auto w-full">
      {currentPage === Page.Landing && <LandingPage onStart={handleStart} isAuthenticated={!!authUser} />}
      
      {currentPage === Page.Auth && (
        <AuthPage 
          onAuthSuccess={handleAuthSuccess} 
          onBack={() => setCurrentPage(Page.Landing)} 
        />
      )}

      {currentPage === Page.Input && (
        <InputForm onAnalyze={handleAnalyze} isLoading={loading} userName={authUser?.name} />
      )}
      
      {currentPage === Page.Dashboard && results && userData && (
        <Dashboard 
          results={results} 
          userData={userData} 
          onShowReport={handleShowReport}
          onReset={handleReset}
          onLogout={handleLogout}
          userName={authUser?.name}
        />
      )}

      {currentPage === Page.Report && results && userData && (
        <Report 
          results={results} 
          userData={userData} 
          onBack={handleBackToDashboard} 
          userName={authUser?.name}
        />
      )}
    </div>
  );
};

export default App;
