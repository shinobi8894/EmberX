import { useState } from 'react';
import { WebsiteHeader } from './WebsiteHeader';
import { WebsiteFooter } from './WebsiteFooter';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SignupPage } from './pages/SignupPage';
import { LegalPage } from './pages/LegalPage';

interface WebsiteContainerProps {
  onNavigateToLogin?: () => void;
  onNavigateToSignup?: () => void;
}

export function WebsiteContainer({ onNavigateToLogin, onNavigateToSignup }: WebsiteContainerProps = {}) {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onGetStarted={onNavigateToSignup || (() => setCurrentPage('signup'))} />;
      case 'about':
        return <AboutPage />;
      case 'signup':
        return <SignupPage />;
      case 'legal':
        return <LegalPage />;
      default:
        return <HomePage onGetStarted={onNavigateToSignup || (() => setCurrentPage('signup'))} />;
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <WebsiteHeader 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
        onNavigateToLogin={onNavigateToLogin}
        onNavigateToSignup={onNavigateToSignup}
      />
      <main className="flex-1">
        {renderPage()}
      </main>
      <WebsiteFooter onPageChange={setCurrentPage} />
    </div>
  );
}