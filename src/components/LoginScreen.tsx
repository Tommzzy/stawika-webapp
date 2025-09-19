import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader } from './ui/card';

interface LoginScreenProps {
  onLogin?: (phoneNumber: string, pin: string) => void;
  onSignUp?: () => void;
}

export default function LoginScreen({ onLogin, onSignUp }: LoginScreenProps) {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    pin: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === 'pin') {
      // Only allow numbers and limit to 4 digits for PIN
      const numericValue = value.replace(/\D/g, '').slice(0, 4);
      setFormData(prev => ({
        ...prev,
        [name]: numericValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
    if (onLogin) {
      onLogin(formData.phoneNumber, formData.pin);
    }
  };

  const handleForgotPin = () => {
    console.log('Forgot PIN clicked');
    // Handle forgot PIN logic here
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary mb-2">Stawika</h1>
        </div>

        {/* Main Card */}
        <Card className="shadow-xl border-0 bg-white">
          <CardHeader className="text-center pb-8 pt-10">
            <h2 className="text-3xl font-semibold text-primary mb-2">Welcome Back!</h2>
          </CardHeader>
          
          <CardContent className="px-10 pb-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Phone Number */}
              <div className="space-y-3">
                <Label htmlFor="phoneNumber" className="text-lg">Phone Number</Label>
                <Input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  className="h-14 bg-input-background border-border focus:border-primary text-lg"
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              {/* PIN */}
              <div className="space-y-3">
                <Label htmlFor="pin" className="text-lg">PIN</Label>
                <Input
                  id="pin"
                  name="pin"
                  type="password"
                  value={formData.pin}
                  onChange={handleInputChange}
                  className="h-14 bg-input-background border-border focus:border-primary text-center text-2xl tracking-[0.5em] font-semibold"
                  placeholder="••••"
                  maxLength={4}
                  required
                />
              </div>

              {/* Forgot PIN Link */}
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={handleForgotPin}
                  className="text-accent hover:text-accent/80 font-medium underline"
                >
                  Forgot PIN?
                </button>
              </div>

              {/* Log In Button */}
              <Button 
                type="submit" 
                className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-xl mt-8"
              >
                Log In
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{' '}
            <button 
              onClick={onSignUp}
              className="text-primary hover:underline font-medium"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}