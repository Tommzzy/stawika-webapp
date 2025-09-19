import { useState } from 'react';
import { useApp } from './ModernStawikaApp';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { User, Mail, Smartphone, Shield, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import StawikaLogo from './StawikaLogo';

export default function ModernSignUpForm() {
  const { completeSignUp, navigateTo } = useApp();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    agreeToTerms: false
  });

  const [currentStep, setCurrentStep] = useState(1);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreeToTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }
    completeSignUp(formData);
  };

  const benefits = [
    'Get loans up to KSh 100,000',
    '0% interest on first loan',
    'Instant approval in 5 minutes',
    'Flexible repayment terms',
    '24/7 customer support',
    'Build your credit score'
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Benefits Section */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900 via-orange-600 to-blue-700"></div>
        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
          
          <div className="text-center max-w-md">
            <div className="mb-8 floating-animation">
              <div className="w-32 h-32 rounded-full backdrop-blur-sm flex items-center justify-center mx-auto mb-6 glow-effect">
                <StawikaLogo size="xl" showText={false} className="w-28 h-28" />
              </div>
            </div>
            
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Join
              <span className="block bg-gradient-to-r from-blue-300 to-white bg-clip-text text-transparent">
                50,000+ Users
              </span>
            </h1>
            
            <p className="text-xl mb-8 text-orange-100 leading-relaxed">
              Experience the future of digital lending with AI-powered loan decisions.
            </p>

            {/* Benefits List */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3 text-left">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-orange-100">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="flex flex-col items-center">
              <StawikaLogo size="lg" textSize="xl" showText={true} className="flex-col space-x-0 space-y-2" />
              <p className="text-muted-foreground">Your financial freedom starts here</p>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-primary">Step 1 of 3</span>
              <span className="text-sm text-muted-foreground">Account Details</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-accent to-orange-600 h-2 rounded-full transition-all duration-300 w-1/3"></div>
            </div>
          </div>

          {/* Signup Card */}
          <Card className="glass-card border-0 shadow-2xl">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold gradient-text mb-2">Create Account</h2>
                <p className="text-muted-foreground">Join thousands of satisfied users</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-primary font-semibold">
                    Full Name
                  </Label>
                  <div className="relative">
                    <Input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="pl-12 h-12 text-lg border-2 border-transparent bg-input-background/50 backdrop-blur-sm focus:border-accent focus:bg-white/80 transition-all duration-300"
                    />
                    <User className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-primary font-semibold">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="pl-12 h-12 text-lg border-2 border-transparent bg-input-background/50 backdrop-blur-sm focus:border-accent focus:bg-white/80 transition-all duration-300"
                    />
                    <Mail className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mobileNumber" className="text-primary font-semibold">
                    Mobile Number
                  </Label>
                  <div className="relative">
                    <Input
                      id="mobileNumber"
                      name="mobileNumber"
                      type="tel"
                      placeholder="0700000000"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      required
                      className="pl-12 h-12 text-lg border-2 border-transparent bg-input-background/50 backdrop-blur-sm focus:border-accent focus:bg-white/80 transition-all duration-300"
                    />
                    <Smartphone className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-4 bg-accent/5 rounded-lg">
                  <Checkbox 
                    id="agreeToTerms"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => 
                      setFormData(prev => ({ ...prev, agreeToTerms: checked as boolean }))
                    }
                    className="mt-0.5"
                  />
                  <Label htmlFor="agreeToTerms" className="text-sm leading-5">
                    I agree to the{' '}
                    <button type="button" className="text-accent hover:underline font-medium">
                      Terms of Service
                    </button>
                    {' '}and{' '}
                    <button type="button" className="text-accent hover:underline font-medium">
                      Privacy Policy
                    </button>
                  </Label>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-accent to-orange-600 hover:from-orange-600 hover:to-accent transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl glow-effect"
                  disabled={!formData.agreeToTerms}
                >
                  Continue to PIN Setup
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>

              <div className="mt-8 pt-6 border-t border-border/50">
                <p className="text-center text-muted-foreground mb-4">
                  Already have an account?
                </p>
                <Button 
                  onClick={() => navigateTo('login')}
                  variant="outline"
                  className="w-full h-12 text-lg font-semibold border-2 border-primary/20 hover:border-accent hover:bg-accent/5 transform hover:scale-105 transition-all duration-300"
                >
                  Sign In Instead
                  <Shield className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Security Note */}
          <div className="text-center mt-6 text-sm text-muted-foreground">
            <div className="flex items-center justify-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Your data is protected with end-to-end encryption</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}