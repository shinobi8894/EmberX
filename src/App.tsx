import { useState } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { AuthProvider, useAuth } from './components/AuthProvider';
import { OnboardingPage } from './components/pages/OnboardingPage';
import { LoginPage } from './components/pages/LoginPage';
import { SignupPage } from './components/pages/SignupPage';
import { ForgotPasswordPage } from './components/pages/ForgotPasswordPage';
import { ComingSoonPage } from './components/pages/ComingSoonPage';
import { BrandConsolePage } from './components/pages/BrandConsolePage';
import { WebsiteContainer } from './components/website/WebsiteContainer';
import { MapView } from './components/MapView';
import { WalletPage } from './components/pages/WalletPage';
import { ShopPage } from './components/pages/ShopPage';
import { ProfilePage } from './components/pages/ProfilePage';
import { SettingsPage } from './components/pages/SettingsPageWorking';
import { Header } from './components/Header';
import { BottomNavigation } from './components/BottomNavigation';

// Set this to true to show the Coming Soon page instead of the full app
const SHOW_COMING_SOON = false;

// Set this to true to show the marketing website instead of the mobile app
const SHOW_WEBSITE = false;

function MainApp() {
  const [currentPage, setCurrentPage] = useState('map');
  const { user } = useAuth();

  const renderPage = () => {
    switch (currentPage) {
      case 'map':
        return <MapView />;
      case 'wallet':
        return <WalletPage />;
      case 'shop':
        return <ShopPage />;
      case 'profile':
        return <ProfilePage />;
      case 'settings':
        return <SettingsPage 
          onBrandConsoleAccess={() => setCurrentPage('brand-console')}
          onWebsiteAccess={() => setCurrentPage('website')}
        />;
      case 'coming-soon':
        return <ComingSoonPage />;
      case 'brand-console':
        return <BrandConsolePage />;
      case 'website':
        return <WebsiteContainer />;
      default:
        return <MapView />;
    }
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case 'map':
        return 'EmberX';
      case 'wallet':
        return 'Wallet';
      case 'shop':
        return 'Shop';
      case 'profile':
        return 'Profile';
      case 'settings':
        return 'Settings';
      case 'coming-soon':
        return 'Coming Soon Preview';
      case 'brand-console':
        return 'Brand Console';
      case 'website':
        return 'Marketing Website';
      default:
        return 'EmberX';
    }
  };

  const getPageSubtitle = () => {
    switch (currentPage) {
      case 'map':
        return '1 reward nearby';
      case 'wallet':
        return 'Your EmberX assets';
      case 'shop':
        return 'Discover deals and offers';
      case 'profile':
        return `Level ${user?.level || 1} Explorer`;
      case 'settings':
        return 'Manage your preferences';
      case 'coming-soon':
        return 'Public landing page preview';
      default:
        return '';
    }
  };

  // Special layout for coming soon page (full screen, no header/footer)
  if (currentPage === 'coming-soon') {
    return (
      <div className="size-full">
        <ComingSoonPage />
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={() => setCurrentPage('map')}
            className="bg-[#FF6900] hover:bg-[#E55A00] text-white px-4 py-2 rounded-lg shadow-lg transition-colors"
          >
            ← Back to App
          </button>
        </div>
      </div>
    );
  }

  // Special layout for brand console (full screen desktop interface)
  if (currentPage === 'brand-console') {
    return (
      <div className="size-full">
        <BrandConsolePage />
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={() => setCurrentPage('settings')}
            className="bg-[#FF6900] hover:bg-[#E55A00] text-white px-4 py-2 rounded-lg shadow-lg transition-colors"
          >
            ← Back to App
          </button>
        </div>
      </div>
    );
  }

  // Special layout for marketing website (full screen)
  if (currentPage === 'website') {
    return (
      <div className="size-full">
        <WebsiteContainer />
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={() => setCurrentPage('settings')}
            className="bg-[#FF6900] hover:bg-[#E55A00] text-white px-4 py-2 rounded-lg shadow-lg transition-colors"
          >
            ← Back to App
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="size-full bg-gradient-ember relative">
      {/* Background pattern overlay */}
      <div className="absolute inset-0 bg-map-pattern opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/20" />
      
      <div className="relative z-10 size-full">
        <Header 
          title={getPageTitle()} 
          subtitle={getPageSubtitle()}
          showProfile={currentPage !== 'profile'}
        />
        <div className={currentPage === 'profile' ? 'pt-16 sm:pt-20 overflow-auto' : 'pt-20 sm:pt-24 overflow-auto'} style={{ height: 'calc(100vh - 4rem)' }}>
          {renderPage()}
        </div>
        <BottomNavigation 
          currentPage={currentPage} 
          onPageChange={setCurrentPage} 
        />
      </div>
    </div>
  );
}

