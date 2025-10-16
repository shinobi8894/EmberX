import { useState } from 'react';
import { 
  Moon, Sun, Bell, MapPin, Shield, CreditCard, 
  HelpCircle, FileText, LogOut, ChevronRight, 
  Smartphone, Volume2, Eye, Radius, Search, DollarSign,
  Building2, Globe, Settings2, Palette, Zap, Lock,
  UserCheck, Clock, Vibrate
} from 'lucide-react';
import { Switch } from '../ui/switch';
import { Card, CardContent } from '../ui/card';
import { Separator } from '../ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useTheme } from '../ThemeProvider';

interface SettingsPageProps {
  onBrandConsoleAccess?: () => void;
  onWebsiteAccess?: () => void;
}

export function SettingsPage({ onBrandConsoleAccess, onWebsiteAccess }: SettingsPageProps) {
  const { theme, toggleTheme } = useTheme();
  const [distance, setDistance] = useState('1');
  const [notifications, setNotifications] = useState('all');
  const [autoCollect, setAutoCollect] = useState(false);
  const [screenLock, setScreenLock] = useState(false);
  const [currency, setCurrency] = useState('usd');
  const [searchQuery, setSearchQuery] = useState('');
  const [optedOutBrands, setOptedOutBrands] = useState<string[]>([]);

  const distanceOptions = [
    { value: '0.5', label: '500m' },
    { value: '1', label: '1 mile' },
    { value: '3', label: '3 miles' },
    { value: '5', label: '5 miles' },
    { value: '10', label: '10 miles' },
    { value: '25', label: '25 miles' },
    { value: '50', label: '50 miles' },
    { value: '100', label: '100 miles' },
    { value: '200', label: '200 miles' }
  ];

  const notificationOptions = [
    { value: 'all', label: 'All notifications' },
    { value: 'important', label: 'Important only' },
    { value: 'nearby', label: 'Nearby rewards only' },
    { value: 'none', label: 'None' }
  ];

  const currencyOptions = [
    { value: 'usd', label: 'USD ($)' },
    { value: 'eur', label: 'EUR (€)' },
    { value: 'gbp', label: 'GBP (£)' },
    { value: 'cad', label: 'CAD ($)' },
    { value: 'aud', label: 'AUD ($)' }
  ];

  const brandSuggestions = [
    'Starbucks', 'McDonald\'s', 'Nike', 'Adidas', 'Apple', 'Samsung',
    'Coca-Cola', 'Pepsi', 'KFC', 'Burger King', 'Subway', 'Domino\'s',
    'Pizza Hut', 'Walmart', 'Target', 'Amazon', 'Google', 'Microsoft',
    'Netflix', 'Spotify', 'Uber', 'Lyft', 'Airbnb', 'Nero', 'Chipotle',
    'Taco Bell', 'Dunkin\'', 'Tim Hortons', 'H&M', 'Zara', 'IKEA',
    'Best Buy', 'GameStop', 'Barnes & Noble', 'CVS', 'Walgreens',
    'West Ham'
  ];

  const toggleBrandOptOut = (brand: string) => {
    setOptedOutBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const settingsGroups = [
    {
      title: 'Appearance',
      icon: Palette,
      color: 'from-purple-500 to-pink-500',
      items: [
        {
          icon: theme === 'dark' ? Sun : Moon,
          label: 'Dark Mode',
          description: 'Switch between light and dark themes',
          type: 'toggle',
          value: theme === 'dark',
          onChange: toggleTheme
        }
      ]
    },
    {
      title: 'Reward Settings',
      icon: Zap,
      color: 'from-[#FF6900] to-orange-600',
      items: [
        {
          icon: Radius,
          label: 'Search Distance',
          description: 'Set maximum distance for rewards',
          type: 'select',
          value: distance,
          onChange: setDistance,
          options: distanceOptions
        },
        {
          icon: Eye,
          label: 'Auto-Collect',
          description: 'Automatically collect rewards within 8m',
          type: 'toggle',
          value: autoCollect,
          onChange: setAutoCollect,
          note: autoCollect ? 'Note: Auto-collect enables all notifications' : undefined
        },
        {
          icon: Smartphone,
          label: 'Screen Lock Map',
          description: 'Show EmberX map on lock screen',
          type: 'toggle',
          value: screenLock,
          onChange: setScreenLock
        }
      ]
    },
    {
      title: 'Notifications',
      icon: Bell,
      color: 'from-blue-500 to-cyan-500',
      items: [
        {
          icon: Bell,
          label: 'Push Notification Level',
          description: 'Choose what notifications to receive',
          type: 'select',
          value: notifications,
          onChange: setNotifications,
          options: notificationOptions,
          disabled: autoCollect
        },
        {
          icon: Volume2,
          label: 'Sound Effects',
          description: 'Play sounds for rewards and actions',
          type: 'toggle',
          value: true
        },
        {
          icon: Vibrate,
          label: 'Haptic Feedback',
          description: 'Vibrate for notifications and interactions',
          type: 'toggle',
          value: true
        }
      ]
    },
    {
      title: 'Privacy & Brands',
      icon: Shield,
      color: 'from-emerald-500 to-teal-500',
      items: [
        {
          icon: Search,
          label: 'Brand Opt-out',
          description: 'Select brands to exclude from your rewards',
          type: 'search'
        },
        {
          icon: MapPin,
          label: 'Location Settings',
          description: 'Manage location sharing and history',
          type: 'link'
        },
        {
          icon: DollarSign,
          label: 'Display Currency',
          description: 'Choose your preferred currency',
          type: 'select',
          value: currency,
          onChange: setCurrency,
          options: currencyOptions
        }
      ]
    },
    {
      title: 'Account & Security',
      icon: Lock,
      color: 'from-red-500 to-pink-500',
      items: [
        {
          icon: CreditCard,
          label: 'Payment Methods',
          description: 'Manage your linked payment options',
          type: 'link'
        },
        {
          icon: Shield,
          label: 'Privacy Settings',
          description: 'Manage your privacy preferences',
          type: 'link'
        },
        {
          icon: UserCheck,
          label: 'Account Security',
          description: 'Two-factor authentication and more',
          type: 'link'
        }
      ]
    },
    {
      title: 'Business',
      icon: Building2,
      color: 'from-indigo-500 to-purple-500',
      items: [
        {
          icon: Building2,
          label: 'Brand Console',
          description: 'Access the business dashboard',
          type: 'link',
          action: onBrandConsoleAccess
        },
        {
          icon: Globe,
          label: 'Marketing Website',
          description: 'View the public EmberX website',
          type: 'link',
          action: onWebsiteAccess
        }
      ]
    },
    {
      title: 'Support',
      icon: HelpCircle,
      color: 'from-teal-500 to-blue-500',
      items: [
        {
          icon: HelpCircle,
          label: 'Help Center',
          description: 'Get help and find answers',
          type: 'link'
        },
        {
          icon: FileText,
          label: 'Terms & Privacy',
          description: 'Read our terms and privacy policy',
          type: 'link'
        },
        {
          icon: Clock,
          label: 'What\'s New',
          description: 'Latest features and updates',
          type: 'link'
        }
      ]
    }
  ];

  return (
    <div className="flex flex-col h-full relative" style={{ paddingBottom: '15px' }}>
      {/* Professional CSS-Only Settings Background */}
      <div className="fixed inset-0 bg-map-professional">
        {/* Settings gear patterns */}
        <div className="absolute inset-0">
          {/* Settings grid pattern */}
          <div className="absolute inset-0 opacity-8">
            <div 
              className="w-full h-full" 
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,105,0,0.6) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,105,0,0.6) 1px, transparent 1px),
                  linear-gradient(rgba(107,114,128,0.4) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(107,114,128,0.4) 1px, transparent 1px)
                `,
                backgroundSize: '120px 120px, 120px 120px, 30px 30px, 30px 30px'
              }}
            />
          </div>
          
          {/* Settings control zones */}
          <div className="absolute top-[5%] left-[5%] w-[40%] h-[30%] bg-gradient-to-br from-[#FF6900]/15 via-blue-500/8 to-transparent rounded-2xl" />
          <div className="absolute top-[10%] right-[5%] w-[35%] h-[25%] bg-gradient-to-bl from-purple-500/12 via-indigo-500/6 to-transparent rounded-2xl" />
          <div className="absolute bottom-[15%] left-[10%] w-[35%] h-[30%] bg-gradient-to-tr from-teal-500/12 via-cyan-500/6 to-transparent rounded-2xl" />
          <div className="absolute bottom-[5%] right-[10%] w-[30%] h-[25%] bg-gradient-to-tl from-green-500/10 via-emerald-500/5 to-transparent rounded-2xl" />
          
          {/* Settings panels */}
          <div className="absolute top-[35%] left-[35%] w-[30%] h-[30%] bg-gradient-radial from-[#FF6900]/18 via-[#FF6900]/9 to-transparent rounded-full" />
          <div className="absolute bottom-[40%] right-[25%] w-[25%] h-[25%] bg-gradient-radial from-gray-500/15 via-slate-500/8 to-transparent rounded-full" />
        </div>
        
        {/* Settings ambient lighting */}
        <div className="absolute inset-0">
          <div className="absolute top-[20%] left-[15%] w-[70%] h-[60%] bg-gradient-radial from-[#FF6900]/12 via-[#FF6900]/6 to-transparent" />
          <div className="absolute bottom-[30%] right-[20%] w-[60%] h-[50%] bg-gradient-radial from-gray-500/10 via-slate-500/4 to-transparent" />
        </div>
        
        {/* Professional overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/50" />
        <div className="absolute inset-0 bg-map-pattern opacity-30" />
      </div>
      
      <div className="relative z-10 flex flex-col min-h-full overflow-auto">
        <div className="p-3 sm:p-4 pb-6 space-y-3 sm:space-y-4">
          {settingsGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon;
            return (
              <Card key={groupIndex} className="glass border border-white/20 overflow-hidden hover:border-white/30 transition-all duration-300 rounded-3xl">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent" />
                <CardContent className="relative p-3 sm:p-4">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br ${group.color}/20 rounded-2xl flex items-center justify-center`}>
                      <GroupIcon className={`w-4 h-4 sm:w-5 sm:h-5 text-white`} />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {group.title}
                    </h3>
                  </div>
                  
                  <div className="space-y-2">
                    {group.items.map((item, itemIndex) => {
                      const Icon = item.icon;
                      
                      return (
                        <div key={itemIndex}>
                          {item.type === 'search' ? (
                            <div className="py-2 sm:py-3">
                              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-2xl flex items-center justify-center">
                                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-white font-medium text-sm sm:text-base">{item.label}</p>
                                  <p className="text-xs sm:text-sm text-gray-400">{item.description}</p>
                                </div>
                              </div>
                              <div className="space-y-3 sm:space-y-4">
                                <Input
                                  placeholder="Search brands..."
                                  value={searchQuery}
                                  onChange={(e) => setSearchQuery(e.target.value)}
                                  className="w-full glass border border-white/20 text-white placeholder-gray-400"
                                />
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                  {brandSuggestions
                                    .filter(brand => brand.toLowerCase().includes(searchQuery.toLowerCase()))
                                    .slice(0, 12)
                                    .map(brand => (
                                      <Button
                                        key={brand}
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => toggleBrandOptOut(brand)}
                                        className={`justify-start text-xs sm:text-sm p-2 h-auto transition-all duration-200 ${
                                          optedOutBrands.includes(brand)
                                            ? 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30'
                                            : 'glass border border-white/20 text-gray-300 hover:text-white hover:bg-white/10'
                                        }`}
                                      >
                                        {optedOutBrands.includes(brand) ? '✓ ' : ''}{brand}
                                      </Button>
                                    ))}
                                </div>
                                {optedOutBrands.length > 0 && (
                                  <div className="text-xs sm:text-sm text-gray-400">
                                    {optedOutBrands.length} brand(s) opted out
                                  </div>
                                )}
                              </div>
                            </div>
                          ) : (
                            <div 
                              className={`flex items-center gap-2 sm:gap-3 py-2 sm:py-3 px-2 sm:px-3 rounded-lg transition-all duration-200 ${
                                item.type === 'link' 
                                  ? 'cursor-pointer hover:bg-white/5 hover:scale-105' 
                                  : ''
                              }`}
                              onClick={item.action}
                            >
                              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300" />
                              </div>
                              
                              <div className="flex-1 min-w-0">
                                <p className="text-white font-medium text-sm sm:text-base">{item.label}</p>
                                <p className="text-xs sm:text-sm text-gray-400">{item.description}</p>
                                {item.note && (
                                  <p className="text-xs text-orange-400 mt-1">{item.note}</p>
                                )}
                                {item.disabled && (
                                  <p className="text-xs text-gray-500 mt-1">Disabled by auto-collect</p>
                                )}
                              </div>
                              
                              <div className="flex-shrink-0">
                                {item.type === 'toggle' ? (
                                  <Switch 
                                    checked={item.value} 
                                    onCheckedChange={item.onChange}
                                    disabled={item.disabled}
                                    className="data-[state=checked]:bg-[#FF6900]"
                                  />
                                ) : item.type === 'select' ? (
                                  <Select value={item.value} onValueChange={item.onChange} disabled={item.disabled}>
                                    <SelectTrigger className="w-24 sm:w-32 glass border border-white/20 text-white text-xs sm:text-sm">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="glass border border-white/20">
                                      {item.options?.map((option: any) => (
                                        <SelectItem key={option.value} value={option.value} className="text-white hover:bg-white/10">
                                          {option.label}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                ) : (
                                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                                )}
                              </div>
                            </div>
                          )}
                          
                          {itemIndex < group.items.length - 1 && (
                            <Separator className="my-1 sm:my-2 bg-white/10" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {/* Enhanced App Info */}
          <Card className="glass border border-white/20">
            <CardContent className="p-4 sm:p-6 text-center">
              <div className="space-y-2 sm:space-y-3">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#FF6900] to-orange-600 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto shadow-lg">
                  <span className="text-white text-lg sm:text-2xl font-bold">E</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white">EmberX</h3>
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm text-gray-400">Version 1.0.0</p>
                  <Badge className="bg-[#FF6900]/20 text-[#FF6900] border-[#FF6900]/30 text-xs">
                    Latest Version
                  </Badge>
                </div>
                <p className="text-xs text-gray-500">
                  © 2024 EmberX. All rights reserved.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Sign Out */}
          <Card className="bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-500/30 glass">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-center gap-2 sm:gap-3 text-red-400 cursor-pointer hover:text-red-300 transition-colors">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-500/20 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="font-medium text-sm sm:text-base">Sign Out</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}