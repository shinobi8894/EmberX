import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { useAuth } from '../AuthProvider';
import { ArrowLeft, Loader2, Mail, CheckCircle } from 'lucide-react';

interface ForgotPasswordPageProps {
  onBackToLogin: () => void;
}

export function ForgotPasswordPage({ onBackToLogin }: ForgotPasswordPageProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call for password reset
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background dark:bg-background flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF6900]/5 via-transparent to-[#FF6900]/5 dark:from-[#FF6900]/10 dark:to-[#FF6900]/10"></div>
        
        <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg">
          {/* Logo */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FF6900] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-white text-xl sm:text-2xl font-bold">EX</span>
            </div>
            <h1 className="text-foreground text-2xl sm:text-3xl font-bold">Check Your Email</h1>
            <p className="text-muted-foreground mt-1">We've sent you a reset link</p>
          </div>

          {/* Success Card */}
          <Card className="bg-card border-border p-4 sm:p-6 shadow-xl text-center">
            <div className="w-16 h-16 bg-[#FF6900]/10 dark:bg-[#FF6900]/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-[#FF6900]" />
            </div>
            
            <h2 className="text-foreground text-xl font-bold mb-3">Email Sent Successfully</h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              We've sent a password reset link to <span className="font-medium text-foreground">{email}</span>. 
              Please check your inbox and follow the instructions to reset your password.
            </p>
            
            <div className="space-y-3">
              <Button
                onClick={onBackToLogin}
                className="w-full bg-[#FF6900] text-white hover:bg-[#E55A00] dark:hover:bg-[#FF8533]"
              >
                Back to Sign In
              </Button>
              
              <button
                onClick={() => setIsSubmitted(false)}
                className="w-full text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                Try a different email
              </button>
            </div>
          </Card>

          {/* Additional Help */}
          <div className="text-center mt-6">
            <p className="text-muted-foreground text-sm">
              Didn't receive the email? Check your spam folder or{' '}
              <button
                onClick={() => setIsSubmitted(false)}
                className="text-[#FF6900] hover:text-[#E55A00] underline hover:no-underline transition-colors"
              >
                try again
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dark:bg-background flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF6900]/5 via-transparent to-[#FF6900]/5 dark:from-[#FF6900]/10 dark:to-[#FF6900]/10"></div>
      
      <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg">
        {/* Back Button */}
        <button
          onClick={onBackToLogin}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span>Back to Sign In</span>
        </button>

        {/* Logo */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FF6900] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white text-xl sm:text-2xl font-bold">EX</span>
          </div>
          <h1 className="text-foreground text-2xl sm:text-3xl font-bold">Forgot Password?</h1>
          <p className="text-muted-foreground mt-1">No worries, we'll send you reset instructions</p>
        </div>

        {/* Reset Form */}
        <Card className="bg-card border-border p-4 sm:p-6 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="h-11 sm:h-12 pl-10"
                  disabled={isLoading}
                />
                <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-sm">
                Enter the email address associated with your EmberX account
              </p>
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                <p className="text-destructive text-sm">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-11 sm:h-12 bg-[#FF6900] text-white hover:bg-[#E55A00] dark:hover:bg-[#FF8533] disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin mr-2" />
                  Sending Reset Link...
                </>
              ) : (
                'Send Reset Link'
              )}
            </Button>
          </form>
        </Card>

        {/* Help Text */}
        <div className="text-center mt-6">
          <p className="text-muted-foreground text-sm">
            Remember your password?{' '}
            <button
              onClick={onBackToLogin}
              className="text-[#FF6900] hover:text-[#E55A00] font-medium hover:underline transition-colors"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}