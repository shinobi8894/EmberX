import { useState } from 'react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Badge } from '../../ui/badge';
import { 
  User, 
  Building2, 
  Mail, 
  Lock, 
  Phone, 
  MapPin,
  CheckCircle,
  ArrowRight,
  Smartphone,
  Globe,
  DollarSign,
  Users
} from 'lucide-react';

export function SignupPage() {
  const [userForm, setUserForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: ''
  });

  const [brandForm, setBrandForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    contactName: '',
    phone: '',
    website: '',
    businessType: '',
    locations: ''
  });

  const userFeatures = [
    'Discover rewards near you',
    'Auto-collect within 8 meters',
    'Earn EmberX tokens',
    'Redeem for real rewards',
    'Privacy-first experience'
  ];

  const brandFeatures = [
    'Create targeted campaigns',
    'Drive foot traffic',
    'Track performance analytics',
    'Manage multiple locations',
    'Custom brand tokens'
  ];

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle user signup
    console.log('User signup:', userForm);
  };

  const handleBrandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle brand signup
    console.log('Brand signup:', brandForm);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Join the EmberX Community
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Choose how you want to experience the future of rewards
          </p>
        </div>

        {/* Sign Up Tabs */}
        <Tabs defaultValue="user" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8 bg-gray-800/30 border border-white/20">
            <TabsTrigger value="user" className="text-gray-300 data-[state=active]:bg-[#FF6900]/20 data-[state=active]:text-[#FF6900] hover:text-white transition-colors flex items-center gap-2">
              <User className="w-4 h-4" />
              I'm a User
            </TabsTrigger>
            <TabsTrigger value="brand" className="text-gray-300 data-[state=active]:bg-[#FF6900]/20 data-[state=active]:text-[#FF6900] hover:text-white transition-colors flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              I'm a Business
            </TabsTrigger>
          </TabsList>

          {/* User Signup */}
          <TabsContent value="user">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* User Benefits */}
              <div className="space-y-6">
                <div>
                  <Badge className="bg-[#FF6900]/10 text-[#FF6900] mb-4">
                    For Users
                  </Badge>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Start Earning Rewards Today
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Join millions of users discovering amazing rewards from their favorite brands. 
                    It's free, fun, and rewarding!
                  </p>
                </div>

                <div className="space-y-4">
                  {userFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-3 h-3 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6">
                  <Card className="p-4 text-center">
                    <Smartphone className="w-8 h-8 text-[#FF6900] mx-auto mb-2" />
                    <div className="font-semibold text-gray-900 dark:text-white">Download App</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Available on iOS & Android</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <Globe className="w-8 h-8 text-[#FF6900] mx-auto mb-2" />
                    <div className="font-semibold text-gray-900 dark:text-white">500+ Cities</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Worldwide coverage</div>
                  </Card>
                </div>
              </div>

              {/* User Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5 text-[#FF6900]" />
                    Create Your Account
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUserSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={userForm.firstName}
                          onChange={(e) => setUserForm({...userForm, firstName: e.target.value})}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={userForm.lastName}
                          onChange={(e) => setUserForm({...userForm, lastName: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          className="pl-10"
                          value={userForm.email}
                          onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="phone"
                          type="tel"
                          className="pl-10"
                          value={userForm.phone}
                          onChange={(e) => setUserForm({...userForm, phone: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="password"
                          type="password"
                          className="pl-10"
                          value={userForm.password}
                          onChange={(e) => setUserForm({...userForm, password: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="confirmPassword"
                          type="password"
                          className="pl-10"
                          value={userForm.confirmPassword}
                          onChange={(e) => setUserForm({...userForm, confirmPassword: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-[#FF6900] hover:bg-[#E55A00] text-white"
                      size="lg"
                    >
                      Create Account
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                    
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                      By signing up, you agree to our Terms of Service and Privacy Policy
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Brand Signup */}
          <TabsContent value="brand">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Brand Benefits */}
              <div className="space-y-6">
                <div>
                  <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 mb-4">
                    For Businesses
                  </Badge>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Drive Customer Engagement
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Join thousands of businesses using EmberX to increase foot traffic, 
                    build customer loyalty, and track performance with precision analytics.
                  </p>
                </div>

                <div className="space-y-4">
                  {brandFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                      </div>
                      <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6">
                  <Card className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-[#FF6900] mx-auto mb-2" />
                    <div className="font-semibold text-gray-900 dark:text-white">ROI Tracking</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Measure campaign success</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <Users className="w-8 h-8 text-[#FF6900] mx-auto mb-2" />
                    <div className="font-semibold text-gray-900 dark:text-white">1M+ Users</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Ready to discover you</div>
                  </Card>
                </div>
              </div>

              {/* Brand Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#FF6900]" />
                    Business Account Setup
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleBrandSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="companyName"
                          className="pl-10"
                          value={brandForm.companyName}
                          onChange={(e) => setBrandForm({...brandForm, companyName: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="contactName">Contact Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="contactName"
                          className="pl-10"
                          value={brandForm.contactName}
                          onChange={(e) => setBrandForm({...brandForm, contactName: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="brandEmail">Business Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="brandEmail"
                          type="email"
                          className="pl-10"
                          value={brandForm.email}
                          onChange={(e) => setBrandForm({...brandForm, email: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="brandPhone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="brandPhone"
                          type="tel"
                          className="pl-10"
                          value={brandForm.phone}
                          onChange={(e) => setBrandForm({...brandForm, phone: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="website">Website (Optional)</Label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="website"
                          type="url"
                          className="pl-10"
                          placeholder="https://your-website.com"
                          value={brandForm.website}
                          onChange={(e) => setBrandForm({...brandForm, website: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="locations">Number of Locations</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="locations"
                          type="number"
                          className="pl-10"
                          placeholder="e.g., 5"
                          value={brandForm.locations}
                          onChange={(e) => setBrandForm({...brandForm, locations: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="brandPassword">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="brandPassword"
                          type="password"
                          className="pl-10"
                          value={brandForm.password}
                          onChange={(e) => setBrandForm({...brandForm, password: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="brandConfirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="brandConfirmPassword"
                          type="password"
                          className="pl-10"
                          value={brandForm.confirmPassword}
                          onChange={(e) => setBrandForm({...brandForm, confirmPassword: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-[#FF6900] hover:bg-[#E55A00] text-white"
                      size="lg"
                    >
                      Create Business Account
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                    
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                      By signing up, you agree to our Business Terms and Privacy Policy
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Already have an account */}
        <div className="text-center mt-8">
          <p className="text-gray-600 dark:text-gray-400">
            Already have an account?{' '}
            <button className="text-[#FF6900] hover:underline font-medium">
              Sign in here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}