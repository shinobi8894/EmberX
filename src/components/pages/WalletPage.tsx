import { Coins, TrendingUp, Eye, EyeOff, Send, ArrowDownToLine, PieChart, Clock, Gift, Ticket, Star, ChevronRight, Copy, QrCode, User, Loader2, CheckCircle, X, Users, Zap, BarChart3, ArrowUpRight, ArrowDownRight, Flame } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { toast } from 'sonner@2.0.3';

export function WalletPage() {
  const [showBalance, setShowBalance] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showSendModal, setShowSendModal] = useState(false);
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [sendForm, setSendForm] = useState({
    recipient: '',
    amount: '',
    asset: 'emberx',
    note: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);

  // Mock user wallet address for receive functionality
  const walletAddress = 'EX1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t';

  const portfolioData = [
    { name: 'EmberX', value: 2847.21, color: '#FF3300', percentage: 78.8 },
    { name: 'Rewards', value: 456.32, color: '#3b82f6', percentage: 12.6 },
    { name: 'Vouchers', value: 187.45, color: '#10b981', percentage: 5.2 },
    { name: 'Brand Tokens', value: 124.00, color: '#ec4899', percentage: 3.4 },
  ];
  
  const assets = [
    { 
      name: 'EmberX Token', 
      symbol: 'EX', 
      amount: '1,250.75', 
      value: '$2,847.21', 
      change: '+12.5%', 
      changeValue: '+318.74',
      color: 'text-[#FF3300]',
      bgColor: 'bg-[#FF3300]',
      type: 'emberx',
      icon: Flame,
      hasTimer: false
    },
    { 
      name: 'West Ham Reward', 
      symbol: 'WHR', 
      amount: '5', 
      value: '$156.32', 
      change: '+2.1%', 
      changeValue: '+3.21',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
      type: 'reward',
      icon: Gift,
      hasTimer: true,
      daysLeft: 14
    },
    { 
      name: 'Nero Vouchers', 
      symbol: 'NV', 
      amount: '8', 
      value: '$87.45', 
      change: '0%', 
      changeValue: '0.00',
      color: 'text-green-500',
      bgColor: 'bg-green-500',
      type: 'voucher',
      icon: Ticket,
      hasTimer: true,
      daysLeft: 3
    },
    { 
      name: 'Nero Tokens', 
      symbol: 'NT', 
      amount: '124', 
      value: '$124.00', 
      change: '+5.2%', 
      changeValue: '+6.12',
      color: 'text-pink-500',
      bgColor: 'bg-pink-500',
      type: 'brand-token',
      icon: Star,
      hasTimer: false
    },
  ];

  const recentTransactions = [
    { id: 1, type: 'received', asset: 'EmberX', amount: '+50 EX', value: '+$114.25', from: '@starbucks_uk', time: '2 min ago', icon: ArrowDownRight, color: 'text-green-400' },
    { id: 2, type: 'sent', asset: 'Nero Vouchers', amount: '-2 NV', value: '-$21.86', to: '@alex_chen', time: '1 hour ago', icon: ArrowUpRight, color: 'text-red-400' },
    { id: 3, type: 'received', asset: 'West Ham Reward', amount: '+1 WHR', value: '+$31.26', from: 'Campaign Auto-collect', time: '3 hours ago', icon: ArrowDownRight, color: 'text-green-400' },
    { id: 4, type: 'sent', asset: 'EmberX', amount: '-25 EX', value: '-$57.13', to: '@sarah_m', time: '1 day ago', icon: ArrowUpRight, color: 'text-red-400' },
  ];

  const expiringAssets = assets.filter(asset => asset.hasTimer && asset.daysLeft && asset.daysLeft <= 7);
  const totalValue = showBalance ? '$3,614.98' : '****';
  const totalChange = showBalance ? '+$328.07' : '****';
  const totalChangePercent = showBalance ? '+10.0%' : '****';

  const getAssetsByType = (type: string) => {
    if (type === 'all') return assets;
    return assets.filter(asset => asset.type === type);
  };

  const handleSendSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validate form
    if (!sendForm.recipient || !sendForm.amount) {
      toast.error('Please fill in all required fields');
      setIsLoading(false);
      return;
    }

    if (parseFloat(sendForm.amount) <= 0) {
      toast.error('Amount must be greater than 0');
      setIsLoading(false);
      return;
    }

    // Simulate sending
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setSendSuccess(true);
    toast.success('Transaction sent successfully!');
    
    // Reset form after success
    setTimeout(() => {
      setSendSuccess(false);
      setShowSendModal(false);
      setSendForm({ recipient: '', amount: '', asset: 'emberx', note: '' });
    }, 2000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const getAssetBalance = (assetType: string) => {
    const asset = assets.find(a => a.type === assetType);
    return asset ? parseFloat(asset.amount.replace(',', '')) : 0;
  };

  const getAssetName = (assetType: string) => {
    switch (assetType) {
      case 'emberx': return 'EmberX Token';
      case 'reward': return 'West Ham Reward';
      case 'voucher': return 'Nero Vouchers';
      case 'brand-token': return 'Nero Tokens';
      default: return 'Unknown Asset';
    }
  };

  return (
    <div className="flex flex-col h-full relative" style={{ paddingBottom: '15px' }}>
      {/* Professional CSS-Only Wallet Background */}
      <div className="fixed inset-0 bg-map-professional">
        {/* Wealth visualization patterns */}
        <div className="absolute inset-0">
          {/* Financial grid pattern */}
          <div className="absolute inset-0 opacity-5">
            <div 
              className="w-full h-full" 
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,105,0,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,105,0,0.3) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px'
              }}
            />
          </div>
          
          {/* Wealth zones */}
          <div className="absolute top-[10%] left-[5%] w-[30%] h-[25%] bg-gradient-to-br from-[#FF6900]/10 via-emerald-500/5 to-transparent rounded-xl" />
          <div className="absolute top-[5%] right-[10%] w-[35%] h-[30%] bg-gradient-to-bl from-blue-500/8 via-cyan-500/4 to-transparent rounded-xl" />
          <div className="absolute bottom-[20%] left-[10%] w-[40%] h-[25%] bg-gradient-to-tr from-green-500/8 via-[#FF6900]/6 to-transparent rounded-xl" />
          <div className="absolute bottom-[10%] right-[15%] w-[30%] h-[20%] bg-gradient-to-tl from-purple-500/6 via-pink-500/4 to-transparent rounded-xl" />
          
          {/* Portfolio accent lights */}
          <div className="absolute top-[30%] left-[40%] w-[20%] h-[20%] bg-gradient-radial from-[#FF6900]/12 via-[#FF6900]/6 to-transparent rounded-full" />
          <div className="absolute bottom-[40%] right-[30%] w-[25%] h-[25%] bg-gradient-radial from-green-500/8 via-emerald-500/4 to-transparent rounded-full" />
        </div>
        
        {/* Ambient wealth lighting */}
        <div className="absolute inset-0">
          <div className="absolute top-[25%] left-[20%] w-[60%] h-[50%] bg-gradient-radial from-[#FF6900]/8 via-[#FF6900]/3 to-transparent" />
          <div className="absolute bottom-[25%] right-[20%] w-[50%] h-[40%] bg-gradient-radial from-emerald-500/6 via-green-500/2 to-transparent" />
        </div>
        
        {/* Professional overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/40" />
        <div className="absolute inset-0 bg-map-pattern opacity-20" />
      </div>
      
      <div className="relative z-10 flex flex-col min-h-full p-3 sm:p-4 pb-6 space-y-3 sm:space-y-4 overflow-auto">
      
        {/* Enhanced Balance Card */}
        <div className="relative">
          <Card className="glass-strong shadow-2xl overflow-hidden border border-white/20 rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF6900]/15 via-transparent to-emerald-500/10" />
            <CardHeader className="relative pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#FF6900] to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-white text-base sm:text-lg">Total Portfolio</CardTitle>
                    <p className="text-gray-300 text-xs sm:text-sm">All assets combined</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowBalance(!showBalance)}
                  className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-200 border border-white/20"
                >
                  {showBalance ? <Eye className="w-4 h-4 sm:w-5 sm:h-5 text-gray-200" /> : <EyeOff className="w-4 h-4 sm:w-5 sm:h-5 text-gray-200" />}
                </button>
              </div>
            </CardHeader>
            <CardContent className="relative space-y-4 sm:space-y-6">
              <div>
                <h2 className="text-2xl sm:text-4xl font-bold text-white mb-1">{totalValue}</h2>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-medium text-sm sm:text-base">{totalChange}</span>
                  <Badge className="bg-emerald-400/20 text-emerald-400 border-emerald-400/30 text-xs sm:text-sm">
                    {totalChangePercent}
                  </Badge>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="bg-[#FF6900]/20 border-[#FF6900]/30 text-white hover:bg-[#FF6900]/30 backdrop-blur-sm text-xs sm:text-sm p-2 sm:p-3 rounded-2xl"
                  onClick={() => setShowSendModal(true)}
                >
                  <Send className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Send</span>
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="bg-blue-500/20 border-blue-500/30 text-white hover:bg-blue-500/30 backdrop-blur-sm text-xs sm:text-sm p-2 sm:p-3 rounded-2xl"
                  onClick={() => setShowReceiveModal(true)}
                >
                  <ArrowDownToLine className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Receive</span>
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="bg-emerald-500/20 border-emerald-500/30 text-white hover:bg-emerald-500/30 backdrop-blur-sm text-xs sm:text-sm p-2 sm:p-3 rounded-2xl"
                >
                  <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Analytics</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {/* Portfolio Performance */}
          <Card className="glass border border-white/20 rounded-2xl">
            <CardHeader className="pb-1 sm:pb-2">
              <CardTitle className="flex items-center gap-1 sm:gap-2 text-sm sm:text-base text-white">
                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                <span className="text-xs sm:text-sm">24h Performance</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-center">
                <p className="text-lg sm:text-2xl font-bold text-emerald-400">+14.8%</p>
                <p className="text-xs sm:text-sm text-gray-300">+$485.62</p>
              </div>
            </CardContent>
          </Card>

          {/* Active Rewards */}
          <Card className="glass border border-white/20 rounded-2xl">
            <CardHeader className="pb-1 sm:pb-2">
              <CardTitle className="flex items-center gap-1 sm:gap-2 text-sm sm:text-base text-white">
                <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-[#FF6900]" />
                <span className="text-xs sm:text-sm">Active Rewards</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-center">
                <p className="text-lg sm:text-2xl font-bold text-[#FF6900]">13</p>
                <p className="text-xs sm:text-sm text-gray-300">Ready to collect</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Expiring Assets Alert */}
        {expiringAssets.length > 0 && (
          <Card className="border-orange-500/30 bg-gradient-to-r from-orange-500/10 to-red-500/10 glass border border-orange-500/40 rounded-3xl">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-500/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-orange-200 font-medium mb-1 text-sm sm:text-base">⏰ Expiring Soon!</h4>
                  <p className="text-xs sm:text-sm text-orange-300/80 mb-2 sm:mb-3">
                    {expiringAssets.length} reward(s) expiring within 7 days. Use them now!
                  </p>
                  <div className="space-y-2">
                    {expiringAssets.map((asset, index) => (
                      <div key={index} className="flex items-center justify-between bg-black/30 rounded-lg sm:rounded-xl p-2 sm:p-3 backdrop-blur-sm border border-white/10">
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                          <div className={`w-6 h-6 sm:w-8 sm:h-8 ${asset.bgColor}/20 rounded-md sm:rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <asset.icon className={`w-3 h-3 sm:w-4 sm:h-4 ${asset.color}`} />
                          </div>
                          <span className="text-xs sm:text-sm text-white font-medium truncate">{asset.name}</span>
                        </div>
                        <Badge variant={asset.daysLeft && asset.daysLeft <= 3 ? "destructive" : "secondary"} className="bg-red-500/20 text-red-400 border-red-500/30 text-xs flex-shrink-0 ml-2">
                          {asset.daysLeft}d left
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Enhanced Assets Section */}
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-semibold text-white">Your Assets</h3>
            <Button variant="outline" size="sm" className="glass border border-white/20 text-gray-200 text-xs sm:text-sm p-2 sm:p-3 rounded-2xl">
              <PieChart className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
              <span className="hidden sm:inline">View Distribution</span>
            </Button>
          </div>
          
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full grid-cols-5 glass border border-white/20 p-1 bg-gray-800/30 rounded-2xl">
              <TabsTrigger value="all" className="text-gray-300 data-[state=active]:bg-[#FF6900]/20 data-[state=active]:text-[#FF6900] hover:text-white transition-colors text-xs sm:text-sm px-1 sm:px-3 rounded-xl">All</TabsTrigger>
              <TabsTrigger value="emberx" className="text-gray-300 data-[state=active]:bg-[#FF6900]/20 data-[state=active]:text-[#FF6900] hover:text-white transition-colors text-xs sm:text-sm px-1 sm:px-3 rounded-xl">EX</TabsTrigger>
              <TabsTrigger value="reward" className="text-gray-300 data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400 hover:text-white transition-colors text-xs sm:text-sm px-1 sm:px-3 rounded-xl">Rwd</TabsTrigger>
              <TabsTrigger value="voucher" className="text-gray-300 data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400 hover:text-white transition-colors text-xs sm:text-sm px-1 sm:px-3 rounded-xl">Vch</TabsTrigger>
              <TabsTrigger value="brand-token" className="text-gray-300 data-[state=active]:bg-pink-500/20 data-[state=active]:text-pink-400 hover:text-white transition-colors text-xs sm:text-sm px-1 sm:px-3 rounded-xl">Tkn</TabsTrigger>
            </TabsList>
          
            <TabsContent value="all" className="mt-3 sm:mt-4">
              <div className="space-y-2 sm:space-y-3">
                {getAssetsByType('all').map((asset, index) => (
                  <Card key={index} className="cursor-pointer hover:shadow-xl transition-all duration-300 glass border border-white/20 hover:border-white/30 rounded-2xl">
                    <CardContent className="p-3 sm:p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                          <div className={`w-10 h-10 sm:w-12 sm:h-12 ${asset.bgColor}/20 rounded-2xl flex items-center justify-center border border-white/20 flex-shrink-0`}>
                            <asset.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${asset.color}`} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-white text-sm sm:text-base truncate">{asset.name}</p>
                            <div className="flex items-center gap-2">
                              <p className="text-xs sm:text-sm text-gray-300">{asset.symbol}</p>
                              {asset.hasTimer && asset.daysLeft && (
                                <Badge variant={asset.daysLeft <= 3 ? "destructive" : "secondary"} className="text-xs bg-orange-500/20 text-orange-400 border-orange-500/30">
                                  {asset.daysLeft}d
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                          <div className="text-right">
                            <p className="font-medium text-white text-sm sm:text-base">{showBalance ? asset.amount : '****'}</p>
                            <div className="flex items-center gap-1 sm:gap-2 justify-end">
                              <p className="text-xs sm:text-sm text-gray-300">
                                {showBalance ? asset.value : '****'}
                              </p>
                              <span className={`text-xs px-1 sm:px-2 py-0.5 sm:py-1 rounded font-medium ${
                                asset.change.startsWith('+') ? 'bg-emerald-500/20 text-emerald-400' :
                                asset.change.startsWith('-') ? 'bg-red-500/20 text-red-400' :
                                'bg-gray-500/20 text-gray-400'
                              }`}>
                                {asset.change}
                              </span>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

          {/* Similar updates for other tabs... */}
          <TabsContent value="emberx" className="mt-4">
            <div className="space-y-3">
              {getAssetsByType('emberx').map((asset, index) => (
                <Card key={index} className="bg-gray-800/20 border-gray-700/30 backdrop-blur-xl">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${asset.bgColor}/20 rounded-2xl flex items-center justify-center`}>
                          <asset.icon className={`w-6 h-6 ${asset.color}`} />
                        </div>
                        <div>
                          <p className="font-semibold text-white">{asset.name}</p>
                          <p className="text-sm text-gray-400">{asset.symbol}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-semibold text-white">{showBalance ? asset.amount : '****'}</p>
                        <p className="text-sm text-gray-400">
                          {showBalance ? asset.value : '****'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* More tab contents with similar styling... */}
          <TabsContent value="reward" className="mt-4">
            <div className="space-y-3">
              {getAssetsByType('reward').map((asset, index) => (
                <Card key={index} className="bg-gray-800/20 border-gray-700/30 backdrop-blur-xl">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${asset.bgColor}/20 rounded-2xl flex items-center justify-center`}>
                          <asset.icon className={`w-6 h-6 ${asset.color}`} />
                        </div>
                        <div>
                          <p className="font-semibold text-white">{asset.name}</p>
                          <div className="flex items-center gap-2">
                            <p className="text-sm text-gray-400">{asset.symbol}</p>
                            {asset.hasTimer && asset.daysLeft && (
                              <Badge variant={asset.daysLeft <= 3 ? "destructive" : "secondary"} className="text-xs">
                                {asset.daysLeft}d left
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-semibold text-white">{showBalance ? asset.amount : '****'}</p>
                        <p className="text-sm text-gray-400">
                          {showBalance ? asset.value : '****'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="voucher" className="mt-4">
            <div className="space-y-3">
              {getAssetsByType('voucher').map((asset, index) => (
                <Card key={index} className="bg-gray-800/20 border-gray-700/30 backdrop-blur-xl">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${asset.bgColor}/20 rounded-2xl flex items-center justify-center`}>
                          <asset.icon className={`w-6 h-6 ${asset.color}`} />
                        </div>
                        <div>
                          <p className="font-semibold text-white">{asset.name}</p>
                          <div className="flex items-center gap-2">
                            <p className="text-sm text-gray-400">{asset.symbol}</p>
                            {asset.hasTimer && asset.daysLeft && (
                              <Badge variant={asset.daysLeft <= 3 ? "destructive" : "secondary"} className="text-xs">
                                {asset.daysLeft}d left
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-semibold text-white">{showBalance ? asset.amount : '****'}</p>
                        <p className="text-sm text-gray-400">
                          {showBalance ? asset.value : '****'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="brand-token" className="mt-4">
            <div className="space-y-3">
              {getAssetsByType('brand-token').map((asset, index) => (
                <Card key={index} className="bg-gray-800/20 border-gray-700/30 backdrop-blur-xl">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${asset.bgColor}/20 rounded-2xl flex items-center justify-center`}>
                          <asset.icon className={`w-6 h-6 ${asset.color}`} />
                        </div>
                        <div>
                          <p className="font-semibold text-white">{asset.name}</p>
                          <p className="text-sm text-gray-400">{asset.symbol}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-semibold text-white">{showBalance ? asset.amount : '****'}</p>
                        <p className="text-sm text-gray-400">
                          {showBalance ? asset.value : '****'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

        {/* Recent Transactions */}
        <div className="space-y-3 sm:space-y-4">
          <h3 className="text-base sm:text-lg font-semibold text-white">Recent Activity</h3>
          <Card className="glass border border-white/20 rounded-3xl">
            <CardContent className="p-0">
              <div className="space-y-0">
                {recentTransactions.map((tx, index) => (
                  <div key={tx.id} className={`p-3 sm:p-4 flex items-center justify-between hover:bg-white/5 transition-colors ${index !== recentTransactions.length - 1 ? 'border-b border-white/10' : ''}`}>
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                      <div className={`w-8 h-8 sm:w-10 sm:h-10 ${tx.type === 'received' ? 'bg-emerald-500/20' : 'bg-red-500/20'} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                        <tx.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${tx.color}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-white font-medium text-sm sm:text-base truncate">{tx.asset}</p>
                        <p className="text-xs text-gray-300 truncate">
                          {tx.type === 'received' ? `From ${tx.from}` : `To ${tx.to}`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-2">
                      <p className={`font-medium text-sm sm:text-base ${tx.color}`}>{tx.amount}</p>
                      <p className="text-xs text-gray-300">{tx.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Send Modal */}
      <Dialog open={showSendModal} onOpenChange={setShowSendModal}>
        <DialogContent className="sm:max-w-md glass-strong border border-white/20 backdrop-blur-2xl rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-white">
              <div className="w-10 h-10 bg-[#FF6900]/20 rounded-2xl flex items-center justify-center">
                <Send className="w-5 h-5 text-[#FF6900]" />
              </div>
              Send Assets
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Send EmberX tokens, rewards, or vouchers to another user
            </DialogDescription>
          </DialogHeader>

          {sendSuccess ? (
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-green-500/20 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-green-500/30">
                <CheckCircle className="w-10 h-10 text-green-400" />
              </div>
              <h3 className="text-xl text-white mb-2">
                Transaction Sent!
              </h3>
              <p className="text-gray-400">
                Your {getAssetName(sendForm.asset)} has been sent successfully.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSendSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="asset" className="text-white">Asset Type</Label>
                <Select value={sendForm.asset} onValueChange={(value) => setSendForm({...sendForm, asset: value})}>
                  <SelectTrigger className="bg-white/5 border-white/20 text-white rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                    <SelectValue placeholder="Select asset" />
                  </SelectTrigger>
                  <SelectContent className="glass-strong border-white/20 rounded-2xl backdrop-blur-2xl">
                    <SelectItem value="emberx" className="text-white hover:bg-white/10 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Flame className="w-4 h-4 text-[#FF6900]" />
                        EmberX Token (1,250.75 EX)
                      </div>
                    </SelectItem>
                    <SelectItem value="reward" className="text-white hover:bg-white/10 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Gift className="w-4 h-4 text-blue-400" />
                        West Ham Reward (5 WHR)
                      </div>
                    </SelectItem>
                    <SelectItem value="voucher" className="text-white hover:bg-white/10 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Ticket className="w-4 h-4 text-green-400" />
                        Nero Vouchers (8 NV)
                      </div>
                    </SelectItem>
                    <SelectItem value="brand-token" className="text-white hover:bg-white/10 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-pink-400" />
                        Nero Tokens (124 NT)
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipient" className="text-white">Recipient</Label>
                <div className="relative">
                  <Input
                    id="recipient"
                    value={sendForm.recipient}
                    onChange={(e) => setSendForm({...sendForm, recipient: e.target.value})}
                    placeholder="Username or wallet address"
                    className="pl-10 bg-white/5 border-white/20 text-white placeholder-gray-400 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors"
                    disabled={isLoading}
                  />
                  <User className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="bg-white/5 border-white/20 text-gray-300 hover:bg-white/10 rounded-xl"
                    onClick={() => setSendForm({...sendForm, recipient: '@alexsmith'})}
                    disabled={isLoading}
                  >
                    <Users className="w-3 h-3 mr-1" />
                    @alexsmith
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="bg-white/5 border-white/20 text-gray-300 hover:bg-white/10 rounded-xl"
                    onClick={() => setSendForm({...sendForm, recipient: '@sarah_jones'})}
                    disabled={isLoading}
                  >
                    <Users className="w-3 h-3 mr-1" />
                    @sarah_jones
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount" className="text-white">Amount</Label>
                <div className="relative">
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    value={sendForm.amount}
                    onChange={(e) => setSendForm({...sendForm, amount: e.target.value})}
                    placeholder="0.00"
                    className="bg-white/5 border-white/20 text-white placeholder-gray-400 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors"
                    disabled={isLoading}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-400">
                    Max: {getAssetBalance(sendForm.asset)}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="bg-white/5 border-white/20 text-gray-300 hover:bg-white/10 rounded-xl"
                    onClick={() => setSendForm({...sendForm, amount: (getAssetBalance(sendForm.asset) * 0.25).toString()})}
                    disabled={isLoading}
                  >
                    25%
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="bg-white/5 border-white/20 text-gray-300 hover:bg-white/10 rounded-xl"
                    onClick={() => setSendForm({...sendForm, amount: (getAssetBalance(sendForm.asset) * 0.5).toString()})}
                    disabled={isLoading}
                  >
                    50%
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="bg-white/5 border-white/20 text-gray-300 hover:bg-white/10 rounded-xl"
                    onClick={() => setSendForm({...sendForm, amount: getAssetBalance(sendForm.asset).toString()})}
                    disabled={isLoading}
                  >
                    Max
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="note" className="text-white">Note (optional)</Label>
                <Textarea
                  id="note"
                  value={sendForm.note}
                  onChange={(e) => setSendForm({...sendForm, note: e.target.value})}
                  placeholder="Add a message..."
                  rows={2}
                  className="bg-white/5 border-white/20 text-white placeholder-gray-400 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors"
                  disabled={isLoading}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1 bg-white/5 border-white/20 text-gray-300 hover:bg-white/10 rounded-2xl"
                  onClick={() => setShowSendModal(false)}
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-[#FF6900] to-[#E55A00] hover:from-[#E55A00] hover:to-[#FF6900] rounded-2xl shadow-lg"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Transaction
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Receive Modal */}
      <Dialog open={showReceiveModal} onOpenChange={setShowReceiveModal}>
        <DialogContent className="sm:max-w-md glass-strong border border-white/20 backdrop-blur-2xl rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-white">
              <div className="w-10 h-10 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                <ArrowDownToLine className="w-5 h-5 text-blue-400" />
              </div>
              Receive Assets
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Share your wallet address or QR code to receive assets
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div className="text-center">
              <div className="w-40 h-40 bg-white rounded-3xl mx-auto mb-4 flex items-center justify-center border-4 border-white/20 shadow-2xl">
                <QrCode className="w-24 h-24 text-gray-900" />
              </div>
              <p className="text-sm text-gray-400 mb-2">Scan QR code to send assets</p>
            </div>

            <div className="space-y-2">
              <Label className="text-white">Wallet Address</Label>
              <div className="flex gap-2">
                <Input
                  value={walletAddress}
                  readOnly
                  className="bg-white/5 border-white/20 text-white rounded-2xl backdrop-blur-sm"
                />
                <Button 
                  variant="outline" 
                  size="icon"
                  className="bg-white/5 border-white/20 text-gray-300 hover:bg-white/10 rounded-2xl"
                  onClick={() => copyToClipboard(walletAddress)}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500">Click to copy your wallet address</p>
            </div>

            <Button 
              onClick={() => setShowReceiveModal(false)}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-500 rounded-2xl shadow-lg"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}