import { useState } from 'react';
import { useApp } from './ModernStawikaApp';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { Smartphone, Shield, TrendingUp, Users, Star, Zap } from 'lucide-react';
import StawikaLogo from './StawikaLogo';

export default function ModernLoginScreen() {
  const { login, navigateTo } = useApp();
  const [formData, setFormData] = useState({
    phoneNumber: '',
    pin: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(formData.phoneNumber, formData.pin);
  };

  const features = [
    { icon: Shield, text: 'Bank-level Security', color: 'text-blue-600' },
    { icon: Zap, text: 'Instant Approval', color: 'text-orange-600' },
    { icon: TrendingUp, text: 'Flexible Terms', color: 'text-blue-600' },
    { icon: Users, text: '50k+ Happy Users', color: 'text-orange-600' }
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-700 to-orange-600"></div>
        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
          {/* Hero Content */}
          <div className="text-center max-w-md">
            <div className="mb-8 floating-animation">
              <div className="w-32 h-32 rounded-full backdrop-blur-sm flex items-center justify-center mx-auto mb-6 glow-effect">
                <StawikaLogo size="xl" showText={false} className="w-28 h-28" />
              </div>
            </div>
            
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Welcome to the Future of
              <span className="block bg-gradient-to-r from-orange-300 to-yellow-300 bg-clip-text text-transparent">
                Digital Lending
              </span>
            </h1>
            
            <p className="text-xl mb-8 text-blue-100 leading-relaxed">
              Get instant loans with competitive rates, powered by advanced AI and blockchain technology.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="glass-effect rounded-2xl p-4 text-center transform hover:scale-105 transition-all duration-300">
                  <feature.icon className={`w-8 h-8 mx-auto mb-2 ${feature.color}`} />
                  <p className="text-sm font-medium">{feature.text}</p>
                </div>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center space-x-2 text-sm text-blue-200">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span>Trusted by 50,000+ users</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="flex flex-col items-center">
              <StawikaLogo size="lg" textSize="xl" showText={true} className="flex-col space-x-0 space-y-2" />
              <p className="text-muted-foreground">Smart loans, smarter decisions</p>
            </div>
          </div>

          {/* Login Card */}
          <Card className="glass-card border-0 shadow-2xl">
            <CardContent className="p-8">
              {/* Desktop Header */}
              <div className="hidden lg:block text-center mb-8">
                <h2 className="text-3xl font-bold gradient-text mb-2">Welcome Back</h2>
                <p className="text-muted-foreground">Sign in to access your account</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber" className="text-primary font-semibold">
                    Phone Number
                  </Label>
                  <div className="relative">
                    <Input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      placeholder="0700000000"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      required
                      className="pl-12 h-12 text-lg border-2 border-transparent bg-input-background/50 backdrop-blur-sm focus:border-accent focus:bg-white/80 transition-all duration-300"
                    />
                    <Smartphone className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pin" className="text-primary font-semibold">
                    PIN
                  </Label>
                  <div className="relative">
                    <Input
                      id="pin"
                      name="pin"
                      type="password"
                      placeholder="Enter your 4-digit PIN"
                      value={formData.pin}
                      onChange={handleInputChange}
                      maxLength={4}
                      required
                      className="pl-12 h-12 text-lg border-2 border-transparent bg-input-background/50 backdrop-blur-sm focus:border-accent focus:bg-white/80 transition-all duration-300"
                    />
                    <Shield className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-accent to-orange-600 hover:from-orange-600 hover:to-accent transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl glow-effect"
                >
                  Sign In
                  <Shield className="ml-2 h-5 w-5" />
                </Button>

                <div className="text-center">
                  <button 
                    type="button"
                    className="text-accent hover:text-accent/80 font-medium text-sm hover:underline transition-colors duration-300"
                  >
                    Forgot PIN?
                  </button>
                </div>
              </form>

              <div className="mt-8 pt-6 border-t border-border/50">
                <p className="text-center text-muted-foreground mb-4">
                  New to Stawika?
                </p>
                <Button 
                  onClick={() => navigateTo('signup')}
                  variant="outline"
                  className="w-full h-12 text-lg font-semibold border-2 border-primary/20 hover:border-accent hover:bg-accent/5 transform hover:scale-105 transition-all duration-300"
                >
                  Create Account
                  <TrendingUp className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-6 text-sm text-muted-foreground">
            <p>Secured by 256-bit SSL encryption</p>
          </div>
        </div>
      </div>
    </div>
  );
}