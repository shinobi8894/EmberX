import { X, MapPin, Clock, Gift, Star, Ticket, Lock, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';

interface Reward {
  id: string;
  type: 'emberx' | 'brand-reward' | 'voucher';
  name: string;
  brand: string;
  amount: string;
  distance: number;
  collectionTimeLeft: number;
  expiryTimeLeft?: number;
  isPrivate: boolean;
}

interface RewardCardProps {
  reward: Reward;
  onClose: () => void;
}

export function RewardCard({ reward, onClose }: RewardCardProps) {
  const [showExtendTimer, setShowExtendTimer] = useState(false);

  const getRewardIcon = (type: string) => {
    switch (type) {
      case 'emberx':
        return <Gift className="w-6 h-6" />;
      case 'brand-reward':
        return <Star className="w-6 h-6" />;
      case 'voucher':
        return <Ticket className="w-6 h-6" />;
      default:
        return <MapPin className="w-6 h-6" />;
    }
  };

  const getRewardColor = (type: string, isPrivate: boolean) => {
    if (isPrivate) return 'from-purple-500 to-purple-600';
    switch (type) {
      case 'emberx':
        return 'from-[#FF6900] to-[#E55A00]';
      case 'brand-reward':
        return 'from-blue-500 to-blue-600';
      case 'voucher':
        return 'from-green-500 to-green-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const formatTimeLeft = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'emberx':
        return 'EmberX Token';
      case 'brand-reward':
        return 'Brand Reward';
      case 'voucher':
        return 'Voucher';
      default:
        return 'Reward';
    }
  };

  const isInRange = reward.distance <= 8;

  return (
    <div className="absolute inset-x-4 bottom-4 z-40">
      <div className="glass-strong shadow-2xl border border-white/20 overflow-hidden rounded-3xl">
        {/* Header */}
        <div className={`bg-gradient-to-r ${getRewardColor(reward.type, reward.isPrivate)} p-4 sm:p-5 text-white relative`}>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 rounded-2xl backdrop-blur-sm">
              {getRewardIcon(reward.type)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl">{reward.name}</h3>
                {reward.isPrivate && <Lock className="w-4 h-4" />}
              </div>
              <p className="text-white/90 text-sm sm:text-base">{reward.brand}</p>
              <p className="text-white/70 text-xs">{getTypeLabel(reward.type)}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 space-y-4">
          {/* Amount */}
          <div className="text-center py-3 bg-gradient-to-br from-[#FF6900]/10 to-orange-500/5 rounded-2xl border border-white/10">
            <p className="text-2xl sm:text-3xl text-white">{reward.amount}</p>
            <p className="text-sm text-gray-400">Reward Value</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
              <MapPin className={`w-4 h-4 sm:w-5 sm:h-5 ${isInRange ? 'text-green-400' : 'text-gray-400'}`} />
              <div>
                <p className="text-xs sm:text-sm text-gray-400">Distance</p>
                <p className={`text-sm sm:text-base ${isInRange ? 'text-green-400 font-semibold' : 'text-white'}`}>
                  {reward.distance}m {isInRange && "✓"}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
              <Clock className={`w-4 h-4 sm:w-5 sm:h-5 ${reward.collectionTimeLeft < 30 ? 'text-red-400' : 'text-gray-400'}`} />
              <div>
                <p className="text-xs sm:text-sm text-gray-400">Time left</p>
                <p className={`text-sm sm:text-base ${reward.collectionTimeLeft < 30 ? 'text-red-400 font-semibold' : 'text-white'}`}>
                  {formatTimeLeft(reward.collectionTimeLeft)}
                </p>
              </div>
            </div>
          </div>

          {/* Expiry Timer */}
          {reward.expiryTimeLeft && (
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-3 sm:p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 sm:gap-3 text-blue-400">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                <div>
                  <span className="text-sm sm:text-base">Time until expiry: </span>
                  <span className="text-sm sm:text-base font-semibold">{formatTimeLeft(reward.expiryTimeLeft)} after collection</span>
                </div>
              </div>
            </div>
          )}

          {/* Status */}
          {reward.isPrivate && (
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-3 sm:p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 sm:gap-3 text-purple-400">
                <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">Private Reward - Special access required</span>
              </div>
            </div>
          )}

          {/* Timer Extension */}
          {reward.collectionTimeLeft <= 30 && (
            <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-3 sm:p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-orange-400">
                  <Clock className="w-4 h-4 animate-pulse" />
                  <span className="text-sm sm:text-base">Running out of time!</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-orange-400 border-orange-500/30 hover:bg-orange-500/20 bg-transparent rounded-xl"
                  onClick={() => setShowExtendTimer(!showExtendTimer)}
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Extend
                </Button>
              </div>
              {showExtendTimer && (
                <div className="mt-3 pt-3 border-t border-orange-500/30">
                  <p className="text-xs text-orange-400 mb-2">Extend collection time by 30 minutes</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent border-orange-500/30 text-orange-400 hover:bg-orange-500/20 rounded-xl">
                      5 EX (Extend)
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent border-orange-500/30 text-orange-400 hover:bg-orange-500/20 rounded-xl">
                      10 EX (Priority)
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2 sm:space-y-3">
            {isInRange ? (
              <>
                <Button className="w-full bg-gradient-to-r from-[#FF6900] to-[#E55A00] hover:from-[#E55A00] hover:to-[#FF6900] text-white rounded-2xl shadow-lg" size="lg">
                  <Gift className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Collect Reward
                </Button>
                {reward.type === 'emberx' && (
                  <Button variant="outline" className="w-full bg-transparent border-white/20 text-white hover:bg-white/10 rounded-2xl" size="lg">
                    Quick Exchange
                  </Button>
                )}
              </>
            ) : (
              <div className="text-center py-2">
                <p className="text-sm text-gray-400 mb-3">
                  Get within 8 meters to collect this reward
                </p>
                <Button variant="outline" className="w-full bg-transparent border-white/20 text-white hover:bg-white/10 rounded-2xl" size="lg">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Navigate to Location
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
