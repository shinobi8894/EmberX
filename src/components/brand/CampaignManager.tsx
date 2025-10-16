import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Slider } from '../ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  Plus, 
  Play, 
  Pause, 
  Edit, 
  Trash2, 
  MapPin, 
  Clock,
  DollarSign,
  Users,
  Map,
  Target,
  Navigation,
  Crosshair,
  Zap,
  Shield,
  Settings,
  Eye,
  MoreHorizontal,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

interface CampaignManagerProps {
  brandName: string;
}

export function CampaignManager({ brandName }: CampaignManagerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCampaign, setSelectedCampaign] = useState<number | null>(null);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [analyticsTier, setAnalyticsTier] = useState<'basic' | 'detailed' | 'enhanced'>('basic');
  const [newRewardLocation, setNewRewardLocation] = useState({
    name: '',
    address: '',
    lat: 51.515, // Default to London coordinates
    lng: -0.141,
    quantity: 100,
    geofenceRadius: 8, // meters
    rewardValue: 10,
    autoCollect: true
  });
  const [campaigns] = useState([
    {
      id: 1,
      name: 'Holiday Rewards',
      status: 'active',
      budget: 5000,
      spent: 3200,
      collected: 847,
      locations: 12,
      rewardType: 'EmberX Token',
      rewardAmount: 10,
      startDate: '2024-11-01',
      endDate: '2024-12-31',
      description: 'Special holiday rewards for loyal customers',
      rewardLocations: [
        {
          id: 1,
          name: 'Oxford Street Flagship',
          address: '123 Oxford Street, London W1C 1JN',
          lat: 51.515,
          lng: -0.141,
          quantity: 200,
          collected: 147,
          geofenceRadius: 8,
          rewardValue: 10,
          autoCollect: true,
          status: 'active'
        },
        {
          id: 2,
          name: 'Covent Garden Store',
          address: '45 Covent Garden, London WC2E 8RF',
          lat: 51.511,
          lng: -0.123,
          quantity: 150,
          collected: 89,
          geofenceRadius: 10,
          rewardValue: 10,
          autoCollect: true,
          status: 'active'
        },
        {
          id: 3,
          name: 'Kings Road Boutique',
          address: '78 Kings Road, London SW3 4NY',
          lat: 51.491,
          lng: -0.169,
          quantity: 100,
          collected: 56,
          geofenceRadius: 6,
          rewardValue: 15,
          autoCollect: false,
          status: 'paused'
        }
      ]
    },
    {
      id: 2,
      name: 'New Customer Bonus',
      status: 'active',
      budget: 2500,
      spent: 1800,
      collected: 423,
      locations: 8,
      rewardType: 'Nero Token',
      rewardAmount: 25,
      startDate: '2024-10-15',
      endDate: '2024-11-30',
      description: 'Welcome bonus for first-time customers',
      rewardLocations: [
        {
          id: 4,
          name: 'Regent Street Store',
          address: '88 Regent Street, London W1B 5AH',
          lat: 51.513,
          lng: -0.140,
          quantity: 80,
          collected: 67,
          geofenceRadius: 5,
          rewardValue: 25,
          autoCollect: true,
          status: 'active'
        },
        {
          id: 5,
          name: 'Bond Street Outlet',
          address: '156 Bond Street, London W1S 2UE',
          lat: 51.514,
          lng: -0.143,
          quantity: 120,
          collected: 98,
          geofenceRadius: 12,
          rewardValue: 25,
          autoCollect: false,
          status: 'active'
        }
      ]
    },
    {
      id: 3,
      name: 'Weekend Special',
      status: 'paused',
      budget: 1500,
      spent: 450,
      collected: 89,
      locations: 5,
      rewardType: 'EmberX Token',
      rewardAmount: 15,
      startDate: '2024-11-01',
      endDate: '2024-11-15',
      description: 'Weekend-only special rewards',
      rewardLocations: [
        {
          id: 6,
          name: 'Camden Market Stall',
          address: 'Camden Lock Market, London NW1 8AF',
          lat: 51.544,
          lng: -0.146,
          quantity: 50,
          collected: 34,
          geofenceRadius: 15,
          rewardValue: 15,
          autoCollect: true,
          status: 'paused'
        },
        {
          id: 7,
          name: 'Shoreditch Pop-up',
          address: '23 Brick Lane, London E1 6QL',
          lat: 51.522,
          lng: -0.071,
          quantity: 75,
          collected: 45,
          geofenceRadius: 8,
          rewardValue: 15,
          autoCollect: true,
          status: 'paused'
        }
      ]
    },
    {
      id: 4,
      name: 'Loyalty Program',
      status: 'draft',
      budget: 10000,
      spent: 0,
      collected: 0,
      locations: 20,
      rewardType: 'Nero Token',
      rewardAmount: 50,
      startDate: '2024-12-01',
      endDate: '2025-03-31',
      description: 'Long-term loyalty program for regular customers',
      rewardLocations: []
    }
  ]);

  const filteredCampaigns = campaigns.filter(campaign =>
    campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    campaign.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      case 'completed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Campaign Manager
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Create and manage your EmberX reward campaigns
          </p>
        </div>
        <Button className="bg-[#FF6900] hover:bg-[#E55A00] text-white">
          <Plus className="w-4 h-4 mr-2" />
          Create Campaign
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search campaigns..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">All</Button>
              <Button variant="outline" size="sm">Active</Button>
              <Button variant="outline" size="sm">Paused</Button>
              <Button variant="outline" size="sm">Draft</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Campaigns List with Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 bg-gray-800/30 border border-white/20">
          <TabsTrigger value="overview" className="text-gray-300 data-[state=active]:bg-[#FF6900]/20 data-[state=active]:text-[#FF6900] hover:text-white transition-colors">Campaign Overview</TabsTrigger>
          <TabsTrigger value="locations" className="text-gray-300 data-[state=active]:bg-[#FF6900]/20 data-[state=active]:text-[#FF6900] hover:text-white transition-colors">Location Management</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {filteredCampaigns.map((campaign) => (
            <Card key={campaign.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CardTitle className="text-xl">{campaign.name}</CardTitle>
                    <Badge className={getStatusColor(campaign.status)}>
                      {campaign.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedCampaign(campaign.id)}
                    >
                      <MapPin className="w-4 h-4 mr-1" />
                      Manage Locations
                    </Button>
                  {campaign.status === 'active' && (
                    <Button variant="outline" size="sm">
                      <Pause className="w-4 h-4 mr-1" />
                      Pause
                    </Button>
                  )}
                  {campaign.status === 'paused' && (
                    <Button variant="outline" size="sm">
                      <Play className="w-4 h-4 mr-1" />
                      Resume
                    </Button>
                  )}
                  {campaign.status === 'draft' && (
                    <Button variant="outline" size="sm">
                      <Play className="w-4 h-4 mr-1" />
                      Launch
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400">
                {campaign.description}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Budget</p>
                    <p className="font-semibold">${campaign.budget.toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Spent</p>
                    <p className="font-semibold">${campaign.spent.toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Collected</p>
                    <p className="font-semibold">{campaign.collected}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Locations</p>
                    <p className="font-semibold">{campaign.rewardLocations?.length || 0}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#FF6900] rounded-full" />
                  <div>
                    <p className="text-sm text-gray-500">Reward</p>
                    <p className="font-semibold">{campaign.rewardAmount} {campaign.rewardType}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-semibold text-xs">
                      {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
              
              {campaign.status === 'active' && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-green-800 dark:text-green-300">
                      Campaign is live and collecting data
                    </p>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}

          {filteredCampaigns.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-500 dark:text-gray-400">
                  No campaigns found matching your search criteria.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="locations" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Reward Location Manager
                </CardTitle>
                <Dialog open={showLocationModal} onOpenChange={setShowLocationModal}>
                  <DialogTrigger asChild>
                    <Button className="bg-[#FF6900] hover:bg-[#E55A00] text-white">
                      <Plus className="w-4 h-4 mr-2" />
                      Drop New Rewards
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Drop Rewards at Location</DialogTitle>
                    </DialogHeader>
                    
                    <div className="space-y-6">
                      <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
                        <div className="text-center">
                          <Map className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                          <h3 className="font-medium text-gray-900 dark:text-white mb-2">Interactive Map</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Click to place rewards with precision geofencing
                          </p>
                          <Button variant="outline" size="sm" className="mt-2">
                            <Crosshair className="w-4 h-4 mr-2" />
                            Enable Location Picker
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="location-name">Location Name</Label>
                            <Input
                              id="location-name"
                              placeholder="e.g., Oxford Street Flagship"
                              value={newRewardLocation.name}
                              onChange={(e) => setNewRewardLocation({...newRewardLocation, name: e.target.value})}
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="location-address">Address</Label>
                            <Input
                              id="location-address"
                              placeholder="Enter full address"
                              value={newRewardLocation.address}
                              onChange={(e) => setNewRewardLocation({...newRewardLocation, address: e.target.value})}
                            />
                          </div>

                          <div>
                            <Label htmlFor="reward-quantity">Number of Rewards</Label>
                            <Input
                              id="reward-quantity"
                              type="number"
                              placeholder="100"
                              value={newRewardLocation.quantity}
                              onChange={(e) => setNewRewardLocation({...newRewardLocation, quantity: parseInt(e.target.value) || 0})}
                            />
                            <p className="text-xs text-gray-500 mt-1">
                              Each user can only collect one reward per location
                            </p>
                          </div>

                          <div>
                            <Label htmlFor="reward-value">Reward Value</Label>
                            <Input
                              id="reward-value"
                              type="number"
                              placeholder="10"
                              value={newRewardLocation.rewardValue}
                              onChange={(e) => setNewRewardLocation({...newRewardLocation, rewardValue: parseInt(e.target.value) || 0})}
                            />
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <Label>Geofence Radius: {newRewardLocation.geofenceRadius}m</Label>
                            <Slider
                              value={[newRewardLocation.geofenceRadius]}
                              onValueChange={(value) => setNewRewardLocation({...newRewardLocation, geofenceRadius: value[0]})}
                              max={50}
                              min={3}
                              step={1}
                              className="mt-2"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                              <span>3m (Indoor)</span>
                              <span>50m (Street)</span>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center gap-3">
                                <Zap className="w-5 h-5 text-yellow-500" />
                                <div>
                                  <p className="font-medium">Auto-Collect</p>
                                  <p className="text-xs text-gray-500">Automatically give reward when user enters geofence</p>
                                </div>
                              </div>
                              <input
                                type="checkbox"
                                checked={newRewardLocation.autoCollect}
                                onChange={(e) => setNewRewardLocation({...newRewardLocation, autoCollect: e.target.checked})}
                                className="w-4 h-4"
                              />
                            </div>

                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                              <div className="flex items-start gap-2">
                                <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                                <div className="text-xs text-blue-800 dark:text-blue-300">
                                  <p className="font-medium mb-1">Precision Placement Tips:</p>
                                  <ul className="space-y-1">
                                    <li>• Use 3-8m radius for indoor/storefront placement</li>
                                    <li>• Use 8-15m radius for outdoor street placement</li>
                                    <li>• Auto-collect reduces friction but may increase costs</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end gap-3 pt-4 border-t">
                        <Button variant="outline" onClick={() => setShowLocationModal(false)}>
                          Cancel
                        </Button>
                        <Button className="bg-[#FF6900] hover:bg-[#E55A00] text-white">
                          <Target className="w-4 h-4 mr-2" />
                          Deploy Rewards
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <Label>Select Campaign to Manage</Label>
                <Select value={selectedCampaign?.toString()} onValueChange={(value) => setSelectedCampaign(parseInt(value))}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Choose a campaign..." />
                  </SelectTrigger>
                  <SelectContent>
                    {campaigns.map((campaign) => (
                      <SelectItem key={campaign.id} value={campaign.id.toString()}>
                        {campaign.name} ({campaign.rewardLocations?.length || 0} locations)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedCampaign && (() => {
                const campaign = campaigns.find(c => c.id === selectedCampaign);
                if (!campaign || !campaign.rewardLocations?.length) {
                  return (
                    <div className="text-center py-8">
                      <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                      <h3 className="font-medium text-gray-900 dark:text-white mb-2">No Reward Locations</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        Start by dropping your first batch of rewards at a location
                      </p>
                      <Button 
                        onClick={() => setShowLocationModal(true)}
                        className="bg-[#FF6900] hover:bg-[#E55A00] text-white"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Drop First Rewards
                      </Button>
                    </div>
                  );
                }

                return (
                  <div className="space-y-4">
                    {campaign.rewardLocations.map((location: any) => (
                      <Card key={location.id} className="border-l-4 border-l-[#FF6900]">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-[#FF6900] rounded-lg flex items-center justify-center">
                                <MapPin className="w-5 h-5 text-white" />
                              </div>
                              <div>
                                <h4 className="font-medium text-gray-900 dark:text-white">{location.name}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{location.address}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={location.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                                {location.status}
                              </Badge>
                              <Button variant="outline" size="sm">
                                <Settings className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1 mb-1">
                                <Target className="w-4 h-4 text-blue-500" />
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
                              </div>
                              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                {location.quantity}
                              </p>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1 mb-1">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                <p className="text-sm text-gray-600 dark:text-gray-400">Collected</p>
                              </div>
                              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                {location.collected}
                              </p>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1 mb-1">
                                <Navigation className="w-4 h-4 text-purple-500" />
                                <p className="text-sm text-gray-600 dark:text-gray-400">Radius</p>
                              </div>
                              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                {location.geofenceRadius}m
                              </p>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1 mb-1">
                                <DollarSign className="w-4 h-4 text-orange-500" />
                                <p className="text-sm text-gray-600 dark:text-gray-400">Value</p>
                              </div>
                              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                {location.rewardValue}
                              </p>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1 mb-1">
                                <Zap className="w-4 h-4 text-yellow-500" />
                                <p className="text-sm text-gray-600 dark:text-gray-400">Auto</p>
                              </div>
                              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                {location.autoCollect ? 'Yes' : 'No'}
                              </p>
                            </div>
                          </div>

                          <div className="mt-4">
                            <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                              <span>Collection Progress</span>
                              <span>{Math.round((location.collected / location.quantity) * 100)}%</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div 
                                className="bg-[#FF6900] h-2 rounded-full transition-all duration-300"
                                style={{width: `${(location.collected / location.quantity) * 100}%`}}
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                );
              })()}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}