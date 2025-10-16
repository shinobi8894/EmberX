import { useState } from 'react';
import { MapPin, Clock, Gift, Star, Ticket, Plus, Search, Filter, Navigation, Zap, Target, Compass } from 'lucide-react';
import { RewardCard } from './RewardCard';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';

interface Reward {
  id: string;
  type: 'emberx' | 'brand-reward' | 'voucher';
  name: string;
  brand: string;
  amount: string;
  distance: number;
  collectionTimeLeft: number; // in minutes - time to collect
  expiryTimeLeft?: number; // in minutes - time to use after collection
  x: number; // position on map (percentage)
  y: number; // position on map (percentage)
  isPrivate: boolean;
}

const mockRewards: Reward[] = [
  {
    id: '1',
    type: 'emberx',
    name: 'EmberX Tokens',
    brand: 'EmberX',
    amount: '50 EX',
    distance: 120,
    collectionTimeLeft: 45,
    x: 60,
    y: 40,
    isPrivate: false
  }
];

export function MapView() {
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [userLocation] = useState({ x: 50, y: 50 }); // User position

  const getRewardIcon = (type: string) => {
    switch (type) {
      case 'emberx':
        return <Gift className="w-4 h-4 sm:w-5 sm:h-5" />;
      case 'brand-reward':
        return <Star className="w-4 h-4 sm:w-5 sm:h-5" />;
      case 'voucher':
        return <Ticket className="w-4 h-4 sm:w-5 sm:h-5" />;
      default:
        return <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />;
    }
  };

  const getRewardColor = (type: string, isPrivate: boolean, timeLeft: number) => {
    const baseColor = isPrivate ? 'from-purple-500 to-purple-700' : 
      type === 'emberx' ? 'from-[#FF6900] to-[#FF3300]' :
      type === 'brand-reward' ? 'from-blue-500 to-blue-700' :
      type === 'voucher' ? 'from-green-500 to-green-700' : 'from-gray-500 to-gray-700';
    
    // Add enhanced pulsing animation for urgent timers
    if (timeLeft <= 30) {
      return `bg-gradient-to-br ${baseColor} animate-pulse shadow-2xl shadow-red-500/60 border-red-400/40`;
    }
    return `bg-gradient-to-br ${baseColor} shadow-xl`;
  };

  const formatTimeLeft = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      
      {/* Professional CSS-Only Map Background */}
      <div className="absolute inset-0 bg-map-professional">
        {/* Street Grid System */}
        <div className="absolute inset-0">
          {/* Major Roads - Horizontal */}
          <div className="absolute top-[20%] left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent shadow-sm" />
          <div className="absolute top-[35%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <div className="absolute top-[65%] left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/18 to-transparent shadow-sm" />
          <div className="absolute top-[80%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/12 to-transparent" />
          
          {/* Major Roads - Vertical */}
          <div className="absolute top-0 bottom-0 left-[15%] w-[2px] bg-gradient-to-b from-transparent via-white/20 to-transparent shadow-sm" />
          <div className="absolute top-0 bottom-0 left-[30%] w-[1px] bg-gradient-to-b from-transparent via-white/15 to-transparent" />
          <div className="absolute top-0 bottom-0 left-[60%] w-[2px] bg-gradient-to-b from-transparent via-white/18 to-transparent shadow-sm" />
          <div className="absolute top-0 bottom-0 left-[85%] w-[1px] bg-gradient-to-b from-transparent via-white/12 to-transparent" />
          
          {/* Secondary Streets */}
          <div className="absolute top-[50%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-0 bottom-0 left-[45%] w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent" />
          <div className="absolute top-0 bottom-0 left-[75%] w-[1px] bg-gradient-to-b from-transparent via-white/8 to-transparent" />
        </div>
        
        {/* City Blocks and Districts */}
        <div className="absolute inset-0">
          {/* Residential Area */}
          <div className="absolute top-[10%] left-[5%] w-[25%] h-[25%] bg-gradient-to-br from-green-500/4 via-emerald-500/2 to-transparent rounded-lg" />
          
          {/* Business District */}
          <div className="absolute top-[5%] right-[10%] w-[30%] h-[35%] bg-gradient-to-bl from-blue-500/6 via-cyan-500/3 to-transparent rounded-lg" />
          
          {/* Shopping Area */}
          <div className="absolute bottom-[20%] left-[10%] w-[35%] h-[30%] bg-gradient-to-tr from-[#FF6900]/8 via-orange-500/4 to-transparent rounded-lg" />
          
          {/* Mixed Use */}
          <div className="absolute bottom-[10%] right-[15%] w-[25%] h-[25%] bg-gradient-to-tl from-purple-500/4 via-violet-500/2 to-transparent rounded-lg" />
          
          {/* Central Plaza */}
          <div className="absolute top-[40%] left-[40%] w-[20%] h-[20%] bg-gradient-to-br from-yellow-500/3 via-amber-500/2 to-transparent rounded-full" />
        </div>
        
        {/* Major Intersections */}
        <div className="absolute inset-0">
          <div className="absolute top-[20%] left-[15%] w-[6px] h-[6px] bg-white/25 rounded-full shadow-lg" />
          <div className="absolute top-[20%] left-[60%] w-[6px] h-[6px] bg-white/25 rounded-full shadow-lg" />
          <div className="absolute top-[35%] left-[30%] w-[4px] h-[4px] bg-white/20 rounded-full shadow-md" />
          <div className="absolute top-[65%] left-[15%] w-[6px] h-[6px] bg-white/25 rounded-full shadow-lg" />
          <div className="absolute top-[65%] left-[60%] w-[6px] h-[6px] bg-white/25 rounded-full shadow-lg" />
          <div className="absolute top-[80%] left-[85%] w-[4px] h-[4px] bg-white/20 rounded-full shadow-md" />
        </div>
        
        {/* Fine Street Grid */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="w-full h-full" 
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 0.5px, transparent 0.5px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 0.5px, transparent 0.5px)
              `,
              backgroundSize: '60px 60px'
            }}
          />
        </div>
        
        {/* Ambient City Lighting */}
        <div className="absolute inset-0">
          <div className="absolute top-[25%] left-[20%] w-[40%] h-[40%] bg-gradient-radial from-[#FF6900]/8 via-[#FF6900]/3 to-transparent rounded-full" />
          <div className="absolute bottom-[30%] right-[25%] w-[35%] h-[35%] bg-gradient-radial from-blue-500/6 via-blue-500/2 to-transparent rounded-full" />
          <div className="absolute top-[60%] left-[10%] w-[25%] h-[25%] bg-gradient-radial from-green-500/4 via-green-500/1 to-transparent rounded-full" />
        </div>
        
        {/* Overall Map Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-black/30" />
        <div className="absolute inset-0 bg-map-pattern opacity-20" />
      </div>
      
      {/* Enhanced Search and Filter Controls */}
      <div className="absolute top-6 left-4 right-4 z-30 flex gap-3 sm:gap-4">
        <div className="flex-1 relative">
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 pointer-events-none">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF6900]" />
          </div>
          <Input 
            placeholder="Search rewards near you..."
            className="pl-12 sm:pl-14 h-14 sm:h-16 bg-black/40 border-gray-600/30 text-white placeholder-gray-400 backdrop-blur-2xl text-responsive-sm rounded-2xl shadow-2xl focus:border-[#FF6900]/50 focus:bg-black/60 transition-all duration-300 relative z-0"
          />
        </div>
        <Button 
          variant="outline" 
          size="icon"
          className="w-14 h-14 sm:w-16 sm:h-16 bg-black/40 border-gray-600/30 text-gray-300 hover:bg-[#FF6900] hover:text-white hover:border-[#FF6900] backdrop-blur-2xl rounded-2xl shadow-2xl transition-all duration-300"
        >
          <Filter className="w-5 h-5 sm:w-6 sm:h-6" />
        </Button>
        <Button 
          variant="outline" 
          size="icon"
          className="w-14 h-14 sm:w-16 sm:h-16 bg-black/40 border-gray-600/30 text-gray-300 hover:bg-[#FF6900] hover:text-white hover:border-[#FF6900] backdrop-blur-2xl rounded-2xl shadow-2xl transition-all duration-300"
        >
          <Compass className="w-5 h-5 sm:w-6 sm:h-6" />
        </Button>
      </div>
      
      {/* Professional Stats Bar - Enhanced */}
      <div className="absolute top-24 sm:top-28 left-4 right-4 z-30">
        <div className="bg-black/50 border border-gray-600/20 rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-2xl">
          <div className="flex justify-between items-center">
            <div className="grid grid-cols-3 gap-4 sm:gap-8 flex-1">
              <div className="text-center">
                <div className="text-xl sm:text-3xl font-bold text-[#FF6900] mb-1">1</div>
                <div className="text-xs sm:text-sm text-gray-300 font-medium">Nearby</div>
              </div>
              <div className="text-center relative">
                <div className="text-xl sm:text-3xl font-bold text-white mb-1">850</div>
                <div className="text-xs sm:text-sm text-gray-300 font-medium">EmberX</div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-[#FF6900] to-[#FF3300] rounded-full animate-pulse shadow-lg" />
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-3xl font-bold text-green-400 mb-1">3</div>
                <div className="text-xs sm:text-sm text-gray-300 font-medium">Ready</div>
              </div>
            </div>
            <Badge className="bg-[#FF6900]/20 text-[#FF6900] border-[#FF6900]/30 ml-4 hidden sm:flex px-3 py-2 rounded-xl shadow-lg">
              <Target className="w-4 h-4 mr-2" />
              Auto-Collect
            </Badge>
          </div>
        </div>
      </div>

      {/* Enhanced User Location with Radius */}
      <div 
        className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
        style={{ 
          left: `${userLocation.x}%`, 
          top: `${userLocation.y}%` 
        }}
      >
        <div className="relative animate-float">
          {/* User dot */}
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full border-3 border-white shadow-2xl flex items-center justify-center relative">
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-full shadow-inner" />
            {/* Directional indicator */}
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-b-3 border-transparent border-b-white opacity-80" />
          </div>
          
          {/* Enhanced pulse rings */}
          <div className="absolute inset-0 w-8 h-8 sm:w-10 sm:h-10 bg-blue-400/40 rounded-full animate-ping" />
          <div className="absolute -inset-1 w-10 h-10 sm:w-12 sm:h-12 bg-blue-400/25 rounded-full animate-pulse animation-delay-500" />
          <div className="absolute -inset-2 w-12 h-12 sm:w-14 sm:h-14 bg-blue-400/15 rounded-full animate-pulse animation-delay-1000" />
        </div>
      </div>

      {/* Professional Reward Markers with Enhanced Design */}
      {mockRewards.map((reward) => (
        <div
          key={reward.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer group"
          style={{ 
            left: `${reward.x}%`, 
            top: `${reward.y}%` 
          }}
          onClick={() => setSelectedReward(reward)}
        >
          <div className={`w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 ${getRewardColor(reward.type, reward.isPrivate, reward.collectionTimeLeft)} rounded-3xl flex items-center justify-center text-white hover:scale-110 transition-all duration-300 relative border-2 border-white/40 backdrop-blur-sm group-hover:shadow-2xl shadow-xl`}>
            <div className="relative z-10">
              {getRewardIcon(reward.type)}
            </div>
            
            {/* Professional glow effects */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/20 to-transparent" />
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-white/10 to-transparent blur-sm group-hover:blur-lg transition-all" />
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#FF6900]/20 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500" />
            
            {reward.isPrivate && (
              <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-7 sm:h-7 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full border-2 border-white shadow-xl flex items-center justify-center">
                <Star className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </div>
            )}
            {reward.collectionTimeLeft <= 30 && (
              <div className="absolute -bottom-2 -right-2 w-6 h-6 sm:w-7 sm:h-7 bg-gradient-to-br from-red-500 to-red-700 rounded-full border-2 border-white animate-pulse shadow-xl flex items-center justify-center">
                <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </div>
            )}
          </div>
          
          {/* Professional Info Card */}
          <div className="absolute top-20 sm:top-24 left-1/2 transform -translate-x-1/2 bg-black/70 border border-gray-600/30 rounded-2xl shadow-2xl px-4 py-3 min-w-max backdrop-blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
            <div className="text-sm text-gray-200 flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span className="font-semibold">{reward.distance}m</span>
              <span className="text-gray-500">•</span>
              <span className="font-semibold text-white">{reward.brand}</span>
            </div>
            <div className={`text-sm flex items-center gap-2 font-semibold ${reward.collectionTimeLeft <= 30 ? 'text-red-400' : 'text-[#FF6900]'}`}>
              <Clock className="w-4 h-4" />
              {formatTimeLeft(reward.collectionTimeLeft)}
            </div>
          </div>
        </div>
      ))}

      {/* Selected Reward Card */}
      {selectedReward && (
        <RewardCard 
          reward={selectedReward} 
          onClose={() => setSelectedReward(null)} 
        />
      )}

      {/* Professional Legend */}
      <div className="absolute bottom-6 left-4 bg-black/60 border border-gray-600/30 rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-2xl max-w-xs">
        <div className="text-base sm:text-lg text-white mb-4 font-bold flex items-center gap-3">
          <MapPin className="w-5 h-5 text-[#FF6900]" />
          Reward Types
        </div>
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center gap-4 text-sm sm:text-base">
            <div className="w-5 h-5 bg-[#FF6900] rounded-xl shadow-lg" />
            <span className="text-gray-100 font-semibold">EmberX Tokens</span>
          </div>
          <div className="flex items-center gap-4 text-sm sm:text-base">
            <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl shadow-lg" />
            <span className="text-gray-100 font-semibold">Brand Rewards</span>
          </div>
          <div className="flex items-center gap-4 text-sm sm:text-base">
            <div className="w-5 h-5 bg-gradient-to-br from-green-400 to-green-600 rounded-xl shadow-lg" />
            <span className="text-gray-100 font-semibold">Vouchers</span>
          </div>
          <div className="flex items-center gap-4 text-sm sm:text-base">
            <div className="w-5 h-5 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl shadow-lg" />
            <span className="text-gray-100 font-semibold">Private</span>
          </div>
          <div className="flex items-center gap-4 text-sm sm:text-base">
            <div className="w-5 h-5 bg-gradient-to-br from-red-400 to-red-600 rounded-xl shadow-lg animate-pulse" />
            <span className="text-gray-100 font-semibold">Urgent (&lt; 30m)</span>
          </div>
        </div>
      </div>
      
      {/* Professional Quick Actions */}
      <div className="absolute bottom-6 right-4 flex flex-col gap-4">
        <Button 
          size="icon"
          className="w-16 h-16 sm:w-18 sm:h-18 bg-gradient-to-br from-[#FF6900] to-[#FF3300] hover:from-[#FF3300] hover:to-[#FF6900] rounded-3xl shadow-2xl border-2 border-white/30 animate-float animation-delay-1000 transition-all duration-300 hover:scale-110"
        >
          <Plus className="w-6 h-6 sm:w-7 sm:h-7" />
        </Button>
        <Button 
          size="icon" 
          variant="outline"
          className="w-16 h-16 sm:w-18 sm:h-18 bg-black/50 border border-gray-600/30 text-gray-300 hover:bg-[#FF6900] hover:text-white hover:border-[#FF6900] rounded-3xl shadow-2xl backdrop-blur-2xl transition-all duration-300 hover:scale-110"
        >
          <Navigation className="w-6 h-6 sm:w-7 sm:h-7" />
        </Button>
      </div>
    </div>
  );
}