function AuthFlow() {
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  if (!hasSeenOnboarding) {
    return <OnboardingPage onComplete={() => setHasSeenOnboarding(true)} />;
  }

  if (authMode === 'login') {
    return <LoginPage onSwitchToSignup={() => setAuthMode('signup')} />;
  }

  return <SignupPage onSwitchToLogin={() => setAuthMode('login')} />;
}

export default function App() {
  const [isFirstTime, setIsFirstTime] = useState(true);

  // Show coming soon page if flag is enabled
  if (SHOW_COMING_SOON) {
    return (
      <ThemeProvider>
        <ComingSoonPage />
      </ThemeProvider>
    );
  }

  // Show marketing website if flag is enabled
  if (SHOW_WEBSITE) {
    return (
      <ThemeProvider>
        <AuthProvider>
          <WebsiteWithAuth />
        </AuthProvider>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent isFirstTime={isFirstTime} setIsFirstTime={setIsFirstTime} />
      </AuthProvider>
    </ThemeProvider>
  );
}

function WebsiteWithAuth() {
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'forgot-password'>('login');
  const { isAuthenticated } = useAuth();

  // If user is authenticated, show the main app instead of the website
  if (isAuthenticated) {
    return <MainApp />;
  }

  if (showAuth) {
    if (authMode === 'login') {
      return (
        <div className="relative">
          <LoginPage 
            onSwitchToSignup={() => setAuthMode('signup')} 
            onForgotPassword={() => setAuthMode('forgot-password')}
          />
          <div className="fixed top-4 left-4 z-50">
            <button
              onClick={() => setShowAuth(false)}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg shadow-lg transition-colors"
            >
              ← Back to Website
            </button>
          </div>
        </div>
      );
    }
    
    if (authMode === 'signup') {
      return (
        <div className="relative">
          <SignupPage onSwitchToLogin={() => setAuthMode('login')} />
          <div className="fixed top-4 left-4 z-50">
            <button
              onClick={() => setShowAuth(false)}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg shadow-lg transition-colors"
            >
              ← Back to Website
            </button>
          </div>
        </div>
      );
    }
    
    if (authMode === 'forgot-password') {
      return (
        <div className="relative">
          <ForgotPasswordPage onBackToLogin={() => setAuthMode('login')} />
          <div className="fixed top-4 left-4 z-50">
            <button
              onClick={() => setShowAuth(false)}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg shadow-lg transition-colors"
            >
              ← Back to Website
            </button>
          </div>
        </div>
      );
    }
  }

  return (
    <WebsiteContainer 
      onNavigateToLogin={() => {
        setAuthMode('login');
        setShowAuth(true);
      }}
      onNavigateToSignup={() => {
        setAuthMode('signup');
        setShowAuth(true);
      }}
    />
  );
}

function AppContent({ isFirstTime, setIsFirstTime }: { isFirstTime: boolean; setIsFirstTime: (value: boolean) => void }) {
  const { isAuthenticated } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'forgot-password'>('login');

  if (!isAuthenticated) {
    if (isFirstTime) {
      return <OnboardingPage onComplete={() => setIsFirstTime(false)} />;
    }
    
    if (authMode === 'login') {
      return (
        <LoginPage 
          onSwitchToSignup={() => setAuthMode('signup')} 
          onForgotPassword={() => setAuthMode('forgot-password')}
        />
      );
    }
    
    if (authMode === 'signup') {
      return <SignupPage onSwitchToLogin={() => setAuthMode('login')} />;
    }
    
    if (authMode === 'forgot-password') {
      return <ForgotPasswordPage onBackToLogin={() => setAuthMode('login')} />;
    }
  }

  return <MainApp />;
}