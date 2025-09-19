import { useState } from 'react';
import { Button } from './ui/button';
import SignUpForm from './SignUpForm';
import PinSetup from './PinSetup';
import LoginScreen from './LoginScreen';
import Dashboard from './Dashboard';
import KYCProfile from './KYCProfile';

type Screen = 'signup' | 'pin-setup' | 'login' | 'dashboard' | 'kyc';

export default function AppNavigation() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'signup':
        return <SignUpForm />;
      case 'pin-setup':
        return <PinSetup />;
      case 'login':
        return <LoginScreen />;
      case 'dashboard':
        return <Dashboard userName="John Doe" />;
      case 'kyc':
        return <KYCProfile />;
      default:
        return <LoginScreen />;
    }
  };

  return (
    <div className="relative">
      {/* Navigation Bar - Fixed at top */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border px-4 py-2">
        <div className="flex flex-wrap gap-2 justify-center">
          <Button
            size="sm"
            variant={currentScreen === 'signup' ? 'default' : 'outline'}
            onClick={() => setCurrentScreen('signup')}
            className="text-xs"
          >
            Sign Up
          </Button>
          <Button
            size="sm"
            variant={currentScreen === 'pin-setup' ? 'default' : 'outline'}
            onClick={() => setCurrentScreen('pin-setup')}
            className="text-xs"
          >
            PIN Setup
          </Button>
          <Button
            size="sm"
            variant={currentScreen === 'login' ? 'default' : 'outline'}
            onClick={() => setCurrentScreen('login')}
            className="text-xs"
          >
            Login
          </Button>
          <Button
            size="sm"
            variant={currentScreen === 'dashboard' ? 'default' : 'outline'}
            onClick={() => setCurrentScreen('dashboard')}
            className="text-xs"
          >
            Dashboard
          </Button>
          <Button
            size="sm"
            variant={currentScreen === 'kyc' ? 'default' : 'outline'}
            onClick={() => setCurrentScreen('kyc')}
            className="text-xs"
          >
            KYC Profile
          </Button>
        </div>
      </div>

      {/* Main Content with top padding to account for fixed nav */}
      <div className="pt-16">
        {renderScreen()}
      </div>
    </div>
  );
}