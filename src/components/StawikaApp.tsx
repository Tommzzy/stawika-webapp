import { useState, createContext, useContext, ReactNode } from 'react';
import SignUpForm from './SignUpForm';
import PinSetup from './PinSetup';
import LoginScreen from './LoginScreen';
import Dashboard from './Dashboard';
import KYCProfile from './KYCProfile';

type AppScreen = 'login' | 'signup' | 'pin-setup' | 'dashboard' | 'kyc';

interface User {
  id?: string;
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  isVerified?: boolean;
  hasPin?: boolean;
}

interface AppContextType {
  currentScreen: AppScreen;
  user: User | null;
  navigateTo: (screen: AppScreen) => void;
  setUser: (user: User | null) => void;
  completeSignUp: (userData: any) => void;
  completePinSetup: () => void;
  login: (phoneNumber: string, pin: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

function AppProvider({ children }: AppProviderProps) {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('login');
  const [user, setUser] = useState<User | null>(null);

  const navigateTo = (screen: AppScreen) => {
    setCurrentScreen(screen);
  };

  const completeSignUp = (userData: any) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      fullName: userData.fullName,
      email: userData.email,
      phoneNumber: userData.mobileNumber,
      isVerified: false,
      hasPin: false
    };
    setUser(newUser);
    setCurrentScreen('pin-setup');
  };

  const completePinSetup = () => {
    if (user) {
      setUser({ ...user, hasPin: true });
      setCurrentScreen('login');
    }
  };

  const login = (phoneNumber: string, pin: string) => {
    // Simple login simulation
    if (user && user.phoneNumber === phoneNumber && user.hasPin) {
      setCurrentScreen('dashboard');
    } else {
      alert('Invalid credentials. Please try again.');
    }
  };

  const logout = () => {
    setCurrentScreen('login');
  };

  const value: AppContextType = {
    currentScreen,
    user,
    navigateTo,
    setUser,
    completeSignUp,
    completePinSetup,
    login,
    logout
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export default function StawikaApp() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

function AppContent() {
  const { currentScreen, user } = useApp();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'signup':
        return <EnhancedSignUpForm />;
      case 'pin-setup':
        return <EnhancedPinSetup />;
      case 'login':
        return <EnhancedLoginScreen />;
      case 'dashboard':
        return <EnhancedDashboard />;
      case 'kyc':
        return <EnhancedKYCProfile />;
      default:
        return <EnhancedLoginScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {renderScreen()}
    </div>
  );
}

// Enhanced components with app context integration
function EnhancedSignUpForm() {
  const { completeSignUp, navigateTo } = useApp();
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-primary mb-2">Stawika</h1>
          <p className="text-muted-foreground">Your trusted lending partner</p>
        </div>
        <SignUpForm onSignUp={completeSignUp} onLogin={() => navigateTo('login')} />
      </div>
    </div>
  );
}

function EnhancedPinSetup() {
  const { completePinSetup } = useApp();
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <PinSetup onComplete={completePinSetup} />
    </div>
  );
}

function EnhancedLoginScreen() {
  const { login, navigateTo } = useApp();
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-primary mb-2">Stawika</h1>
          <p className="text-muted-foreground">Quick loans, trusted service</p>
        </div>
        <LoginScreen onLogin={login} onSignUp={() => navigateTo('signup')} />
      </div>
    </div>
  );
}

function EnhancedDashboard() {
  const { user, logout, navigateTo } = useApp();
  
  return <Dashboard user={user} onLogout={logout} onKYC={() => navigateTo('kyc')} />;
}

function EnhancedKYCProfile() {
  const { navigateTo, user, setUser } = useApp();
  
  const handleKYCComplete = () => {
    if (user) {
      setUser({ ...user, isVerified: true });
    }
    navigateTo('dashboard');
  };
  
  return <KYCProfile onComplete={handleKYCComplete} onBack={() => navigateTo('dashboard')} />;
}