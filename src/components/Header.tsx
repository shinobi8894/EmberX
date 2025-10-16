import { Bell, ChevronDown, LogOut, Settings, User, Flame, Zap } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Badge } from './ui/badge';
import { useAuth } from './AuthProvider';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showProfile?: boolean;
}

export function Header({ title, subtitle, showProfile = true }: HeaderProps) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-30 bg-gradient-to-r from-black/98 via-gray-900/98 to-black/98 backdrop-blur-xl border-b border-[#FF6900]/20 p-3 sm:p-4 shadow-2xl shadow-black/50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* EmberX Logo */}
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#FF6900] to-[#FF3300] rounded-2xl flex items-center justify-center shadow-lg shadow-[#FF6900]/20 animate-float">
            <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-responsive-lg font-bold text-white truncate">{title}</h1>
            {subtitle && (
              <p className="text-responsive-sm text-gray-400 truncate">{subtitle}</p>
            )}
          </div>
        </div>
        
        {showProfile && (
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button className="p-3 rounded-2xl bg-black/60 border border-gray-800/50 hover:bg-[#FF6900]/20 hover:border-[#FF6900]/30 transition-all duration-200">
                <Bell className="w-5 h-5 text-gray-200" />
              </button>
              {/* Notification Badge */}
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#FF6900] to-[#FF3300] rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-xs font-bold">3</span>
              </div>
            </div>
            
            {/* User Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 cursor-pointer hover:bg-black/40 hover:border-[#FF6900]/30 rounded-2xl p-2 transition-all duration-200 border border-gray-800/40">
                  <Avatar className="w-8 h-8 ring-2 ring-[#FF6900]/20">
                    <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" alt="User" />
                    <AvatarFallback className="bg-gradient-to-br from-[#FF6900] to-[#FF3300] text-white">{user?.username?.charAt(1)?.toUpperCase() || 'U'}</AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:block">
                    <p className="text-sm font-medium text-white">{user?.username || '@user'}</p>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-[#FF3300]/20 text-[#FF3300] border-[#FF3300]/30 text-xs">
                        Level {user?.level || 1}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-yellow-400" />
                        <span className="text-xs text-yellow-400">750 XP</span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 bg-black/95 border-gray-800/50 backdrop-blur-xl shadow-2xl shadow-black/50">
                <DropdownMenuLabel className="flex items-center gap-3 p-3">
                  <Avatar className="w-10 h-10 ring-2 ring-[#FF3300]/20">
                    <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" alt="User" />
                    <AvatarFallback className="bg-gradient-to-br from-[#FF3300] to-[#FF6600] text-white">{user?.username?.charAt(1)?.toUpperCase() || 'U'}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-white">{user?.username || '@user'}</p>
                    <p className="text-sm text-gray-400">{user?.email || 'user@email.com'}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className="bg-[#FF3300]/20 text-[#FF3300] border-[#FF3300]/30 text-xs">
                        Level {user?.level || 1} Explorer
                      </Badge>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-700/50" />
                <DropdownMenuItem className="cursor-pointer text-gray-300 hover:text-white hover:bg-gray-700/50 p-3">
                  <User className="w-4 h-4 mr-3" />
                  View Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer text-gray-300 hover:text-white hover:bg-gray-700/50 p-3">
                  <Settings className="w-4 h-4 mr-3" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-700/50" />
                <DropdownMenuItem 
                  className="cursor-pointer text-red-400 hover:text-red-300 hover:bg-red-500/10 p-3"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
    </div>
  );
}