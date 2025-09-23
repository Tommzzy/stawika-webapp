import { useState } from 'react';
import { useApp } from './ModernStawikaApp';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  CreditCard,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  User as UserIcon,
  FileText,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Shield,
  Bell,
  Settings,
  LogOut,
  Zap,
  Target,
  Award,
  Activity,
  PlusCircle,
  Eye,
  BarChart3,
  Edit,
  Save
} from 'lucide-react';
import StawikaLogo from './StawikaLogo';
import { Label } from './ui/label';
import { Input } from './ui/input';

// Type Definitions
interface User {
  id?: string;
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  isVerified?: boolean;
  hasPin?: boolean;
}

// Loan Application Component
function LoanApplicationForm({ setLoanData, setActiveTab, user }: { setLoanData: React.Dispatch<React.SetStateAction<any>>, setActiveTab: (tab: string) => void, user: User | null }) {
  const [loanAmount, setLoanAmount] = useState('');
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call for loan disbursement
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const amount = parseFloat(loanAmount);
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid loan amount.");
      setIsLoading(false);
      return;
    }

    // Update parent state
    setLoanData((prevData: any) => {
      const newActiveLoan = {
        ...prevData.activeLoan,
        amount: prevData.activeLoan.amount + amount,
        remaining: prevData.activeLoan.remaining + amount,
      };

      const newTransaction = {
        id: Date.now(),
        type: 'disbursement',
        amount: amount,
        date: new Date().toISOString().split('T')[0],
        description: 'Loan Disbursement',
        status: 'completed'
      };
      
      return {
        ...prevData,
        availableAmount: prevData.availableAmount - amount,
        activeLoan: newActiveLoan,
        recentTransactions: [newTransaction, ...prevData.recentTransactions],
      };
    });

    setIsLoading(false);
    alert(`Loan of KSh ${loanAmount} has been disbursed to ${phoneNumber} successfully!`);
    setLoanAmount('');
    setActiveTab('overview');
  };

  return (
     <Card className="glass-card border-0 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-primary">
          <span>Apply for a New Loan</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        <form onSubmit={handleApply} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="loanAmount" className="text-primary font-semibold">
              Loan Amount (KSh)
            </Label>
            <Input
              id="loanAmount"
              name="loanAmount"
              type="number"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
              placeholder="Enter desired amount"
              required
              className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phoneNumber" className="text-primary font-semibold">
              Phone Number for Disbursement
            </Label>
            <Input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter your M-Pesa number"
              required
              className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
            />
          </div>
          <Button
            type="submit"
            className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-accent to-orange-600 hover:from-orange-600 hover:to-accent shadow-lg glow-effect"
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : 'Apply and Send to M-Pesa'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

// Profile Management Component
function ProfileManagement({ user, setUser }: { user: User | null, setUser: (user: User | null) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (user) {
      setUser({ ...user, ...profileData });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setProfileData({
      fullName: user?.fullName || '',
      email: user?.email || '',
    });
    setIsEditing(false);
  };

  return (
    <Card className="glass-card border-0 shadow-xl">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center space-x-2 text-primary">
            <UserIcon className="h-6 w-6 text-accent" />
            <span>My Profile</span>
          </CardTitle>
          {!isEditing && (
            <Button variant="outline" onClick={() => setIsEditing(true)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-8 space-y-6">
        <div className="space-y-4">
          <div>
            <Label className="text-sm text-muted-foreground">Full Name</Label>
            {isEditing ? (
              <Input name="fullName" value={profileData.fullName} onChange={handleInputChange} className="h-12 text-lg" />
            ) : (
              <p className="text-xl font-semibold text-primary">{user?.fullName}</p>
            )}
          </div>
          <div>
            <Label className="text-sm text-muted-foreground">Phone Number</Label>
            <p className="text-xl font-semibold text-primary">{user?.phoneNumber} (Not editable)</p>
          </div>
          <div>
            <Label className="text-sm text-muted-foreground">Email Address</Label>
            {isEditing ? (
              <Input name="email" value={profileData.email} onChange={handleInputChange} className="h-12 text-lg" />
            ) : (
              <p className="text-xl font-semibold text-primary">{user?.email}</p>
            )}
          </div>
        </div>
        {isEditing && (
          <div className="flex justify-end space-x-4">
            <Button variant="ghost" onClick={handleCancel}>Cancel</Button>
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


// Main Dashboard Component
export default function ModernDashboard() {
  const { user, logout, navigateTo, setUser } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [isLoadingPayment, setIsLoadingPayment] = useState(false);

  // Enhanced mock data for lending platform - now in state
  const [loanData, setLoanData] = useState({
    availableAmount: 75000,
    creditScore: 785,
    creditLimit: 100000,
    activeLoan: {
      amount: 25000,
      remaining: 12500,
      dueDate: '2024-02-15',
      monthlyPayment: 3200,
      interestRate: 8.5,
      nextPaymentDate: '2024-01-15'
    },
    loanHistory: [
      { id: 1, amount: 15000, status: 'Paid', date: '2023-12-01', duration: '6 months' },
      { id: 2, amount: 25000, status: 'Active', date: '2023-11-15', duration: '12 months' },
      { id: 3, amount: 8000, status: 'Paid', date: '2023-10-20', duration: '3 months' }
    ],
    recentTransactions: [
      { id: Date.now() + 1, type: 'payment', amount: 3200, date: '2024-01-02', description: 'Monthly Loan Payment', status: 'completed' },
      { id: Date.now() + 2, type: 'disbursement', amount: 25000, date: '2023-11-15', description: 'Personal Loan Disbursement', status: 'completed' },
      { id: Date.now() + 3, type: 'payment', amount: 3200, date: '2023-12-02', description: 'Monthly Loan Payment', status: 'completed' },
      { id: Date.now() + 4, type: 'fee', amount: 250, date: '2023-11-15', description: 'Processing Fee', status: 'completed' }
    ],
    monthlyStats: {
      totalBorrowed: 48000,
      totalRepaid: 35500,
      onTimePayments: 12,
      creditScoreImprovement: '+45'
    }
  });

  const creditScoreBg = loanData.creditScore >= 750 ? 'from-green-500 to-green-600' :
    loanData.creditScore >= 650 ? 'from-yellow-500 to-yellow-600' : 'from-red-500 to-red-600';
    
  const handleStkPush = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoadingPayment(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));

    const amountPaid = parseFloat(paymentAmount);
    if (isNaN(amountPaid) || amountPaid <= 0) {
      alert("Please enter a valid payment amount.");
      setIsLoadingPayment(false);
      return;
    }

    // Update state to reflect payment
    setLoanData(prevData => {
      const newRemaining = prevData.activeLoan.remaining - amountPaid;
      const newAvailable = prevData.availableAmount + amountPaid;

      const newTransaction = {
        id: Date.now(),
        type: 'payment',
        amount: amountPaid,
        date: new Date().toISOString().split('T')[0],
        description: 'Loan Payment',
        status: 'completed'
      };

      return {
        ...prevData,
        availableAmount: newAvailable,
        activeLoan: {
          ...prevData.activeLoan,
          remaining: newRemaining,
        },
        recentTransactions: [newTransaction, ...prevData.recentTransactions]
      };
    });

    setIsLoadingPayment(false);
    alert(`STK push for KSh ${paymentAmount} initiated successfully!`);
    setPaymentAmount('');
    setActiveTab('overview'); // Go back to overview to see updated stats
  };

  return (
    <div className="min-h-screen">
      {/* Modern Navigation Header */}
      <nav className="glass-effect border-0 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <StawikaLogo size="md" textSize="md" />

              {user?.isVerified && (
                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="hover:bg-white/20">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-white/20">
                <Settings className="w-4 h-4" />
              </Button>
              <div className="flex items-center space-x-3 px-3 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <UserIcon className="w-4 h-4 text-white" />
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-primary">{user?.fullName || 'User'}</p>
                  <p className="text-xs text-muted-foreground">{user?.phoneNumber}</p>
                </div>
              </div>
              <Button onClick={logout} variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Verification Alert */}
        {!user?.isVerified && (
          <Card className="border-0 bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-xl">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <AlertCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Complete Your Verification</h3>
                  <p className="text-orange-100">
                    Unlock higher limits and premium features. Get up to KSh 100,000 instantly!
                  </p>
                </div>
              </div>
              <Button
                onClick={() => navigateTo('kyc')}
                className="bg-white text-orange-600 hover:bg-gray-100 font-semibold"
              >
                Complete KYC
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Main Dashboard Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 h-14 glass-effect border-0">
            <TabsTrigger value="overview" className="text-sm font-medium">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="loans" className="text-sm font-medium">
              <CreditCard className="w-4 h-4 mr-2" />
              My Loans
            </TabsTrigger>
            <TabsTrigger value="apply" className="text-sm font-medium">
              <PlusCircle className="w-4 h-4 mr-2" />
              Apply
            </TabsTrigger>
            <TabsTrigger value="transactions" className="text-sm font-medium">
              <Activity className="w-4 h-4 mr-2" />
              Transactions
            </TabsTrigger>
            <TabsTrigger value="profile" className="text-sm font-medium">
              <UserIcon className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Available Credit */}
              <Card className="border-0 bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm font-medium">Loan Balance</p>
                      <p className="text-3xl font-bold">KSh {loanData.availableAmount.toLocaleString()}</p>
                      <p className="text-blue-200 text-sm">of KSh {loanData.creditLimit.toLocaleString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      <Wallet className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Credit Score */}
              <Card className={`border-0 bg-gradient-to-br ${creditScoreBg} text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/80 text-sm font-medium">Loan Limit</p>
                      <p className="text-3xl font-bold">{loanData.creditScore}</p>
                      <p className="text-white/70 text-sm">Excellent</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Active Loan */}
              <Card className="glass-card border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm font-medium">Active Loan</p>
                      <p className="text-3xl font-bold text-primary">
                        KSh {loanData.activeLoan.amount.toLocaleString()}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {loanData.activeLoan.interestRate}% APR
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center">
                      <CreditCard className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Next Payment */}
              <Card className="glass-card border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm font-medium">Next Payment</p>
                      <p className="text-3xl font-bold text-primary">
                        KSh {loanData.activeLoan.monthlyPayment.toLocaleString()}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        Due {loanData.activeLoan.nextPaymentDate}
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Loan Progress */}
              <Card className="lg:col-span-2 glass-card border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-primary">
                    <Target className="h-5 w-5 text-accent" />
                    <span>Loan Repayment Progress</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Amount Paid</span>
                      <span className="font-semibold">
                        KSh {(loanData.activeLoan.amount - loanData.activeLoan.remaining).toLocaleString()}
                      </span>
                    </div>
                    <Progress
                      value={((loanData.activeLoan.amount - loanData.activeLoan.remaining) / loanData.activeLoan.amount) * 100}
                      className="h-4 bg-gradient-to-r from-accent to-orange-600"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{Math.round(((loanData.activeLoan.amount - loanData.activeLoan.remaining) / loanData.activeLoan.amount) * 100)}% Complete</span>
                      <span>KSh {loanData.activeLoan.remaining.toLocaleString()} remaining</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 pt-4 border-t border-border/50">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{loanData.monthlyStats.onTimePayments}</p>
                      <p className="text-sm text-muted-foreground">On-time Payments</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{loanData.monthlyStats.creditScoreImprovement}</p>
                      <p className="text-sm text-muted-foreground">Credit Score Boost</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="glass-card border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-primary">
                    <Zap className="h-5 w-5 text-accent" />
                    <span>Quick Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start bg-gradient-to-r from-accent to-orange-600 hover:from-orange-600 hover:to-accent text-white shadow-lg" onClick={() => setActiveTab('apply')}>
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Apply for New Loan
                  </Button>

                  <Button variant="outline" className="w-full justify-start border-primary/20 hover:bg-primary/5" onClick={() => setActiveTab('loans')}>
                    <CreditCard className="w-4 h-4 mr-2" />
                    Make Payment
                  </Button>

                  <Button variant="outline" className="w-full justify-start border-primary/20 hover:bg-primary/5">
                    <FileText className="w-4 h-4 mr-2" />
                    Download Statement
                  </Button>

                  <Button variant="outline" className="w-full justify-start border-primary/20 hover:bg-primary/5">
                    <Eye className="w-4 h-4 mr-2" />
                    View Loan Details
                  </Button>
                </CardContent>
              </Card>
            </div>
             {/* Recent Activity */}
             <Card className="glass-card border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <Activity className="h-5 w-5 text-accent" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {loanData.recentTransactions.slice(0, 4).map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-gray-50 to-blue-50 hover:from-blue-50 hover:to-orange-50 transition-all duration-300">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${transaction.type === 'payment' ? 'bg-red-100' :
                          transaction.type === 'disbursement' ? 'bg-green-100' : 'bg-orange-100'
                          }`}>
                          {transaction.type === 'payment' ? (
                            <ArrowUpRight className="h-5 w-5 text-red-600" />
                          ) : transaction.type === 'disbursement' ? (
                            <ArrowDownRight className="h-5 w-5 text-green-600" />
                          ) : (
                            <FileText className="h-5 w-5 text-orange-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-primary">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`font-bold text-lg ${transaction.type === 'payment' ? 'text-red-600' :
                          transaction.type === 'disbursement' ? 'text-green-600' : 'text-orange-600'
                          }`}>
                          {transaction.type === 'payment' || transaction.type === 'fee' ? '-' : '+'}
                          KSh {transaction.amount.toLocaleString()}
                        </span>
                        <p className="text-sm text-muted-foreground">
                          <Badge variant="outline" className="text-xs">
                            {transaction.status}
                          </Badge>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Loans / Payment Tab */}
          <TabsContent value="loans">
            <Card className="glass-card border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <CreditCard className="h-6 w-6 text-accent" />
                  <span>Make a Payment</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleStkPush} className="space-y-6">
                  <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span>Paybill Number:</span>
                      <span className="font-semibold">830685</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Account Number:</span>
                      <span className="font-semibold">{user?.phoneNumber}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="paymentAmount" className="text-primary font-semibold">
                      Amount to Pay (KSh)
                    </Label>
                    <Input
                      id="paymentAmount"
                      name="paymentAmount"
                      type="number"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                      placeholder="Enter amount"
                      required
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-accent to-orange-600 hover:from-orange-600 hover:to-accent shadow-lg glow-effect"
                    disabled={isLoadingPayment}
                  >
                    {isLoadingPayment ? 'Processing...' : 'Pay with STK Push'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Apply for Loan Tab */}
          <TabsContent value="apply">
             <LoanApplicationForm setLoanData={setLoanData} setActiveTab={setActiveTab} user={user} />
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions">
            <Card className="glass-card border-0 shadow-xl">
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {loanData.recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        {transaction.type === 'payment' ? (
                          <ArrowUpRight className="h-5 w-5 text-red-500" />
                        ) : (
                          <ArrowDownRight className="h-5 w-5 text-green-500" />
                        )}
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">{transaction.date}</p>
                        </div>
                      </div>
                      <span className={`font-semibold ${transaction.type === 'payment' ? 'text-red-600' : 'text-green-600'}`}>
                        {transaction.type === 'payment' || transaction.type === 'fee' ? '-' : '+'}
                        KSh {transaction.amount.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <ProfileManagement user={user} setUser={setUser} />
          </TabsContent>
        </Tabs>
      </main>
    </div>

  );
}

