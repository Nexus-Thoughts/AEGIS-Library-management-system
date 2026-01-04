
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView, UserProfile } from './types';
import { ReaderDashboard } from './pages/ReaderDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { CommunityDashboard } from './pages/CommunityDashboard';
import { ActionsMode } from './pages/IssueMode';
import { ChatBot } from './components/ChatBot';
import { Login } from './components/Login';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [currentView, setCurrentView] = useState<DashboardView>('reader');

  // Check for existing session
  useEffect(() => {
    const saved = localStorage.getItem('aegis_session');
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
  }, []);

  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    localStorage.setItem('aegis_session', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('aegis_session');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'reader':
        return <ReaderDashboard />;
      case 'admin':
        return <AdminDashboard />;
      case 'community':
        return <CommunityDashboard />;
      case 'actions':
        return <ActionsMode />;
      default:
        return <ReaderDashboard />;
    }
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#2D4356] text-white selection:bg-[#EAB2A0]/30 selection:text-[#EAB2A0]">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        onLogout={handleLogout}
      />
      
      {/* Centered main content container */}
      <main className="transition-all duration-500 ease-in-out w-full flex justify-center">
        <div className="w-full max-w-7xl min-h-screen flex flex-col">
          {currentView !== 'actions' && <Header />}
          <div className="px-4 md:px-8 pb-4 md:pb-8 flex-1">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Floating Librarian ChatBot */}
      <ChatBot />

      {/* Background Decorative Elements */}
      <div className="fixed top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#EAB2A0]/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#A76F6F]/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
    </div>
  );
};

export default App;
