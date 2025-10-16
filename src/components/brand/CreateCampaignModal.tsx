import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Flame, 
  Gift, 
  Trophy, 
  Zap,
  ArrowRight,
  ArrowLeft,
  MapPin,
  DollarSign,
  Clock,
  Users
} from 'lucide-react';

interface CreateCampaignModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  brandName: string;
}

export function CreateCampaignModal({ open, onOpenChange, brandName }: CreateCampaignModalProps) {
  const [step, setStep] = useState(1);
  const [campaignData, setCampaignData] = useState({
    type: '',
    name: '',
    description: '',
    budget: '',
    rewardAmount: '',
    locations: [],
    startDate: '',
    endDate: '',
    targetAudience: '',
    conditions: ''
  });

  const campaignTypes = [
    {
      id: 'voucher',
      title: 'Vouchers',
      description: 'Digital vouchers and coupons for products',
      icon: Gift,
      color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20',
      features: ['Product discounts', 'Free items', 'Percentage off']
    },
    {
      id: 'crypto',
      title: 'Crypto Drop',
      description: 'Cryptocurrency rewards and tokens',
      icon: Flame,
      color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/20',
      features: ['EMBER tokens', 'Brand tokens', 'Instant rewards']
    },
    {
      id: 'loyalty',
      title: 'Loyalty Points',
      description: 'Traditional loyalty points system',
      icon: Trophy,
      color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/20',
      features: ['Point accumulation', 'Tier benefits', 'Redemption options']
    },
    {
      id: 'nft',
      title: 'NFT Pass',
      description: 'Unique NFT experiences and passes',
      icon: Zap,
      color: 'bg-pink-100 text-pink-600 dark:bg-pink-900/20',
      features: ['Exclusive access', 'Collectible items', 'Special perks']
    }
  ];

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    // Create campaign logic here
    console.log('Creating campaign:', campaignData);
    onOpenChange(false);
    setStep(1);
    setCampaignData({
      type: '',
      name: '',
      description: '',
      budget: '',
      rewardAmount: '',
      locations: [],
      startDate: '',
      endDate: '',
      targetAudience: '',
      conditions: ''
    });
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-2">Choose Incentive Type</h3>
        <p className="text-muted-foreground text-sm mb-6">Select the type of reward for your new campaign</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {campaignTypes.map((type) => {
          const Icon = type.icon;
          const isSelected = campaignData.type === type.id;
          
          return (
            <Card 
              key={type.id}
              className={`cursor-pointer transition-all border-2 ${
                isSelected ? 'border-[#FF6900] bg-orange-50 dark:bg-orange-900/10' : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setCampaignData({ ...campaignData, type: type.id })}
            >
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 ${type.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="font-medium mb-2">{type.title}</h4>
                <p className="text-sm text-muted-foreground mb-4">{type.description}</p>
                <div className="space-y-1">
                  {type.features.map((feature, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs mr-1">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-2">Campaign Details</h3>
        <p className="text-muted-foreground text-sm mb-6">Configure your campaign settings</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Campaign Name</Label>
          <Input
            id="name"
            placeholder="e.g., Holiday Coffee Drop"
            value={campaignData.name}
            onChange={(e) => setCampaignData({ ...campaignData, name: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="budget">Budget ($)</Label>
          <Input
            id="budget"
            type="number"
            placeholder="10000"
            value={campaignData.budget}
            onChange={(e) => setCampaignData({ ...campaignData, budget: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          placeholder="Describe your campaign..."
          value={campaignData.description}
          onChange={(e) => setCampaignData({ ...campaignData, description: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="reward">Reward Amount</Label>
          <Input
            id="reward"
            placeholder="e.g., 0.5 EMBER or $5 voucher"
            value={campaignData.rewardAmount}
            onChange={(e) => setCampaignData({ ...campaignData, rewardAmount: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="audience">Target Audience</Label>
          <Input
            id="audience"
            placeholder="e.g., Coffee lovers, Regular customers"
            value={campaignData.targetAudience}
            onChange={(e) => setCampaignData({ ...campaignData, targetAudience: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="start">Start Date</Label>
          <Input
            id="start"
            type="date"
            value={campaignData.startDate}
            onChange={(e) => setCampaignData({ ...campaignData, startDate: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="end">End Date</Label>
          <Input
            id="end"
            type="date"
            value={campaignData.endDate}
            onChange={(e) => setCampaignData({ ...campaignData, endDate: e.target.value })}
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-2">Review & Launch</h3>
        <p className="text-muted-foreground text-sm mb-6">Review your campaign before launching</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            {campaignTypes.find(t => t.id === campaignData.type) && (() => {
              const type = campaignTypes.find(t => t.id === campaignData.type)!;
              const Icon = type.icon;
              return (
                <>
                  <div className={`w-10 h-10 ${type.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium">{campaignData.name}</h4>
                    <p className="text-sm text-muted-foreground">{type.title} Campaign</p>
                  </div>
                </>
              );
            })()}
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-muted-foreground" />
              <span>Budget: ${campaignData.budget}</span>
            </div>
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-muted-foreground" />
              <span>Reward: {campaignData.rewardAmount}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span>{campaignData.startDate} - {campaignData.endDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-muted-foreground" />
              <span>{campaignData.targetAudience}</span>
            </div>
          </div>

          {campaignData.description && (
            <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-sm">{campaignData.description}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#FF6900]" />
            Create New Campaign
          </DialogTitle>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                i <= step ? 'bg-[#FF6900] text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                {i}
              </div>
              {i < 3 && (
                <div className={`w-12 h-0.5 mx-2 ${
                  i < step ? 'bg-[#FF6900]' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="min-h-[400px]">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t">
          <Button 
            variant="outline" 
            onClick={handleBack}
            disabled={step === 1}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          {step < 3 ? (
            <Button 
              onClick={handleNext}
              disabled={step === 1 && !campaignData.type}
              className="bg-[#FF6900] hover:bg-[#E55A00]"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button 
              onClick={handleSubmit}
              className="bg-[#FF6900] hover:bg-[#E55A00]"
            >
              Launch Campaign
              <Zap className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}