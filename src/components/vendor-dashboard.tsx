import React, { useState } from 'react';
import { BarChart3, Package, DollarSign, Clock, Star, Plus, Edit, MoreVertical, TrendingUp, Users, Eye, Megaphone, Calendar, Filter, Home, ShoppingBag, CreditCard, Settings, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Switch } from './ui/switch';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const salesData = [
  { day: 'Mon', sales: 450, orders: 12 },
  { day: 'Tue', sales: 680, orders: 18 },
  { day: 'Wed', sales: 890, orders: 24 },
  { day: 'Thu', sales: 720, orders: 19 },
  { day: 'Fri', sales: 1200, orders: 32 },
  { day: 'Sat', sales: 1450, orders: 38 },
  { day: 'Sun', sales: 980, orders: 26 }
];

const recentOrders = [
  {
    id: '#QH-892',
    customer: 'Sarah Chen',
    items: 'Sourdough Loaf, 2x Croissants',
    total: 17.99,
    status: 'preparing',
    time: '10 min ago'
  },
  {
    id: '#QH-891',
    customer: 'Mike Johnson',
    items: 'Cinnamon Roll, Coffee',
    total: 9.00,
    status: 'ready',
    time: '15 min ago'
  },
  {
    id: '#QH-890',
    customer: 'Emily Davis',
    items: 'Artisan Bread Bundle',
    total: 24.50,
    status: 'delivered',
    time: '1 hour ago'
  }
];

const menuItems = [
  {
    id: '1',
    name: 'Artisan Sourdough Loaf',
    price: 8.99,
    stock: 12,
    sales: 45,
    status: 'active'
  },
  {
    id: '2',
    name: 'Chocolate Croissant',
    price: 4.50,
    stock: 8,
    sales: 32,
    status: 'active'
  },
  {
    id: '3',
    name: 'Cinnamon Roll',
    price: 5.25,
    stock: 0,
    sales: 18,
    status: 'out_of_stock'
  }
];

