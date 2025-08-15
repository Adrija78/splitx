import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { 
  Plus, 
  Users, 
  DollarSign, 
  TrendingUp,
  Award,
  ArrowUpRight,
  ArrowDownRight,
  Share,
  Bell,
  Calendar
} from 'lucide-react';

interface DashboardProps {
  onAddExpense: () => void;
  onCreateGroup: () => void;
}

export function Dashboard({ onAddExpense, onCreateGroup }: DashboardProps) {
  const [selectedGroup, setSelectedGroup] = useState('trip-goa');
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Mock data
  const groups = [
    { 
      id: 'trip-goa', 
      name: 'Goa Trip 2024', 
      members: 4, 
      totalExpenses: 15000,
      yourShare: 3750,
      settlements: 'All settled ✅'
    },
    { 
      id: 'roommates', 
      name: 'Apartment Roommates', 
      members: 3, 
      totalExpenses: 12000,
      yourShare: 4200,
      settlements: '₹800 pending'
    },
    { 
      id: 'office-lunch', 
      name: 'Office Lunch Group', 
      members: 6, 
      totalExpenses: 8500,
      yourShare: 1400,
      settlements: 'You owe ₹200'
    }
  ];

  const recentExpenses = [
    { id: 1, description: 'Dinner at Beach Shack', amount: 2400, paidBy: 'You', date: '2024-01-15', category: 'Food' },
    { id: 2, description: 'Uber to Airport', amount: 800, paidBy: 'Raj', date: '2024-01-14', category: 'Transport' },
    { id: 3, description: 'Hotel Booking', amount: 8000, paidBy: 'Priya', date: '2024-01-13', category: 'Accommodation' },
    { id: 4, description: 'Groceries', amount: 1200, paidBy: 'You', date: '2024-01-12', category: 'Food' },
  ];

  const spendingData = [
    { name: 'Food', value: 6000, color: '#6366f1' },
    { name: 'Transport', value: 3000, color: '#10b981' },
    { name: 'Accommodation', value: 4000, color: '#f59e0b' },
    { name: 'Entertainment', value: 2000, color: '#ef4444' }
  ];

  const monthlyData = [
    { month: 'Oct', amount: 8500 },
    { month: 'Nov', amount: 12000 },
    { month: 'Dec', amount: 15000 },
    { month: 'Jan', amount: 18500 }
  ];

  const currentGroup = groups.find(g => g.id === selectedGroup);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Track your group expenses and settlements</p>
        </div>
        <div className="flex space-x-2">
          <Button onClick={onAddExpense} className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
            <Plus className="h-4 w-4 mr-2" />
            Add Expense
          </Button>
          <Button variant="outline" onClick={onCreateGroup}>
            <Users className="h-4 w-4 mr-2" />
            New Group
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Groups</p>
                <p className="text-2xl font-bold text-primary">3</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-2xl font-bold text-accent">₹18,500</p>
              </div>
              <TrendingUp className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-warning/5 to-warning/10 border-warning/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">You Owe</p>
                <p className="text-2xl font-bold text-warning">₹1,000</p>
              </div>
              <ArrowUpRight className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-success/5 to-success/10 border-success/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">You're Owed</p>
                <p className="text-2xl font-bold text-success">₹2,200</p>
              </div>
              <ArrowDownRight className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Groups */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Your Groups
                <Badge className="bg-gradient-to-r from-primary to-accent text-white">
                  {groups.length} Active
                </Badge>
              </CardTitle>
              <CardDescription>Select a group to view details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {groups.map((group) => (
                  <div
                    key={group.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                      selectedGroup === group.id ? 'border-primary bg-primary/5' : 'border-border'
                    }`}
                    onClick={() => setSelectedGroup(group.id)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">{group.name}</h3>
                        <p className="text-sm text-muted-foreground">{group.members} members</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">₹{group.totalExpenses.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Total expenses</p>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Your share: ₹{group.yourShare}</span>
                      <Badge variant={group.settlements.includes('pending') || group.settlements.includes('owe') ? 'destructive' : 'default'}>
                        {group.settlements}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Expenses */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Expenses</CardTitle>
              <CardDescription>Latest expenses from {currentGroup?.name}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentExpenses.map((expense) => (
                  <div key={expense.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center">
                        <DollarSign className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{expense.description}</p>
                        <p className="text-sm text-muted-foreground">
                          Paid by {expense.paidBy} • {expense.date}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{expense.amount}</p>
                      <Badge variant="outline" className="text-xs">
                        {expense.category}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Most Generous Payer */}
          <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-accent" />
                <span>Most Generous Payer</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent/70 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-lg">Priya Sharma</h3>
                <p className="text-sm text-muted-foreground mb-2">Paid ₹12,000 for the group</p>
                <Badge className="bg-gradient-to-r from-accent to-accent/80 text-white">
                  🏆 MVP of the Month
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Spending Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Spending Breakdown</CardTitle>
              <CardDescription>Current month by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-48 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={spendingData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {spendingData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`₹${value}`, 'Amount']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {spendingData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <span className="text-sm font-medium">₹{item.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Settlement Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Settlement Progress</CardTitle>
              <CardDescription>Group payment completion</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Goa Trip 2024</span>
                  <span>100%</span>
                </div>
                <Progress value={100} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Roommates</span>
                  <span>75%</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Office Lunch</span>
                  <span>60%</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Monthly Spending Trends</DialogTitle>
            <DialogDescription>
              Your expense trends over the last 4 months
            </DialogDescription>
          </DialogHeader>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`₹${value}`, 'Amount']} />
                <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}