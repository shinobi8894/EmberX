import { useState } from 'react';
import { Settings, Flame, Gift, Award, CheckCircle2, MapPin, TrendingUp, Share2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock user data
  const user = {
    name: 'User #45728',
    title: 'Explorer',
    level: 3,
    xp: 750,
    maxXp: 1000,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    streak: 7,
    stats: {
      rewardsCollected: 127,
      totalValueEarned: '$1,847',
      locationsVisited: 34,
      daysActive: 89
    }
  };

  // Streaks in progress
  const activeStreaks = [
    {
      id: 1,
      brand: 'Nero Caffè',
      category: 'Coffee & Food',
      emoji: '☕',
      color: '#fe9a00',
      progress: 5,
      total: 7,
      daysLeft: 2,
      reward: 'Free Premium Blend for a Week'
    },
    {
      id: 2,
      brand: 'West Ham United',
      category: 'Sports',
      emoji: '⚽',
      color: '#155dfc',
      progress: 3,
      total: 5,
      daysLeft: 2,
      reward: 'VIP Match Experience'
    },
    {
      id: 3,
      brand: 'Chipotle',
      category: 'Coffee & Food',
      emoji: '🌯',
      color: '#e7000b',
      progress: 1,
      total: 10,
      daysLeft: 9,
      reward: 'Free Burrito Bowl Weekly'
    }
  ];

  // Completed campaigns
  const completedCampaigns = [
    {
      id: 1,
      brand: 'Nike',
      emoji: '👟',
      color: '#000000',
      streakLength: 7,
      reward: '25% Off Next Purchase'
    },
    {
      id: 2,
      brand: 'Starbucks',
      emoji: '🌟',
      color: '#00a63e',
      streakLength: 14,
      reward: 'Gold Status Upgrade'
    }
  ];

  return (
    <div className="h-full relative">
      {/* Fixed Dark Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#0f1729] to-[#0a0e1a] -z-10">
        <div className="absolute inset-0 bg-map-pattern opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </div>

      {/* Scrollable Content */}
      <div className="h-full overflow-auto pb-4">
        <div className="max-w-2xl mx-auto">
          {/* Banner Section with Avatar */}
          <div className="relative mb-6">
            {/* Banner Image */}
            <div className="h-48 sm:h-56 relative overflow-hidden rounded-b-3xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1646038572891-86b08ccd6719?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGNvbG9yZnVsJTIwZ3JhZGllbnQlMjB3YXZlc3xlbnwxfHx8fDE3NTk5Mzk4MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Profile Banner"
                className="w-full h-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/95" />
              
              {/* User Info on Banner */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end gap-4">
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <Avatar className="w-20 h-20 sm:w-24 sm:h-24 border-4 border-white/20 shadow-2xl ring-2 ring-black/50">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="bg-gray-700 text-white text-2xl">
                      {user.name.split(' ')[1]?.charAt(1) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <Badge className="absolute -bottom-2 -right-2 bg-gradient-to-r from-[#FF6900] to-[#E55A00] text-white border-none px-2 py-1 text-xs shadow-lg rounded-xl">
                    Lvl {user.level}
                  </Badge>
                </div>
                
                {/* Name and Stats */}
                <div className="flex-1 min-w-0 pb-1">
                  <h2 className="text-xl sm:text-2xl text-white mb-0.5 truncate">{user.name}</h2>
                  <p className="text-sm sm:text-base text-gray-300 mb-2">{user.title}</p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge className="bg-white/20 backdrop-blur-sm text-white border-none text-xs rounded-xl">
                      Semi-Public
                    </Badge>
                    <Badge className="bg-green-500/30 backdrop-blur-sm text-green-300 border-none text-xs rounded-xl">
                      🔥 {user.streak}-day streak
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* XP Progress Bar - Below Banner with Gap */}
            <div className="px-4 mt-4 relative z-10">
              <Card className="glass-strong border border-white/20 shadow-xl rounded-2xl">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm sm:text-base text-gray-300">Level {user.level} Progress</span>
                    <span className="text-sm sm:text-base text-gray-300">{user.xp}/{user.maxXp} XP</span>
                  </div>
                  <div className="bg-white/10 h-2.5 rounded-full overflow-hidden border border-white/10">
                    <div 
                      className="h-full bg-gradient-to-r from-[#FF6900] to-[#E55A00] rounded-full transition-all shadow-lg" 
                      style={{ width: `${(user.xp / user.maxXp) * 100}%` }} 
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="px-4 space-y-4">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 glass border border-white/20 p-1 bg-gray-800/30 rounded-2xl">
                <TabsTrigger 
                  value="overview" 
                  className="text-gray-300 data-[state=active]:bg-[#FF6900]/20 data-[state=active]:text-[#FF6900] hover:text-white transition-colors text-xs sm:text-sm px-3 rounded-xl"
                >
                  Overview
                </TabsTrigger>
                <TabsTrigger 
                  value="streaks" 
                  className="text-gray-300 data-[state=active]:bg-[#FF6900]/20 data-[state=active]:text-[#FF6900] hover:text-white transition-colors text-xs sm:text-sm px-3 rounded-xl"
                >
                  Streaks
                </TabsTrigger>
                <TabsTrigger 
                  value="share" 
                  className="text-gray-300 data-[state=active]:bg-[#FF6900]/20 data-[state=active]:text-[#FF6900] hover:text-white transition-colors text-xs sm:text-sm px-3 rounded-xl"
                >
                  Rewards
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-4">
                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <Card className="glass-strong border border-white/20 hover:border-white/30 transition-all duration-300 rounded-2xl">
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#FF6900]/20 rounded-2xl flex items-center justify-center mb-3">
                          <Gift className="w-6 h-6 sm:w-7 sm:h-7 text-[#FF6900]" />
                        </div>
                        <p className="text-2xl sm:text-3xl text-white mb-1">{user.stats.rewardsCollected}</p>
                        <p className="text-xs sm:text-sm text-gray-400">Rewards Collected</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="glass-strong border border-white/20 hover:border-white/30 transition-all duration-300 rounded-2xl">
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-500/20 rounded-2xl flex items-center justify-center mb-3">
                          <TrendingUp className="w-6 h-6 sm:w-7 sm:h-7 text-green-400" />
                        </div>
                        <p className="text-2xl sm:text-3xl text-white mb-1">{user.stats.totalValueEarned}</p>
                        <p className="text-xs sm:text-sm text-gray-400">Total Earned</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="glass-strong border border-white/20 hover:border-white/30 transition-all duration-300 rounded-2xl">
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-3">
                          <MapPin className="w-6 h-6 sm:w-7 sm:h-7 text-blue-400" />
                        </div>
                        <p className="text-2xl sm:text-3xl text-white mb-1">{user.stats.locationsVisited}</p>
                        <p className="text-xs sm:text-sm text-gray-400">Locations</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="glass-strong border border-white/20 hover:border-white/30 transition-all duration-300 rounded-2xl">
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-3">
                          <Flame className="w-6 h-6 sm:w-7 sm:h-7 text-purple-400" />
                        </div>
                        <p className="text-2xl sm:text-3xl text-white mb-1">{user.stats.daysActive}</p>
                        <p className="text-xs sm:text-sm text-gray-400">Days Active</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Settings Button */}
                <Button 
                  variant="outline" 
                  className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/20 rounded-2xl h-12"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Account Settings
                </Button>
              </TabsContent>

              {/* Streaks Tab */}
              <TabsContent value="streaks" className="space-y-4">
                {/* Streaks In Progress */}
                <Card className="glass-strong border border-white/20 rounded-3xl">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-[#FF6900]/20 rounded-xl flex items-center justify-center">
                        <Flame className="w-5 h-5 text-[#FF6900]" />
                      </div>
                      <h3 className="text-base sm:text-lg text-white">Active Streaks</h3>
                    </div>

                    <div className="space-y-3">
                      {activeStreaks.map((streak) => (
                        <div key={streak.id} className="bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-4 space-y-3 hover:border-white/20 transition-all duration-300">
                          {/* Header */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div 
                                className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0"
                                style={{ backgroundColor: streak.color }}
                              >
                                <span className="text-xl">{streak.emoji}</span>
                              </div>
                              <div className="min-w-0">
                                <p className="text-white text-sm sm:text-base truncate">{streak.brand}</p>
                                <p className="text-xs text-gray-400">{streak.category}</p>
                              </div>
                            </div>
                            <Badge className="bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs rounded-xl flex-shrink-0">
                              {streak.daysLeft}d left
                            </Badge>
                          </div>

                          {/* Progress */}
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs sm:text-sm">
                              <span className="text-gray-400">Progress</span>
                              <span className="text-white">{streak.progress}/{streak.total} days</span>
                            </div>
                            <div className="bg-gray-700/50 h-2 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-[#FF6900] to-[#E55A00] rounded-full transition-all"
                                style={{ width: `${(streak.progress / streak.total) * 100}%` }}
                              />
                            </div>
                          </div>

                          {/* Reward */}
                          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3">
                            <div className="flex items-center gap-2 mb-1">
                              <Gift className="w-4 h-4 text-green-400 flex-shrink-0" />
                              <span className="text-xs sm:text-sm text-green-400">Reward:</span>
                            </div>
                            <p className="text-xs sm:text-sm text-green-300">{streak.reward}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Completed Campaigns */}
                <Card className="glass-strong border border-white/20 rounded-3xl">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-green-500/20 rounded-xl flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                      </div>
                      <h3 className="text-base sm:text-lg text-white">Completed</h3>
                    </div>

                    <div className="space-y-3">
                      {completedCampaigns.map((campaign) => (
                        <div key={campaign.id} className="bg-green-500/10 border border-green-500/30 rounded-2xl p-3 sm:p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div 
                                className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0"
                                style={{ backgroundColor: campaign.color }}
                              >
                                <span className="text-base">{campaign.emoji}</span>
                              </div>
                              <div className="min-w-0">
                                <p className="text-white text-sm sm:text-base truncate">{campaign.brand}</p>
                                <p className="text-xs sm:text-sm text-green-400">{campaign.streakLength}-day streak</p>
                              </div>
                            </div>
                            <Badge className="bg-green-500 text-white border-none text-xs rounded-xl flex-shrink-0">
                              Claimed
                            </Badge>
                          </div>

                          <div className="bg-green-500/20 rounded-xl p-2 sm:p-3">
                            <p className="text-xs sm:text-sm text-green-300">{campaign.reward}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Share & Earn Tab */}
              <TabsContent value="share" className="space-y-4">
                <Card className="glass-strong border border-white/20 rounded-3xl">
                  <CardContent className="p-6 sm:p-8 text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#FF6900]/30 to-[#E55A00]/30 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-[#FF6900]/30">
                      <Share2 className="w-10 h-10 text-[#FF6900]" />
                    </div>
                    <h3 className="text-xl sm:text-2xl text-white mb-2">Share & Earn</h3>
                    <p className="text-gray-400 mb-6 text-sm sm:text-base">
                      Invite your friends to EmberX and earn rewards when they join and collect their first reward!
                    </p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 bg-white/5 rounded-2xl p-3 border border-white/10">
                        <div className="w-10 h-10 bg-[#FF6900]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Gift className="w-5 h-5 text-[#FF6900]" />
                        </div>
                        <div className="text-left flex-1">
                          <p className="text-white text-sm sm:text-base">50 EX per referral</p>
                          <p className="text-xs text-gray-400">When your friend collects their first reward</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 bg-white/5 rounded-2xl p-3 border border-white/10">
                        <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Award className="w-5 h-5 text-blue-400" />
                        </div>
                        <div className="text-left flex-1">
                          <p className="text-white text-sm sm:text-base">Bonus rewards at milestones</p>
                          <p className="text-xs text-gray-400">5, 10, 25, 50 successful referrals</p>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-gradient-to-r from-[#FF6900] to-[#E55A00] hover:from-[#E55A00] hover:to-[#FF6900] text-white rounded-2xl h-12 shadow-lg">
                      <Share2 className="w-4 h-4 mr-2" />
                      Get Referral Link
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}