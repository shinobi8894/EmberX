import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { useAuth } from '../AuthProvider';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

interface LoginPageProps {
  onSwitchToSignup: () => void;
  onForgotPassword: () => void;
}

export function LoginPage({ onSwitchToSignup, onForgotPassword }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const success = await login(email, password);
    if (!success) {
      setError('Invalid email or password');
    }
  };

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
          <h1 className="text-foreground text-2xl sm:text-3xl font-bold">Welcome Back</h1>
          <p className="text-muted-foreground mt-1">Sign in to continue earning rewards</p>
        </div>

        {/* Login Form */}
        <Card className="bg-card border-border p-4 sm:p-6 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-11 sm:h-12"
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="h-11 sm:h-12 pr-10"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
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
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          {/* Forgot Password */}
          <button 
            onClick={onForgotPassword}
            className="w-full mt-4 text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            Forgot your password?
          </button>
        </Card>

        {/* Switch to Signup */}
        <div className="text-center mt-6">
          <p className="text-muted-foreground">
            Don't have an account?{' '}
            <button
              onClick={onSwitchToSignup}
              className="text-[#FF6900] hover:text-[#E55A00] font-medium hover:underline transition-colors"
            >
              Sign Up
            </button>
          </p>
        </div>

        {/* Demo Credentials */}
        <Card className="bg-muted/30 border-border/50 p-3 sm:p-4 mt-4 sm:mt-6">
          <p className="text-muted-foreground text-xs text-center mb-2">Demo Credentials</p>
          <p className="text-foreground text-sm text-center">
            Email: demo@emberx.com<br />
            Password: demo123
          </p>
        </Card>
      </div>
    </div>
  );
}