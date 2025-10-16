import { Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

interface WebsiteFooterProps {
  onPageChange: (page: string) => void;
}

export function WebsiteFooter({ onPageChange }: WebsiteFooterProps) {
  const footerSections = [
    {
      title: 'Product',
      links: [
        { label: 'Features', action: () => onPageChange('home') },
        { label: 'How It Works', action: () => onPageChange('home') },
        { label: 'For Businesses', action: () => onPageChange('signup') },
        { label: 'For Users', action: () => onPageChange('signup') }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', action: () => onPageChange('about') },
        { label: 'Careers', action: () => {} },
        { label: 'Press', action: () => {} },
        { label: 'Contact', action: () => {} }
      ]
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', action: () => onPageChange('legal') },
        { label: 'Terms of Service', action: () => onPageChange('legal') },
        { label: 'Business Terms', action: () => onPageChange('legal') },
        { label: 'Cookie Policy', action: () => onPageChange('legal') }
      ]
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', action: () => {} },
        { label: 'Community', action: () => {} },
        { label: 'Documentation', action: () => {} },
        { label: 'API', action: () => {} }
      ]
    }
  ];

  const socialLinks = [
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Mail, label: 'Email', href: 'mailto:hello@emberx.com' }
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-[#FF6900] rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">EmberX</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-sm">
              The future of location-based rewards. Discover, collect, and redeem rewards 
              from your favorite brands while exploring your city.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-[#FF6900] hover:text-white transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={link.action}
                      className="text-gray-600 dark:text-gray-400 hover:text-[#FF6900] dark:hover:text-[#FF6900] transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
              <span>© 2024 EmberX. All rights reserved.</span>
              <button
                onClick={() => onPageChange('legal')}
                className="hover:text-[#FF6900] transition-colors"
              >
                Privacy
              </button>
              <button
                onClick={() => onPageChange('legal')}
                className="hover:text-[#FF6900] transition-colors"
              >
                Terms
              </button>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Made with ❤️ for the future of rewards
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}