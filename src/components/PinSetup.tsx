import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader } from './ui/card';

interface PinSetupProps {
  onComplete?: () => void;
}

export default function PinSetup({ onComplete }: PinSetupProps) {
  const [formData, setFormData] = useState({
    pin: '',
    confirmPin: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Only allow numbers and limit to 4 digits
    const numericValue = value.replace(/\D/g, '').slice(0, 4);
    setFormData(prev => ({
      ...prev,
      [name]: numericValue
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.pin !== formData.confirmPin) {
      alert('PINs do not match. Please try again.');
      return;
    }
    if (formData.pin.length !== 4) {
      alert('PIN must be exactly 4 digits.');
      return;
    }
    console.log('PIN setup completed:', formData.pin);
    if (onComplete) {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary mb-2">Stawika</h1>
        </div>

        {/* Main Card */}
        <Card className="shadow-xl border-0 bg-white">
          <CardHeader className="text-center pb-8 pt-10">
            <h2 className="text-3xl font-semibold text-primary mb-4">Set Your Secure PIN</h2>
            <p className="text-lg text-muted-foreground">
              Create a 4-digit PIN to secure your account.
            </p>
          </CardHeader>
          
          <CardContent className="px-10 pb-10">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Enter PIN */}
              <div className="space-y-3">
                <Label htmlFor="pin" className="text-lg">Enter 4-Digit PIN</Label>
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

              {/* Confirm PIN */}
              <div className="space-y-3">
                <Label htmlFor="confirmPin" className="text-lg">Confirm 4-Digit PIN</Label>
                <Input
                  id="confirmPin"
                  name="confirmPin"
                  type="password"
                  value={formData.confirmPin}
                  onChange={handleInputChange}
                  className="h-14 bg-input-background border-border focus:border-primary text-center text-2xl tracking-[0.5em] font-semibold"
                  placeholder="••••"
                  maxLength={4}
                  required
                />
              </div>

              {/* Save & Continue Button */}
              <Button 
                type="submit" 
                className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-xl mt-12"
              >
                Save & Continue
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Additional Security Info */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Your PIN will be used to authenticate transactions and secure access to your account. 
            Make sure to choose a PIN that's easy for you to remember but hard for others to guess.
          </p>
        </div>
      </div>
    </div>
  );
}