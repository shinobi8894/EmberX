import { Button } from '../../ui/button';
import { Card, CardContent } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { 
  MapPin, 
  Smartphone, 
  Coins, 
  Store, 
  Users, 
  TrendingUp,
  CheckCircle,
  Star,
  ArrowRight,
  Play
} from 'lucide-react';

interface HomePageProps {
  onGetStarted: () => void;
}

export function HomePage({ onGetStarted }: HomePageProps) {
  const features = [
    {
      icon: MapPin,
      title: 'Location-Based Discovery',
      description: 'Find rewards near you with our advanced location technology. From 500m to 200 miles radius.'
    },
    {
      icon: Smartphone,
      title: 'Auto-Collect Technology',
      description: 'Automatically collect rewards when you\'re within 8 meters. No scanning, no hassle.'
    },
    {
      icon: Coins,
      title: 'EmberX Token Economy',
      description: 'Earn EmberX tokens and brand-specific tokens. Redeem for real rewards and experiences.'
    },
    {
      icon: Store,
      title: 'Brand Partnerships',
      description: 'Partner with thousands of brands from local cafes to global retailers.'
    }
  ];

  const businessFeatures = [
    {
      icon: TrendingUp,
      title: 'Performance Analytics',
      description: 'Track campaign performance with detailed analytics and insights.'
    },
    {
      icon: Users,
      title: 'Customer Engagement',
      description: 'Drive foot traffic and build customer loyalty with targeted rewards.'
    }
  ];

  const stats = [
    { value: '1M+', label: 'Active Users' },
    { value: '50K+', label: 'Partner Businesses' },
    { value: '$10M+', label: 'Rewards Distributed' },
    { value: '500+', label: 'Cities Worldwide' }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Coffee Enthusiast',
      content: 'I\'ve discovered so many amazing local cafes through EmberX. The auto-collect feature is genius!',
      rating: 5
    },
    {
      name: 'Mike Rodriguez',
      role: 'Restaurant Owner',
      content: 'EmberX has increased our foot traffic by 40%. The analytics help us understand our customers better.',
      rating: 5
    },
    {
      name: 'Emily Johnson',
      role: 'Frequent Traveler',
      content: 'Perfect for exploring new cities. I always find great local deals wherever I go.',
      rating: 5
    }
  ];

  return (
    <div className="overflow-hidden bg-black text-white">
      {/* Hero Section */}
      <section className="relative bg-black text-white overflow-hidden">

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-white/20 text-white border-white/30 mb-6">
                🚀 Now available worldwide
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                <span className="text-white">
                  The Future of
                </span>
                <span className="block text-white">
                  Location-Based
                </span>
                <span className="block text-[#FF3300]">
                  Rewards
                </span>
              </h1>
              <p className="text-xl text-white mb-8 max-w-lg">
                Discover, collect, and redeem rewards from your favorite brands 
                while exploring your city. Join millions of users earning EmberX tokens every day.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={onGetStarted}
                  size="lg"
                  className="bg-[#FF3300] hover:bg-[#FF6600] text-white text-lg px-8 py-3 font-semibold transition-colors duration-200"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-[#FF3300] bg-transparent text-white hover:bg-[#FF3300] hover:text-white text-lg px-8 py-3 font-semibold transition-colors duration-200"
                >
                  <Play className="mr-2 w-5 h-5" />
                  Watch Demo
                </Button>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1658953229625-aad99d7603b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzU5NzU4NTQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="EmberX Mobile App"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-[#FF3300] mb-2" 
                     style={{
                       textShadow: '0 0 10px rgba(255, 51, 0, 0.5)'
                     }}>
                  {stat.value}
                </div>
                <div className="text-gray-300 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features-section" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Why Choose EmberX?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Revolutionary technology meets user-friendly design to create the ultimate rewards experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow bg-gray-900 border border-gray-700">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-[#FF4500]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-[#FF4500]" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-300">
              Getting started with EmberX is simple and rewarding
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Download & Sign Up',
                description: 'Get the EmberX app and create your account in seconds. Choose your privacy level and preferences.'
              },
              {
                step: '2',
                title: 'Explore & Discover',
                description: 'Use our map to find rewards near you. Set your search radius from 500m to 200 miles.'
              },
              {
                step: '3',
                title: 'Collect & Redeem',
                description: 'Auto-collect rewards when you\'re nearby, or manually collect them. Redeem for amazing deals and experiences.'
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#FF3300] rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-xl">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Businesses Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-[#FF3300]/10 text-[#FF3300] border-[#FF3300]/20 mb-6">
                For Businesses
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Drive Customer Engagement Like Never Before
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Join thousands of businesses using EmberX to increase foot traffic, 
                build customer loyalty, and track performance with precision analytics.
              </p>
              
              <div className="space-y-6 mb-8">
                {businessFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#FF6900]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#FF6900]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-gray-300">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <Button 
                onClick={onGetStarted}
                size="lg"
                className="bg-[#FF6900] hover:bg-[#E55A00] text-white font-semibold"
              >
                Start Your Campaign
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            
            <div className="relative">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1601509876296-aba16d4c10a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc1OTgxMzIwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Business team collaboration"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-300">
              Join millions of satisfied users and businesses
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-gray-800 border border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-semibold text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-400">
                      {testimonial.role}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#FF6900] to-[#E55A00] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-white">
            Ready to Start Earning Rewards?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join millions of users discovering amazing rewards in their city. 
            Download EmberX today and start your rewarding journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={onGetStarted}
              size="lg"
              className="bg-white text-[#FF6900] hover:bg-gray-100 text-lg px-8 py-3 font-semibold"
            >
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => {
                document.getElementById('features-section')?.scrollIntoView({ 
                  behavior: 'smooth' 
                });
              }}
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-[#FF6900] text-lg px-8 py-3 font-semibold transition-all duration-200"
              style={{ 
                color: 'white', 
                borderColor: 'white',
                '--tw-text-opacity': '1'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#FF6900';
                e.currentTarget.style.backgroundColor = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}