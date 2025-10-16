import { useState } from 'react';
import { BrandDashboard } from '../brand/BrandDashboard';
import { CampaignManager } from '../brand/CampaignManager';
import { BrandAnalytics } from '../brand/BrandAnalytics';
import { BrandSettings } from '../brand/BrandSettings';
import { 
  LayoutDashboard, 
  Megaphone, 
  BarChart3, 
  Settings, 
  Flame,
  User,
  LogOut
} from 'lucide-react';
import { Button } from '../ui/button';

export function BrandConsolePage() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [brandName] = useState('Starbucks'); // This would come from auth context

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <BrandDashboard brandName={brandName} />;
      case 'campaigns':
        return <CampaignManager brandName={brandName} />;
      case 'analytics':
        return <BrandAnalytics brandName={brandName} />;
      case 'settings':
        return <BrandSettings brandName={brandName} />;
      default:
        return <BrandDashboard brandName={brandName} />;
    }
  };

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#FF6900] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <div>
              <h1 className="font-bold text-lg text-gray-900 dark:text-white">EmberX</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">Brand Console</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    isActive 
                      ? 'bg-[#FF6900] text-white' 
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900 dark:text-white">{brandName}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Brand Manager</p>
            </div>
            <Button variant="ghost" size="sm" className="p-1 h-auto">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {navigationItems.find(item => item.id === currentView)?.label}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Welcome back to your EmberX console
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Active Campaigns</p>
                <p className="text-lg font-bold text-[#FF6900]">3</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Total Budget</p>
                <p className="text-lg font-bold text-[#FF6900]">$12,500</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}