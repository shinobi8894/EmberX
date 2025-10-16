import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Badge } from '../../ui/badge';
import { 
  Shield, 
  FileText, 
  Building2, 
  Cookie,
  Calendar,
  Mail
} from 'lucide-react';

export function LegalPage() {
  const [activeTab, setActiveTab] = useState('privacy');

  const legalDocs = [
    {
      id: 'privacy',
      title: 'Privacy Policy',
      icon: Shield,
      lastUpdated: 'December 1, 2024',
      description: 'How we collect, use, and protect your personal information'
    },
    {
      id: 'terms',
      title: 'Terms of Service',
      icon: FileText,
      lastUpdated: 'December 1, 2024',
      description: 'Terms and conditions for using the EmberX platform'
    },
    {
      id: 'business',
      title: 'Business Terms',
      icon: Building2,
      lastUpdated: 'December 1, 2024',
      description: 'Additional terms for business accounts and brand partnerships'
    },
    {
      id: 'cookies',
      title: 'Cookie Policy',
      icon: Cookie,
      lastUpdated: 'December 1, 2024',
      description: 'How we use cookies and similar technologies'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Legal Documents
          </h1>
          <p className="text-xl text-gray-600">
            Transparency and trust are at the core of everything we do
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          {/* Document Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {legalDocs.map((doc) => {
              const Icon = doc.icon;
              return (
                <Card 
                  key={doc.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    activeTab === doc.id ? 'ring-2 ring-[#FF3300] bg-[#FF3300]/5' : ''
                  }`}
                  onClick={() => setActiveTab(doc.id)}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                      activeTab === doc.id ? 'bg-[#FF3300] text-white' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-gray-500 mb-2">
                      Updated {doc.lastUpdated}
                    </p>
                    <p className="text-xs text-gray-600">
                      {doc.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Privacy Policy */}
          <TabsContent value="privacy">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#FF3300]" />
                  Privacy Policy
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  Last updated: December 1, 2024
                </div>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h3>1. Information We Collect</h3>
                <p>
                  At EmberX, we collect information to provide you with the best location-based rewards experience:
                </p>
                <ul>
                  <li><strong>Location Data:</strong> We collect precise location information to show you nearby rewards and enable auto-collection features.</li>
                  <li><strong>Account Information:</strong> Email, name, and profile details you provide during signup.</li>
                  <li><strong>Usage Data:</strong> How you interact with the app, rewards collected, and preferences.</li>
                  <li><strong>Device Information:</strong> Device type, operating system, and app version for compatibility.</li>
                </ul>

                <h3>2. How We Use Your Information</h3>
                <ul>
                  <li>Provide location-based reward discovery and collection</li>
                  <li>Personalize your experience and recommend relevant rewards</li>
                  <li>Process transactions and manage your EmberX token balance</li>
                  <li>Send notifications about nearby rewards (with your permission)</li>
                  <li>Improve our services and develop new features</li>
                  <li>Ensure platform security and prevent fraud</li>
                </ul>

                <h3>3. Information Sharing</h3>
                <p>
                  We respect your privacy and only share information in limited circumstances:
                </p>
                <ul>
                  <li><strong>With Partners:</strong> Anonymous, aggregated data to help brands understand campaign performance</li>
                  <li><strong>Service Providers:</strong> Trusted third parties who help us operate the platform</li>
                  <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                  <li><strong>With Your Consent:</strong> Any other sharing requires your explicit permission</li>
                </ul>

                <h3>4. Your Privacy Controls</h3>
                <p>
                  You have comprehensive control over your privacy:
                </p>
                <ul>
                  <li><strong>Location Sharing:</strong> Choose from fully public to completely anonymous profiles</li>
                  <li><strong>Notifications:</strong> Customize what notifications you receive</li>
                  <li><strong>Data Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Data Deletion:</strong> Delete your account and associated data</li>
                  <li><strong>Brand Opt-out:</strong> Choose which brands can show you rewards</li>
                </ul>

                <h3>5. Data Security</h3>
                <p>
                  We use industry-standard security measures to protect your information:
                </p>
                <ul>
                  <li>End-to-end encryption for sensitive data</li>
                  <li>Regular security audits and penetration testing</li>
                  <li>Secure cloud infrastructure with 99.9% uptime</li>
                  <li>Employee training on data protection</li>
                </ul>

                <h3>6. International Transfers</h3>
                <p>
                  EmberX operates globally. Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place for international transfers.
                </p>

                <h3>7. Contact Us</h3>
                <p>
                  Questions about this Privacy Policy? Contact us at privacy@emberx.com or through the app.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Terms of Service */}
          <TabsContent value="terms">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#FF6900]" />
                  Terms of Service
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Calendar className="w-4 h-4" />
                  Last updated: December 1, 2024
                </div>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h3>1. Acceptance of Terms</h3>
                <p>
                  By accessing or using EmberX, you agree to be bound by these Terms of Service. If you don't agree, please don't use our platform.
                </p>

                <h3>2. Description of Service</h3>
                <p>
                  EmberX is a location-based rewards platform that connects users with businesses through digital rewards and tokens. Our services include:
                </p>
                <ul>
                  <li>Location-based reward discovery</li>
                  <li>Auto-collection of rewards within 8 meters</li>
                  <li>EmberX token earning and redemption</li>
                  <li>Brand-specific token systems</li>
                  <li>Campaign management tools for businesses</li>
                </ul>

                <h3>3. User Accounts</h3>
                <ul>
                  <li>You must be 13 or older to create an account</li>
                  <li>Provide accurate and complete information</li>
                  <li>Keep your account credentials secure</li>
                  <li>You're responsible for all activities under your account</li>
                  <li>One account per person</li>
                </ul>

                <h3>4. Acceptable Use</h3>
                <p>You agree not to:</p>
                <ul>
                  <li>Use the platform for illegal activities</li>
                  <li>Attempt to game or manipulate the reward system</li>
                  <li>Create fake accounts or use bots</li>
                  <li>Interfere with the platform's operation</li>
                  <li>Violate others' privacy or rights</li>
                  <li>Share inappropriate content</li>
                </ul>

                <h3>5. EmberX Tokens</h3>
                <ul>
                  <li>EmberX tokens have no monetary value outside the platform</li>
                  <li>Tokens cannot be transferred between users</li>
                  <li>We may adjust token values or expiration policies</li>
                  <li>Tokens are forfeited if your account is suspended</li>
                </ul>

                <h3>6. Location Services</h3>
                <ul>
                  <li>Location access is required for core functionality</li>
                  <li>You can adjust location sharing preferences</li>
                  <li>We use location data only as described in our Privacy Policy</li>
                </ul>

                <h3>7. Intellectual Property</h3>
                <p>
                  EmberX and all related trademarks, logos, and content are our property. Users retain rights to their own content but grant us license to use it within the platform.
                </p>

                <h3>8. Disclaimers</h3>
                <p>
                  EmberX is provided "as is" without warranties. We don't guarantee uninterrupted service or that rewards will always be available.
                </p>

                <h3>9. Limitation of Liability</h3>
                <p>
                  Our liability is limited to the maximum extent permitted by law. We're not responsible for indirect damages or third-party actions.
                </p>

                <h3>10. Changes to Terms</h3>
                <p>
                  We may update these terms occasionally. Continued use after changes constitutes acceptance of new terms.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Business Terms */}
          <TabsContent value="business">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#FF6900]" />
                  Business Terms
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Calendar className="w-4 h-4" />
                  Last updated: December 1, 2024
                </div>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h3>1. Business Account Eligibility</h3>
                <p>
                  To create a business account, you must:
                </p>
                <ul>
                  <li>Be authorized to represent the business</li>
                  <li>Provide accurate business information</li>
                  <li>Have a legitimate business presence</li>
                  <li>Comply with local laws and regulations</li>
                </ul>

                <h3>2. Campaign Management</h3>
                <ul>
                  <li>You're responsible for campaign content and compliance</li>
                  <li>Campaigns must follow our content guidelines</li>
                  <li>You cannot create misleading or fraudulent offers</li>
                  <li>We reserve the right to review and approve campaigns</li>
                  <li>Campaign budgets are binding once approved</li>
                </ul>

                <h3>3. Fees and Payments</h3>
                <ul>
                  <li>Campaign setup fees apply as outlined in your agreement</li>
                  <li>Performance fees are charged based on successful collections</li>
                  <li>Premium features may require additional subscription fees</li>
                  <li>All fees are non-refundable unless specified otherwise</li>
                  <li>Late payments may result in account suspension</li>
                </ul>

                <h3>4. Brand Tokens</h3>
                <p>
                  If you create custom brand tokens:
                </p>
                <ul>
                  <li>You must provide sufficient backing liquidity</li>
                  <li>Token creation requires additional verification</li>
                  <li>You're responsible for token distribution and redemption</li>
                  <li>Tokens must comply with applicable financial regulations</li>
                </ul>

                <h3>5. Data and Analytics</h3>
                <ul>
                  <li>You receive aggregated, anonymized user data</li>
                  <li>Individual user data is not shared without consent</li>
                  <li>You may use analytics data only for your business purposes</li>
                  <li>Data sharing with third parties requires our approval</li>
                </ul>

                <h3>6. Compliance and Legal</h3>
                <ul>
                  <li>You must comply with all applicable laws and regulations</li>
                  <li>This includes advertising, privacy, and financial regulations</li>
                  <li>You indemnify EmberX against claims related to your campaigns</li>
                  <li>We may suspend accounts that violate legal requirements</li>
                </ul>

                <h3>7. Termination</h3>
                <p>
                  Either party may terminate the business relationship with 30 days notice. Upon termination:
                </p>
                <ul>
                  <li>Active campaigns will be completed unless you request immediate cessation</li>
                  <li>Remaining account balance will be refunded per our refund policy</li>
                  <li>Access to analytics data may be revoked</li>
                  <li>Outstanding fees remain due</li>
                </ul>

                <h3>8. Support and Service Level</h3>
                <ul>
                  <li>Business accounts receive priority customer support</li>
                  <li>We aim for 24-hour response times for business inquiries</li>
                  <li>Technical issues affecting campaigns receive immediate attention</li>
                  <li>Account managers are available for enterprise accounts</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Cookie Policy */}
          <TabsContent value="cookies">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cookie className="w-5 h-5 text-[#FF6900]" />
                  Cookie Policy
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Calendar className="w-4 h-4" />
                  Last updated: December 1, 2024
                </div>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h3>1. What Are Cookies</h3>
                <p>
                  Cookies are small text files stored on your device when you visit our website. They help us provide a better experience and understand how you use our platform.
                </p>

                <h3>2. Types of Cookies We Use</h3>
                
                <h4>Essential Cookies</h4>
                <p>Required for the platform to function properly:</p>
                <ul>
                  <li>Authentication and session management</li>
                  <li>Security and fraud prevention</li>
                  <li>Load balancing and performance</li>
                </ul>

                <h4>Analytics Cookies</h4>
                <p>Help us understand how users interact with our platform:</p>
                <ul>
                  <li>Page views and user journeys</li>
                  <li>Feature usage and engagement</li>
                  <li>Error tracking and debugging</li>
                </ul>

                <h4>Preference Cookies</h4>
                <p>Remember your settings and preferences:</p>
                <ul>
                  <li>Theme and display preferences</li>
                  <li>Language settings</li>
                  <li>Notification preferences</li>
                </ul>

                <h4>Marketing Cookies</h4>
                <p>Used to provide relevant content and measure effectiveness:</p>
                <ul>
                  <li>Personalized content recommendations</li>
                  <li>Campaign performance measurement</li>
                  <li>Third-party integrations</li>
                </ul>

                <h3>3. Third-Party Cookies</h3>
                <p>
                  We may use third-party services that set their own cookies:
                </p>
                <ul>
                  <li><strong>Analytics:</strong> Google Analytics for usage insights</li>
                  <li><strong>Maps:</strong> Location services for map functionality</li>
                  <li><strong>Support:</strong> Customer service chat tools</li>
                  <li><strong>Social Media:</strong> Sharing and integration features</li>
                </ul>

                <h3>4. Managing Cookies</h3>
                <p>
                  You can control cookies through:
                </p>
                <ul>
                  <li><strong>Browser Settings:</strong> Most browsers allow you to block or delete cookies</li>
                  <li><strong>App Preferences:</strong> Manage cookie preferences in your account settings</li>
                  <li><strong>Opt-out Tools:</strong> Use industry opt-out tools for marketing cookies</li>
                </ul>

                <h3>5. Cookie Retention</h3>
                <ul>
                  <li><strong>Session Cookies:</strong> Deleted when you close your browser</li>
                  <li><strong>Persistent Cookies:</strong> Stored for up to 24 months</li>
                  <li><strong>Analytics Cookies:</strong> Retained for up to 26 months</li>
                  <li><strong>Marketing Cookies:</strong> Retained for up to 12 months</li>
                </ul>

                <h3>6. Updates to This Policy</h3>
                <p>
                  We may update this Cookie Policy to reflect changes in our practices or applicable laws. Check this page regularly for updates.
                </p>

                <h3>7. Contact Information</h3>
                <p>
                  Questions about our use of cookies? Contact us at privacy@emberx.com.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Contact Section */}
        <Card className="mt-8">
          <CardContent className="p-6 text-center">
            <Mail className="w-8 h-8 text-[#FF6900] mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Have Questions About Our Policies?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Our legal team is here to help clarify any questions about our terms, privacy practices, or business policies.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a 
                href="mailto:legal@emberx.com"
                className="bg-[#FF6900] hover:bg-[#E55A00] text-white px-6 py-2 rounded-lg transition-colors"
              >
                Contact Legal Team
              </a>
              <a 
                href="mailto:privacy@emberx.com"
                className="border border-[#FF6900] text-[#FF6900] hover:bg-[#FF6900] hover:text-white px-6 py-2 rounded-lg transition-colors"
              >
                Privacy Questions
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}