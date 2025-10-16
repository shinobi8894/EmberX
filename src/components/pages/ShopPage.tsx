import { Search, Filter, Star, Clock, MapPin, Gift, Ticket, Coins, Coffee, ShoppingBag, Smartphone, Dumbbell, Music, Plane, TrendingUp, Zap, Heart, ChevronRight, Sparkles, Target, Trophy } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function ShopPage() {
  const categories = [
    { id: 'coffee', name: 'Coffee & Food', icon: Coffee, color: 'from-orange-500 to-red-500', deals: 24 },
    { id: 'fashion', name: 'Fashion', icon: ShoppingBag, color: 'from-purple-500 to-pink-500', deals: 18 },
    { id: 'tech', name: 'Tech', icon: Smartphone, color: 'from-blue-500 to-cyan-500', deals: 12 },
    { id: 'fitness', name: 'Fitness', icon: Dumbbell, color: 'from-green-500 to-emerald-500', deals: 8 },
    { id: 'entertainment', name: 'Entertainment', icon: Music, color: 'from-pink-500 to-rose-500', deals: 15 },
    { id: 'travel', name: 'Travel', icon: Plane, color: 'from-teal-500 to-blue-500', deals: 9 },
  ];

  const dealCards = [
    {
      id: 1,
      brand: 'Starbucks',
      title: '20% Off Any Coffee',
      description: 'Valid today only - morning special',
      originalPrice: '$6.00',
      finalPrice: '$4.80',
      discount: '20%',
      rating: 4.8,
      distance: '120m',
      timeLeft: '4 hours',
      image: 'https://images.unsplash.com/photo-1688975308004-6f10feed935f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwYmFyaXN0YXxlbnwxfHx8fDE3NTk2ODY1MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      type: 'voucher',
      isHot: true,
      saved: false
    },
    {
      id: 2,
      brand: 'Caffè Nero',
      title: 'Free Pastry with Coffee',
      description: 'Buy any large coffee, get pastry free',
      originalPrice: '$8.50',
      finalPrice: 'Free',
      discount: '100%',
      rating: 4.7,
      distance: '250m',
      timeLeft: '2 hours',
      image: 'https://images.unsplash.com/photo-1703016402680-d12e7dc746d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwcGFzdHJ5JTIwY3JvaXNzYW50fGVufDF8fHx8MTc1OTY0NTk2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      type: 'voucher',
      isHot: false,
      saved: true
    },
    {
      id: 3,
      brand: 'Costa Coffee',
      title: '25 Nero Tokens',
      description: 'Limited time brand token reward',
      originalPrice: '',
      finalPrice: '25 NT',
      discount: '',
      rating: 4.6,
      distance: '180m',
      timeLeft: '6 hours',
      image: 'https://images.unsplash.com/photo-1645445644664-8f44112f334c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjdXAlMjBlc3ByZXNzb3xlbnwxfHx8fDE3NTk3MDY1NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      type: 'token',
      isHot: true,
      saved: false
    }
  ];

  return (
    <div className="h-full relative" style={{ paddingBottom: '15px' }}>
      {/* Professional CSS-Only Shop Background */}
      <div className="fixed inset-0 bg-map-professional">
        {/* Shopping district patterns */}
        <div className="absolute inset-0">
          {/* Shopping grid pattern */}
          <div className="absolute inset-0 opacity-8">
            <div 
              className="w-full h-full" 
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,105,0,0.4) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,105,0,0.4) 1px, transparent 1px),
                  linear-gradient(rgba(59,130,246,0.2) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(59,130,246,0.2) 1px, transparent 1px)
                `,
                backgroundSize: '80px 80px, 80px 80px, 20px 20px, 20px 20px'
              }}
            />
          </div>
          
          {/* Shopping districts */}
          <div className="absolute top-[5%] left-[5%] w-[35%] h-[30%] bg-gradient-to-br from-[#FF6900]/12 via-orange-500/6 to-transparent rounded-2xl" />
          <div className="absolute top-[10%] right-[5%] w-[40%] h-[25%] bg-gradient-to-bl from-blue-500/10 via-cyan-500/5 to-transparent rounded-2xl" />
          <div className="absolute bottom-[15%] left-[10%] w-[30%] h-[35%] bg-gradient-to-tr from-emerald-500/10 via-green-500/5 to-transparent rounded-2xl" />
          <div className="absolute bottom-[5%] right-[10%] w-[35%] h-[25%] bg-gradient-to-tl from-purple-500/8 via-pink-500/4 to-transparent rounded-2xl" />
          
          {/* Shopping centers */}
          <div className="absolute top-[35%] left-[35%] w-[30%] h-[30%] bg-gradient-radial from-[#FF6900]/15 via-[#FF6900]/8 to-transparent rounded-full" />
          <div className="absolute bottom-[40%] right-[25%] w-[25%] h-[25%] bg-gradient-radial from-blue-500/12 via-cyan-500/6 to-transparent rounded-full" />
        </div>
        
        {/* Retail ambient lighting */}
        <div className="absolute inset-0">
          <div className="absolute top-[20%] left-[15%] w-[70%] h-[60%] bg-gradient-radial from-[#FF6900]/10 via-[#FF6900]/5 to-transparent" />
          <div className="absolute bottom-[30%] right-[20%] w-[60%] h-[50%] bg-gradient-radial from-emerald-500/8 via-green-500/3 to-transparent" />
        </div>
        
        {/* Professional overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/50" />
        <div className="absolute inset-0 bg-map-pattern opacity-25" />
      </div>
      
      <div className="relative z-10 h-full overflow-auto">
        <div className="p-3 sm:p-4 space-y-4 sm:space-y-6">
      
        {/* Enhanced Search Bar - Responsive */}
        <div className="relative mt-3">
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 pointer-events-none">
              <Search className="w-5 h-5 text-[#FF6900]" />
            </div>
            <Input 
              placeholder="Search deals, brands, or categories..." 
              className="pl-12 pr-14 h-12 glass-strong text-white placeholder-gray-400 rounded-xl focus:border-[#FF6900]/50 shadow-xl border-white/20 relative z-0"
            />
            <Button 
              size="sm" 
              variant="ghost" 
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-9 h-9 glass hover:bg-[#FF6900] hover:text-white hover:border-[#FF6900] text-gray-300 rounded-lg shadow-lg border border-white/20 transition-all duration-300"
            >
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Enhanced Stats Cards - Responsive */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="glass-strong hover:border-emerald-400/30 transition-all duration-300 group shadow-xl border border-white/20 rounded-2xl">
            <CardContent className="p-3 text-center">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform shadow-lg">
                <Trophy className="w-5 h-5 text-emerald-400" />
              </div>
              <p className="text-lg font-bold text-emerald-400 mb-1">$167</p>
              <p className="text-xs text-emerald-300/80 font-medium leading-tight">Saved this year</p>
            </CardContent>
          </Card>

          <Card className="glass-strong hover:border-[#FF6900]/30 transition-all duration-300 group shadow-xl border border-white/20 rounded-2xl">
            <CardContent className="p-3 text-center">
              <div className="w-10 h-10 bg-[#FF6900]/20 rounded-2xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform shadow-lg">
                <Target className="w-5 h-5 text-[#FF6900]" />
              </div>
              <p className="text-lg font-bold text-[#FF6900] mb-1">34</p>
              <p className="text-xs text-orange-300/80 font-medium leading-tight">Active deals</p>
            </CardContent>
          </Card>

          <Card className="glass-strong hover:border-blue-400/30 transition-all duration-300 group shadow-xl border border-white/20 rounded-2xl">
            <CardContent className="p-3 text-center">
              <div className="w-10 h-10 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform shadow-lg">
                <Sparkles className="w-5 h-5 text-blue-400" />
              </div>
              <p className="text-lg font-bold text-blue-400 mb-1">12</p>
              <p className="text-xs text-blue-300/80 font-medium leading-tight">New today</p>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Categories */}
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-semibold text-white">Categories</h2>
            <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white text-sm p-2 sm:p-3">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Card key={category.id} className="cursor-pointer hover:shadow-xl transition-all duration-300 glass border border-white/20 hover:border-white/30 group rounded-2xl">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 bg-gradient-to-br ${category.color}/20 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 flex-shrink-0`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-white mb-1">{category.name}</p>
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm text-gray-300">{category.deals} deals</p>
                          <Badge className={`bg-gradient-to-r ${category.color}/20 text-white border-none text-xs`}>
                            Active
                          </Badge>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors flex-shrink-0" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

      {/* Enhanced Nearby Deals - Mobile Optimized */}
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-lg sm:text-xl font-semibold text-white">Nearby Deals</h2>
            <Badge className="bg-[#FF6900]/20 text-[#FF6900] border-[#FF6900]/30 text-xs">
              <MapPin className="w-3 h-3 mr-1" />
              500m
            </Badge>
          </div>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white text-sm p-2">
            All
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        
        <div className="space-y-3">
          {dealCards.map((deal) => (
            <Card key={deal.id} className="hover:shadow-xl transition-all duration-300 glass border border-white/20 hover:border-white/30 group rounded-2xl">
              <CardContent className="p-3">
                <div className="flex gap-3">
                  <div className="relative flex-shrink-0">
                    <ImageWithFallback 
                      src={deal.image}
                      alt={deal.brand}
                      className="w-20 h-20 rounded-2xl object-cover"
                    />
                    {deal.isHot && (
                      <div className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-medium shadow-lg">
                        🔥
                      </div>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`absolute -bottom-1 -left-1 w-7 h-7 p-0 rounded-full border-2 ${
                        deal.saved 
                          ? 'bg-red-500/20 border-red-500/50 text-red-400' 
                          : 'bg-gray-800/80 border-gray-600/50 text-gray-400 hover:text-red-400'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${deal.saved ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0 mr-2">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <p className="font-medium text-gray-300">{deal.brand}</p>
                          <Badge 
                            className={`text-xs border-none flex-shrink-0 ${
                              deal.type === 'voucher' 
                                ? 'bg-green-500/20 text-green-400' 
                                : deal.type === 'token'
                                ? 'bg-blue-500/20 text-blue-400'
                                : 'bg-purple-500/20 text-purple-400'
                            }`}
                          >
                            {deal.type === 'voucher' ? 'Voucher' : deal.type === 'token' ? 'Token' : 'Reward'}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-white mb-1 line-clamp-1">{deal.title}</h3>
                        <p className="text-gray-400 text-xs line-clamp-1">{deal.description}</p>
                      </div>
                      
                      <div className="text-right flex-shrink-0">
                        <p className="text-lg font-bold text-white">{deal.finalPrice}</p>
                        {deal.originalPrice && (
                          <p className="text-xs text-gray-500 line-through">{deal.originalPrice}</p>
                        )}
                        {deal.discount && (
                          <Badge className="bg-[#FF3300]/20 text-[#FF3300] border-[#FF3300]/30 text-xs mt-1">
                            -{deal.discount}
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-yellow-400">{deal.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-blue-400" />
                          <span className="text-blue-400">{deal.distance}</span>
                        </div>
                      </div>
                      <Button className="bg-gradient-to-r from-[#FF3300] to-[#FF6600] hover:from-[#FF6600] hover:to-[#FF3300] text-white px-4 text-sm h-8 transition-all duration-300">
                        <Zap className="w-3.5 h-3.5 mr-1.5" />
                        Get
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Featured Deals - Mobile Optimized */}
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-semibold text-white">Featured Deals</h2>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white text-sm p-2">
            All
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
          {/* Nike Deal */}
          <Card className="hover:shadow-xl transition-all duration-300 glass border border-white/20 hover:border-white/30 group overflow-hidden rounded-3xl">
            <CardContent className="p-0">
              <div className="relative">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1656944227480-98180d2a5155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzfGVufDF8fHx8MTc1OTU4NzU3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Nike"
                  className="w-full h-32 xs:h-36 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                    <Gift className="w-2 h-2 sm:w-3 sm:h-3 mr-1" />
                    <span className="hidden xs:inline">Voucher</span>
                    <span className="xs:hidden">V</span>
                  </Badge>
                </div>
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-6 h-6 sm:w-8 sm:h-8 p-0 rounded-full bg-gray-800/50 border border-gray-600/50 text-gray-400 hover:text-red-400 backdrop-blur-sm"
                  >
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-300 text-sm sm:text-base">Nike</p>
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-xs sm:text-sm">4.9</span>
                  </div>
                </div>
                
                <h3 className="font-semibold text-white text-sm sm:text-lg line-clamp-2">Free Sneaker Cleaning</h3>
                <p className="text-xs sm:text-sm text-gray-400 line-clamp-1 sm:line-clamp-2">Professional cleaning service voucher</p>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-base sm:text-xl font-bold text-white">Free</p>
                    <p className="text-xs sm:text-sm text-gray-500 line-through">$25.00</p>
                  </div>
                  <div className="flex items-center gap-1 text-blue-400">
                    <MapPin className="w-3 h-3" />
                    <span className="text-xs sm:text-sm">1.2km</span>
                  </div>
                </div>
                
                <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-cyan-500 hover:to-blue-500 text-white text-xs sm:text-sm py-2">
                  <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Redeem Deal</span>
                  <span className="sm:hidden">Redeem</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* H&M Deal */}
          <Card className="hover:shadow-xl transition-all duration-300 glass border border-white/20 hover:border-white/30 group overflow-hidden rounded-3xl">
            <CardContent className="p-0">
              <div className="relative">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1627342229908-71efbac25f08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmclMjBzdG9yZXxlbnwxfHx8fDE3NTk2Njc2MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="H&M"
                  className="w-full h-32 xs:h-36 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                  <Badge className="bg-gradient-to-r from-red-500 to-orange-500 text-white border-none shadow-lg text-xs">
                    🔥 <span className="hidden xs:inline">Hot Deal</span>
                    <span className="xs:hidden">Hot</span>
                  </Badge>
                </div>
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-6 h-6 sm:w-8 sm:h-8 p-0 rounded-full bg-gray-800/50 border border-gray-600/50 text-gray-400 hover:text-red-400 backdrop-blur-sm"
                  >
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-300 text-sm sm:text-base">H&M</p>
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-xs sm:text-sm">4.4</span>
                  </div>
                </div>
                
                <h3 className="font-semibold text-white text-sm sm:text-lg line-clamp-2">30% Off Summer Collection</h3>
                <p className="text-xs sm:text-sm text-gray-400 line-clamp-1 sm:line-clamp-2">Valid on selected items in store</p>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-base sm:text-xl font-bold text-white">30% Off</p>
                    <Badge className="bg-[#FF3300]/20 text-[#FF3300] border-[#FF3300]/30 text-xs">
                      <span className="hidden sm:inline">Limited Time</span>
                      <span className="sm:hidden">Limited</span>
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-blue-400">
                    <MapPin className="w-3 h-3" />
                    <span className="text-xs sm:text-sm">800m</span>
                  </div>
                </div>
                
                <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 text-white text-xs sm:text-sm py-2">
                  <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Redeem Deal</span>
                  <span className="sm:hidden">Redeem</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
        </div>
      </div>
    </div>
  );
}