import { useState } from 'react';
import { Button } from '../ui/button';
import { Menu, X } from 'lucide-react';

interface WebsiteHeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  onNavigateToLogin?: () => void;
  onNavigateToSignup?: () => void;
}

export function WebsiteHeader({ currentPage, onPageChange, onNavigateToLogin, onNavigateToSignup }: WebsiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Legal', page: 'legal' }
  ];

  return (
    <header className="bg-black border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => onPageChange('home')}
          >
            <div className="w-8 h-8 bg-[#FF3300] rounded-lg flex items-center justify-center mr-3"
                 style={{
                   boxShadow: '0 0 10px rgba(255, 51, 0, 0.5)'
                 }}>
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="text-xl font-bold text-white">EmberX</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <button
                key={item.page}
                onClick={() => onPageChange(item.page)}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  currentPage === item.page
                    ? 'text-[#FF3300] border-b-2 border-[#FF3300]'
                    : 'text-gray-300 hover:text-[#FF4500]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={onNavigateToLogin || (() => onPageChange('signup'))}
              className="border-[#FF4500] text-[#FF4500] hover:bg-[#FF4500] hover:text-white transition-all duration-200"
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.backgroundColor = '#FF4500';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#FF4500';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              Sign In
            </Button>
            <Button
              onClick={onNavigateToSignup || (() => onPageChange('signup'))}
              className="bg-[#FF4500] hover:bg-[#E55A00] text-white"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-300" />
            ) : (
              <Menu className="w-6 h-6 text-gray-300" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <button
                  key={item.page}
                  onClick={() => {
                    onPageChange(item.page);
                    setIsMenuOpen(false);
                  }}
                  className={`text-left px-3 py-2 text-sm font-medium transition-colors ${
                    currentPage === item.page
                      ? 'text-[#FF4500]'
                      : 'text-gray-300 hover:text-[#FF3300]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex flex-col space-y-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    if (onNavigateToLogin) {
                      onNavigateToLogin();
                    } else {
                      onPageChange('signup');
                    }
                    setIsMenuOpen(false);
                  }}
                  className="border-[#FF4500] text-[#FF4500] hover:bg-[#FF4500] hover:text-white"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => {
                    if (onNavigateToSignup) {
                      onNavigateToSignup();
                    } else {
                      onPageChange('signup');
                    }
                    setIsMenuOpen(false);
                  }}
                  className="bg-[#FF4500] hover:bg-[#E55A00] text-white"
                >
                  Get Started
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}