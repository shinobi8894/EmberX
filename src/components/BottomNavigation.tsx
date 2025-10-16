import { MapPin, Wallet, ShoppingBag, User, Settings, Rocket } from 'lucide-react';

interface BottomNavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  showPreview?: boolean;
}

export function BottomNavigation({ currentPage, onPageChange, showPreview = true }: BottomNavigationProps) {
  const baseNavItems = [
    { id: 'map', label: 'Map', icon: MapPin },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'shop', label: 'Shop', icon: ShoppingBag },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const navItems = showPreview 
    ? [...baseNavItems, { id: 'coming-soon', label: 'Preview', icon: Rocket }]
    : baseNavItems;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-black/98 via-gray-900/98 to-black/98 backdrop-blur-xl border-t border-[#FF6900]/20 shadow-2xl shadow-black/50">
      <div className="flex justify-around items-center py-2 sm:py-3 px-2 sm:px-4 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`flex flex-col items-center justify-center p-2 sm:p-3 min-w-[50px] sm:min-w-[60px] rounded-2xl transition-all duration-300 group ${
                isActive 
                  ? 'bg-gradient-to-t from-[#FF6900]/30 to-[#FF6900]/10 text-[#FF6900] border border-[#FF6900]/30 shadow-lg shadow-[#FF6900]/20 scale-105' 
                  : 'text-gray-400 hover:text-gray-100 hover:bg-black/40 hover:border-[#FF6900]/20 hover:scale-105'
              }`}
            >
              <Icon className={`w-4 h-4 sm:w-5 sm:h-5 mb-1 ${isActive ? 'scale-110 animate-pulse' : 'group-hover:scale-110'} transition-all duration-300`} />
              <span className={`text-xs font-medium ${isActive ? 'text-[#FF6900]' : ''} transition-colors duration-300`}>
                {item.label}
              </span>
              {isActive && (
                <div className="w-1 h-1 bg-[#FF6900] rounded-full mt-1 animate-pulse shadow-lg shadow-[#FF6900]/50" />
              )}
              
              {/* Glow effect for active item */}
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF6900]/5 to-transparent rounded-2xl blur-xl" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}