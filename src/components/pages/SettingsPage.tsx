import { useState } from 'react';
import { 
  Moon, Sun, Bell, MapPin, Shield, CreditCard, 
  HelpCircle, FileText, LogOut, ChevronRight, 
  Smartphone, Volume2, Eye, Radius, Search, DollarSign,
  Building2
} from 'lucide-react';
import { Switch } from '../ui/switch';
import { Card, CardContent } from '../ui/card';
import { Separator } from '../ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { useTheme } from '../ThemeProvider';

interface SettingsPageProps {
  onBrandConsoleAccess?: () => void;
}

export function SettingsPage({ onBrandConsoleAccess }: SettingsPageProps = {}) {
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
    { value: 'brands', label: 'Only selected brands' },
    { value: 'timer-30m', label: 'Timer < 30 mins' },
    { value: 'timer-1h', label: 'Timer < 1 hour' },
    { value: 'timer-2h', label: 'Timer < 2 hours' },
    { value: 'timer-4h', label: 'Timer < 4 hours' },
    { value: 'timer-8h', label: 'Timer < 8 hours' },
    { value: 'timer-12h', label: 'Timer < 12 hours' },
    { value: 'timer-24h', label: 'Timer < 24 hours' },
    { value: 'expiring-only', label: 'Only expiring rewards' }
  ];

  const currencyOptions = [
    { value: 'usd', label: 'USD ($)' },
    { value: 'eur', label: 'EUR (€)' },
    { value: 'gbp', label: 'GBP (£)' },
    { value: 'emberx', label: 'EmberX (EX)' }
  ];

  const brandSuggestions = ['Starbucks', 'Chipotle', 'Nike', 'Nero', 'West Ham', 'McDonald\'s'];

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
      items: [
        {
          icon: theme === 'dark' ? Moon : Sun,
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
          value: false
        }
      ]
    },
    {
      title: 'Brand Preferences',
      items: [
        {
          icon: Search,
          label: 'Manage Brand Visibility',
          description: 'Search and opt-out of specific brands',
          type: 'search'
        }
      ]
    },
    {
      title: 'Currency',
      items: [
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
      title: 'Privacy & Security',
      items: [
        {
          icon: MapPin,
          label: 'Location Services',
          description: 'Allow app to access your location',
          type: 'toggle',
          value: true
        },
        {
          icon: Shield,
          label: 'Privacy Settings',
          description: 'Manage your privacy preferences',
          type: 'link'
        }
      ]
    },
    {
      title: 'Business',
      items: [
        {
          icon: Building2,
          label: 'Brand Console',
          description: 'Access the business dashboard',
          type: 'link',
          action: onBrandConsoleAccess
        }
      ]
    },
    {
      title: 'Support',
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
        }
      ]
    }
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900">
      <div className="p-3 sm:p-4 pt-6 space-y-4 sm:space-y-6 max-w-4xl mx-auto w-full">
        {settingsGroups.map((group, groupIndex) => (
          <Card key={groupIndex} className="border border-gray-200 dark:border-gray-700">
            <CardContent className="p-3 sm:p-4">
              <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wide">
                {group.title}
              </h3>
              
              <div className="space-y-1">
                {group.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  
                  return (
                    <div key={itemIndex}>
                      {item.type === 'search' ? (
                        <div className="py-3">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg flex-shrink-0">
                              <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-gray-900 dark:text-white">{item.label}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <Input
                              placeholder="Search brands..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              className="w-full"
                            />
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                              {brandSuggestions
                                .filter(brand => brand.toLowerCase().includes(searchQuery.toLowerCase()))
                                .map(brand => (
                                <Button
                                  key={brand}
                                  variant={optedOutBrands.includes(brand) ? "destructive" : "outline"}
                                  size="sm"
                                  onClick={() => toggleBrandOptOut(brand)}
                                  className="text-xs sm:text-sm px-2 py-1 justify-center truncate"
                                >
                                  <span className="truncate">{brand}</span>
                                  <span className="ml-1 flex-shrink-0">
                                    {optedOutBrands.includes(brand) ? '✕' : '✓'}
                                  </span>
                                </Button>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between py-3 gap-3">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg flex-shrink-0">
                              <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-gray-900 dark:text-white truncate">{item.label}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400 truncate sm:whitespace-normal">{item.description}</p>
                              {item.note && (
                                <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">{item.note}</p>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex-shrink-0">
                            {item.type === 'toggle' ? (
                              <Switch 
                                checked={item.value} 
                                onCheckedChange={item.onChange}
                                disabled={item.disabled}
                              />
                            ) : item.type === 'select' ? (
                              <Select value={item.value} onValueChange={item.onChange} disabled={item.disabled}>
                                <SelectTrigger className="w-24 sm:w-32">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {item.options?.map((option: any) => (
                                    <SelectItem key={option.value} value={option.value}>
                                      {option.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            ) : (
                              <ChevronRight className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                        </div>
                      )}
                      
                      {itemIndex < group.items.length - 1 && (
                        <Separator className="my-1" />
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* App Info */}
        <Card className="border border-gray-200 dark:border-gray-700">
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="space-y-2">
              <h3 className="text-lg text-gray-900 dark:text-white">EmberX</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Version 1.0.0</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">
                © 2024 EmberX. All rights reserved.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Sign Out */}
        <Card className="border border-red-200 dark:border-red-800">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-center sm:justify-start gap-3 text-red-600 dark:text-red-400 cursor-pointer">
              <LogOut className="w-5 h-5 flex-shrink-0" />
              <span>Sign Out</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}