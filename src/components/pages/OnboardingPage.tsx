import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { MapPin, Wallet, Gift, Shield } from 'lucide-react';

interface OnboardingPageProps {
  onComplete: () => void;
}

const onboardingSteps = [
  {
    icon: MapPin,
    title: "Discover Rewards Nearby",
    description: "Find exclusive deals and rewards from local businesses just by being in the right place at the right time."
  },
  {
    icon: Wallet,
    title: "Collect EmberX Tokens",
    description: "Earn EmberX tokens automatically when you're within 8 meters of participating locations. No scanning required!"
  },
  {
    icon: Gift,
    title: "Redeem Amazing Deals",
    description: "Use your tokens to unlock vouchers, discounts, and exclusive offers from your favorite brands."
  },
  {
    icon: Shield,
    title: "Your Privacy Matters",
    description: "Choose your privacy level from fully public with leaderboards to completely anonymous. You're in control."
  }
];

export function OnboardingPage({ onComplete }: OnboardingPageProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const step = onboardingSteps[currentStep];
  const IconComponent = step.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF6900] via-[#FF8533] to-[#FFA166] dark:from-[#FF6900] dark:via-[#E55A00] dark:to-[#CC4D00] flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl">
        {/* Logo */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 dark:bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/30">
            <span className="text-white text-xl sm:text-2xl font-bold">EX</span>
          </div>
          <h1 className="text-white text-2xl sm:text-3xl font-bold">EmberX</h1>
          <p className="text-white/90 text-base sm:text-lg mt-1">Location-Based Rewards</p>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center space-x-2 mb-6 sm:mb-8">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentStep
                  ? 'bg-white w-8'
                  : index < currentStep
                  ? 'bg-white/70 w-2'
                  : 'bg-white/30 w-2'
              }`}
            />
          ))}
        </div>

        {/* Content Card */}
        <Card className="bg-white dark:bg-card border-white/20 dark:border-border p-6 sm:p-8 text-center shadow-xl">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FF6900]/10 dark:bg-[#FF6900]/20 flex items-center justify-center mx-auto mb-6">
            <IconComponent size={28} className="text-[#FF6900]" />
          </div>
          
          <h2 className="text-foreground text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{step.title}</h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">{step.description}</p>
          
          <div className="flex gap-3">
            {currentStep > 0 && (
              <Button
                variant="outline"
                onClick={prevStep}
                className="flex-1 border-[#FF6900]/30 text-[#FF6900] hover:bg-[#FF6900]/10"
              >
                Back
              </Button>
            )}
            <Button
              onClick={nextStep}
              className="flex-1 bg-[#FF6900] text-white hover:bg-[#E55A00] dark:hover:bg-[#FF8533]"
            >
              {currentStep === onboardingSteps.length - 1 ? 'Get Started' : 'Next'}
            </Button>
          </div>
        </Card>

        {/* Skip Option */}
        <button
          onClick={onComplete}
          className="w-full mt-4 sm:mt-6 text-white/80 hover:text-white text-sm transition-colors"
        >
          Skip Introduction
        </button>
      </div>
    </div>
  );
}