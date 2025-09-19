import { useState } from 'react';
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
  User,
  FileText,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Wallet
} from 'lucide-react';

interface User {
  id?: string;
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  isVerified?: boolean;
  hasPin?: boolean;
}

interface DashboardProps {
  user?: User | null;
  onLogout?: () => void;
  onKYC?: () => void;
}

export default function EnhancedDashboard({ user, onLogout, onKYC }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for lending platform
  const loanData = {
    availableAmount: 50000,
    creditScore: 720,
    activeLoan: {
      amount: 15000,
      remaining: 8500,
      dueDate: '2024-01-15',
      monthlyPayment: 2500
    },
    loanHistory: [
      { id: 1, amount: 10000, status: 'Paid', date: '2023-12-01' },
      { id: 2, amount: 15000, status: 'Active', date: '2023-11-15' },
      { id: 3, amount: 5000, status: 'Paid', date: '2023-10-20' }
    ],
    recentTransactions: [
      { id: 1, type: 'payment', amount: 2500, date: '2024-01-02', description: 'Loan Payment' },
      { id: 2, type: 'disbursement', amount: 15000, date: '2023-11-15', description: 'Loan Disbursement' },
      { id: 3, type: 'payment', amount: 2500, date: '2023-12-02', description: 'Loan Payment' }
    ]
  };

  const creditScoreColor = loanData.creditScore >= 700 ? 'text-green-600' : 
                          loanData.creditScore >= 600 ? 'text-yellow-600' : 'text-red-600';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Enhanced Navigation */}
      <nav className="w-full bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-3xl font-bold text-primary">Stawika</h1>
              <Badge variant="outline" className="text-accent border-accent">
                Lending Platform
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-medium text-primary">{user?.fullName || 'User'}</p>
                <p className="text-sm text-muted-foreground">{user?.phoneNumber}</p>
              </div>
              <Button onClick={onLogout} variant="outline" size="sm">
                Log Out
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Verification Alert */}
        {!user?.isVerified && (
          <Card className="mb-8 border-orange-200 bg-orange-50">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center space-x-3">
                <AlertCircle className="h-6 w-6 text-accent" />
                <div>
                  <h3 className="font-semibold text-primary">Complete Your Profile</h3>
                  <p className="text-sm text-muted-foreground">
                    Verify your profile to unlock higher loan limits and better rates.
                  </p>
                </div>
              </div>
              <Button onClick={onKYC} className="bg-accent hover:bg-accent/90">
                Complete KYC
              </Button>
            </CardContent>
          </Card>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="loans">My Loans</TabsTrigger>
            <TabsTrigger value="apply">Apply for Loan</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100">Available Credit</p>
                      <p className="text-3xl font-bold">KSh {loanData.availableAmount.toLocaleString()}</p>
                    </div>
                    <Wallet className="h-8 w-8 text-blue-200" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100">Credit Score</p>
                      <p className="text-3xl font-bold">{loanData.creditScore}</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-orange-200" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground">Active Loan</p>
                      <p className="text-2xl font-bold text-primary">
                        KSh {loanData.activeLoan.amount.toLocaleString()}
                      </p>
                    </div>
                    <CreditCard className="h-8 w-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground">Next Payment</p>
                      <p className="text-2xl font-bold text-primary">
                        KSh {loanData.activeLoan.monthlyPayment.toLocaleString()}
                      </p>
                    </div>
                    <Calendar className="h-8 w-8 text-accent" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Loan Progress & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Active Loan Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-accent" />
                    <span>Current Loan Progress</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Paid Amount</span>
                      <span>KSh {(loanData.activeLoan.amount - loanData.activeLoan.remaining).toLocaleString()}</span>
                    </div>
                    <Progress 
                      value={((loanData.activeLoan.amount - loanData.activeLoan.remaining) / loanData.activeLoan.amount) * 100} 
                      className="h-3"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground">Remaining</p>
                      <p className="font-semibold">KSh {loanData.activeLoan.remaining.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Due Date</p>
                      <p className="font-semibold">{loanData.activeLoan.dueDate}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Transactions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-accent" />
                    <span>Recent Activity</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {loanData.recentTransactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                        <div className="flex items-center space-x-3">
                          {transaction.type === 'payment' ? (
                            <ArrowUpRight className="h-4 w-4 text-red-500" />
                          ) : (
                            <ArrowDownRight className="h-4 w-4 text-green-500" />
                          )}
                          <div>
                            <p className="font-medium">{transaction.description}</p>
                            <p className="text-sm text-muted-foreground">{transaction.date}</p>
                          </div>
                        </div>
                        <span className={`font-semibold ${transaction.type === 'payment' ? 'text-red-600' : 'text-green-600'}`}>
                          {transaction.type === 'payment' ? '-' : '+'}KSh {transaction.amount.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Loans Tab */}
          <TabsContent value="loans" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Loan History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {loanData.loanHistory.map((loan) => (
                    <div key={loan.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${loan.status === 'Paid' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                        <div>
                          <p className="font-medium">KSh {loan.amount.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">{loan.date}</p>
                        </div>
                      </div>
                      <Badge variant={loan.status === 'Paid' ? 'default' : 'secondary'}>
                        {loan.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Apply for Loan Tab */}
          <TabsContent value="apply" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Apply for a New Loan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center p-8 border-2 border-dashed border-muted rounded-lg">
                  <DollarSign className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Ready to Apply?</h3>
                  <p className="text-muted-foreground mb-6">
                    Based on your credit history, you qualify for up to KSh {loanData.availableAmount.toLocaleString()}
                  </p>
                  <Button size="lg" className="bg-accent hover:bg-accent/90">
                    Start Application
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="space-y-6">
            <Card>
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
                        {transaction.type === 'payment' ? '-' : '+'}KSh {transaction.amount.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}