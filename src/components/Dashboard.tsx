import EnhancedDashboard from './EnhancedDashboard';

interface User {
  id?: string;
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  isVerified?: boolean;
  hasPin?: boolean;
}

interface DashboardProps {
  userName?: string;
  user?: User | null;
  onLogout?: () => void;
  onKYC?: () => void;
}

export default function Dashboard({ userName = "John Doe", user, onLogout, onKYC }: DashboardProps) {
  return <EnhancedDashboard user={user} onLogout={onLogout} onKYC={onKYC} />;
}