import { useState, createContext, useContext, ReactNode } from 'react';
import ModernSignUpForm from './ModernSignUpForm';
import ModernPinSetup from './ModernPinSetup';
import ModernLoginScreen from './ModernLoginScreen';
import ModernDashboard from './ModernDashboard';
import ModernKYCProfile from './ModernKYCProfile';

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

export default function ModernStawikaApp() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

function AppContent() {
  const { currentScreen } = useApp();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'signup':
        return <ModernSignUpForm />;
      case 'pin-setup':
        return <ModernPinSetup />;
      case 'login':
        return <ModernLoginScreen />;
      case 'dashboard':
        return <ModernDashboard />;
      case 'kyc':
        return <ModernKYCProfile />;
      default:
        return <ModernLoginScreen />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl floating-animation"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl floating-animation" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl floating-animation" style={{ animationDelay: '4s' }}></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10">
        {renderScreen()}
      </div>
    </div>
  );
}