export function VendorDashboard() {
  const [isOnline, setIsOnline] = useState(true);
  const [showPromoModal, setShowPromoModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'preparing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200';
      case 'ready': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200';
      case 'delivered': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200';
    }
  };

  const PromoModal = () => (
    showPromoModal && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-background rounded-xl max-w-md w-full p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-display">Create Promotion</h3>
            <Button variant="ghost" size="sm" onClick={() => setShowPromoModal(false)}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Promotion Title</label>
              <input 
                type="text" 
                placeholder="Weekend Special"
                className="w-full mt-1 px-3 py-2 border border-border rounded-lg bg-input-background"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium">Description</label>
              <textarea 
                placeholder="Get 20% off all pastries this weekend!"
                className="w-full mt-1 px-3 py-2 border border-border rounded-lg bg-input-background h-20 resize-none"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium">Discount %</label>
                <input 
                  type="number" 
                  placeholder="20"
                  className="w-full mt-1 px-3 py-2 border border-border rounded-lg bg-input-background"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Valid Until</label>
                <input 
                  type="date"
                  className="w-full mt-1 px-3 py-2 border border-border rounded-lg bg-input-background"
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowPromoModal(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-primary text-primary-foreground"
                onClick={() => {
                  setShowPromoModal(false);
                  // Handle promo creation
                }}
              >
                Create Promo
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-card border-r border-border min-h-screen">
          <div className="p-6">
            <h2 className="font-display text-lg">Vendor Dashboard</h2>
          </div>
          <nav className="px-4 space-y-2">
            <Button
              variant={activeTab === 'overview' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('overview')}
            >
              <Home className="w-4 h-4 mr-3" />
              Overview
            </Button>
            <Button
              variant={activeTab === 'orders' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('orders')}
            >
              <Package className="w-4 h-4 mr-3" />
              Orders
            </Button>
            <Button
              variant={activeTab === 'menu' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('menu')}
            >
              <ShoppingBag className="w-4 h-4 mr-3" />
              Products
            </Button>
            <Button
              variant={activeTab === 'payouts' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('payouts')}
            >
              <CreditCard className="w-4 h-4 mr-3" />
              Payouts & Earnings
            </Button>
            <Button
              variant={activeTab === 'analytics' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('analytics')}
            >
              <BarChart3 className="w-4 h-4 mr-3" />
              Analytics
            </Button>
            <Button
              variant={activeTab === 'settings' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('settings')}
            >
              <Settings className="w-4 h-4 mr-3" />
              Settings
            </Button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Artisan Bread Co.</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Store Status</span>
              <Switch checked={isOnline} onCheckedChange={setIsOnline} />
              <Badge className={isOnline ? 'bg-success text-success-foreground' : 'bg-destructive text-destructive-foreground'}>
                {isOnline ? 'Online' : 'Offline'}
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={() => setShowPromoModal(true)}
              >
                <Megaphone className="w-4 h-4 mr-2" />
                Send Promo
              </Button>
              <Button className="bg-primary text-primary-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today's Sales</p>
                  <p className="text-2xl font-display">$1,248</p>
                  <p className="text-xs text-success flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +12% from yesterday
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Orders Today</p>
                  <p className="text-2xl font-display">32</p>
                  <p className="text-xs text-success flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +8% from yesterday
                  </p>
                </div>
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Order Time</p>
                  <p className="text-2xl font-display">18min</p>
                  <p className="text-xs text-success flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    2min faster
                  </p>
                </div>
                <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Customer Rating</p>
                  <p className="text-2xl font-display">4.9</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Based on 234 reviews
                  </p>
                </div>
                <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-amber-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Today's Revenue</p>
                      <p className="text-2xl font-display">$347</p>
                    </div>
                    <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-success" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Orders Today</p>
                      <p className="text-2xl font-display">23</p>
                    </div>
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Package className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Rating</p>
                      <p className="text-2xl font-display">4.9</p>
                    </div>
                    <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                      <Star className="w-6 h-6 text-amber-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Completion Rate</p>
                      <p className="text-2xl font-display">98%</p>
                    </div>
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-secondary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Revenue Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#FF5722" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'payouts' && (
          <div className="space-y-6">
            {/* Payouts Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-display">Payouts & Earnings</h2>
                <p className="text-muted-foreground">Track your earnings and payout history</p>
              </div>
              <div className="flex items-center gap-3">
                <select className="px-3 py-2 border border-border rounded-lg bg-input-background">
                  <option>Last 30 days</option>
                  <option>Last 7 days</option>
                  <option>This month</option>
                </select>
              </div>
            </div>

            {/* Earnings Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Earnings</p>
                      <p className="text-2xl font-display">$2,847</p>
                      <p className="text-xs text-success">+12% from last month</p>
                    </div>
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Pending Payout</p>
                      <p className="text-2xl font-display">$347</p>
                      <p className="text-xs text-muted-foreground">Available Friday</p>
                    </div>
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-secondary" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">This Week</p>
                      <p className="text-2xl font-display">$523</p>
                      <p className="text-xs text-success">+8% vs last week</p>
                    </div>
                    <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-success" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Weekly Earnings Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Earnings</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="sales" stroke="#FF5722" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Payout History */}
            <Card>
              <CardHeader>
                <CardTitle>Payout History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { date: '2024-01-15', amount: '$1,247.50', status: 'completed', method: 'Bank Transfer' },
                    { date: '2024-01-08', amount: '$987.25', status: 'completed', method: 'Bank Transfer' },
                    { date: '2024-01-01', amount: '$1,156.75', status: 'completed', method: 'Bank Transfer' },
                    { date: '2023-12-25', amount: '$834.00', status: 'completed', method: 'Bank Transfer' }
                  ].map((payout, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div>
                        <p className="font-medium">{payout.amount}</p>
                        <p className="text-sm text-muted-foreground">{payout.date} • {payout.method}</p>
                      </div>
                      <Badge className="bg-success text-success-foreground">
                        {payout.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {(activeTab === 'orders' || activeTab === 'menu' || activeTab === 'analytics' || activeTab === 'settings') && (
          <Tabs defaultValue={activeTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="orders" onClick={() => setActiveTab('orders')}>Orders</TabsTrigger>
              <TabsTrigger value="menu" onClick={() => setActiveTab('menu')}>Menu</TabsTrigger>
              <TabsTrigger value="analytics" onClick={() => setActiveTab('analytics')}>Analytics</TabsTrigger>
              <TabsTrigger value="settings" onClick={() => setActiveTab('settings')}>Settings</TabsTrigger>
            </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6" style={{ display: activeTab === 'orders' ? 'block' : 'none' }}>
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border border-border rounded-xl">
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="font-medium">{order.id}</div>
                          <div className="text-sm text-muted-foreground">{order.customer}</div>
                        </div>
                        <div>
                          <div className="text-sm">{order.items}</div>
                          <div className="text-xs text-muted-foreground">{order.time}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-mono font-medium">${order.total.toFixed(2)}</div>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Menu Tab */}
          <TabsContent value="menu" className="space-y-6" style={{ display: activeTab === 'menu' ? 'block' : 'none' }}>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-medium">Menu Items</h3>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add New Item
              </Button>
            </div>

            <div className="grid gap-4">
              {menuItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-muted rounded-xl"></div>
                        <div>
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            ${item.price.toFixed(2)} • {item.sales} sold this week
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">Stock</div>
                          <div className={`font-medium ${item.stock === 0 ? 'text-destructive' : ''}`}>
                            {item.stock}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6" style={{ display: activeTab === 'analytics' ? 'block' : 'none' }}>
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Sales</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="sales" fill="#FF5722" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Order Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="orders" stroke="#03A9F4" strokeWidth={3} dot={{ fill: '#03A9F4' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Customer Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Repeat Customers</span>
                      <span>68%</span>
                    </div>
                    <Progress value={68} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>New Customers</span>
                      <span>32%</span>
                    </div>
                    <Progress value={32} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    Popular Items
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Sourdough Loaf</span>
                    <span className="text-sm font-medium">45 sales</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Chocolate Croissant</span>
                    <span className="text-sm font-medium">32 sales</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Cinnamon Roll</span>
                    <span className="text-sm font-medium">18 sales</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Order Accuracy</span>
                      <span>98%</span>
                    </div>
                    <Progress value={98} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>On-Time Delivery</span>
                      <span>95%</span>
                    </div>
                    <Progress value={95} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Payouts Tab */}
          <TabsContent value="payouts" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-medium">Payouts & Earnings</h3>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Last 30 days
                </Button>
              </div>
            </div>

            {/* Earnings Overview */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">This Month</p>
                      <p className="text-2xl font-display">$3,247</p>
                      <p className="text-xs text-success flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3" />
                        +18% from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-success" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Pending</p>
                      <p className="text-2xl font-display">$892</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Next payout: Oct 15
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-amber-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Commission Rate</p>
                      <p className="text-2xl font-display">12%</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Premium vendor rate
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Earnings Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Earnings Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#8BC34A" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Recent Payouts */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Payouts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { date: 'Oct 1, 2024', amount: 1247.83, status: 'Completed', method: 'Bank Transfer' },
                    { date: 'Sep 15, 2024', amount: 1156.92, status: 'Completed', method: 'Bank Transfer' },
                    { date: 'Sep 1, 2024', amount: 1089.45, status: 'Completed', method: 'Bank Transfer' }
                  ].map((payout, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-xl">
                      <div>
                        <div className="font-medium">{payout.date}</div>
                        <div className="text-sm text-muted-foreground">{payout.method}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono font-medium">${payout.amount.toFixed(2)}</div>
                        <div className="text-sm text-success">{payout.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6" style={{ display: activeTab === 'settings' ? 'block' : 'none' }}>
            <Card>
              <CardHeader>
                <CardTitle>Store Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Operating Hours</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Monday - Friday</span>
                        <span className="text-sm">7:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Saturday</span>
                        <span className="text-sm">8:00 AM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Sunday</span>
                        <span className="text-sm">9:00 AM - 4:00 PM</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Edit Hours</Button>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Notifications</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">New Orders</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Low Stock Alerts</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Customer Reviews</span>
                        <Switch />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          </Tabs>
        )}
          </div>
        </div>
      </div>
      
      <PromoModal />
    </div>
  );
}