import React, { useState } from 'react';
import { MapPin, Clock, DollarSign, Star, TrendingUp, Battery, Wifi, Navigation, Package, CheckCircle, Sun, Moon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export function DriverApp() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-gray-900' : 'bg-background'}`}>
      {/* Mobile Header */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Status Bar */}
            <div className="flex items-center gap-2">
              <div className="text-sm font-medium">9:41</div>
              <div className="flex items-center gap-1">
                <Wifi className="w-3 h-3" />
                <div className="flex gap-0.5">
                  <div className="w-1 h-3 bg-foreground rounded-sm"></div>
                  <div className="w-1 h-3 bg-foreground rounded-sm"></div>
                  <div className="w-1 h-3 bg-muted rounded-sm"></div>
                </div>
                <Battery className="w-4 h-4" />
              </div>
            </div>

            <Button variant="ghost" size="sm" onClick={toggleDarkMode}>
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="summary">Summary</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Driver Status */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src="/placeholder-avatar.jpg" />
                      <AvatarFallback>AJ</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">Alex Johnson</div>
                      <div className="text-sm text-muted-foreground">Driver ID: #QH789</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-yellow-500 mb-1">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-medium">4.9</span>
                    </div>
                    <div className="text-xs text-muted-foreground">234 trips</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Status</span>
                    <Switch checked={isOnline} onCheckedChange={setIsOnline} />
                  </div>
                  <Badge className={isOnline ? 'bg-success text-success-foreground' : 'bg-destructive text-destructive-foreground'}>
                    {isOnline ? 'Online' : 'Offline'}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Today's Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-2xl font-display mb-1">$127</div>
                  <div className="text-xs text-muted-foreground">Today's Earnings</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Package className="w-5 h-5 text-secondary" />
                  </div>
                  <div className="text-2xl font-display mb-1">8</div>
                  <div className="text-xs text-muted-foreground">Deliveries</div>
                </CardContent>
              </Card>
            </div>

            {/* Current Trip */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-primary" />
                  Current Trip
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Order #QH-892</div>
                    <div className="text-sm text-muted-foreground">Artisan Bread Co. → Sarah Chen</div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200">
                    En Route
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>75%</span>
                  </div>
                  <Progress value={75} />
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>8 min away</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>0.6 mi left</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 bg-primary text-primary-foreground">
                    Navigate
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Contact
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-16 flex flex-col items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span className="text-sm">Go to Pickup</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col items-center gap-2">
                <Clock className="w-5 h-5" />
                <span className="text-sm">Break Time</span>
              </Button>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Available Orders</h3>
              <Badge>3 nearby</Badge>
            </div>

            {[
              {
                id: '#QH-893',
                restaurant: 'Sweet Dreams Bakery',
                customer: 'Mike Rodriguez',
                distance: '0.4 mi',
                payment: '$12.50',
                items: '2 items'
              },
              {
                id: '#QH-894',
                restaurant: "Maria's Kitchen",
                customer: 'Emily Davis',
                distance: '0.7 mi',
                payment: '$18.75',
                items: '3 items'
              },
              {
                id: '#QH-895',
                restaurant: 'Bloom & Petals',
                customer: 'John Smith',
                distance: '1.2 mi',
                payment: '$25.00',
                items: '1 item'
              }
            ].map((order) => (
              <Card key={order.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="font-medium">{order.id}</div>
                      <div className="text-sm text-muted-foreground">{order.restaurant}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-medium text-success">{order.payment}</div>
                      <div className="text-xs text-muted-foreground">{order.items}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div className="text-sm text-muted-foreground">
                      To: {order.customer}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {order.distance}
                    </div>
                  </div>

                  <Button className="w-full bg-primary text-primary-foreground">
                    Accept Order
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Daily Summary Tab */}
          <TabsContent value="summary" className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-medium mb-2">Daily Summary</h3>
              <p className="text-sm text-muted-foreground">October 12, 2024</p>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <DollarSign className="w-6 h-6 text-success" />
                  </div>
                  <div className="text-2xl font-display mb-1">$127.50</div>
                  <div className="text-xs text-muted-foreground">Total Earnings</div>
                  <div className="text-xs text-success mt-1 flex items-center justify-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    +12%
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-display mb-1">8</div>
                  <div className="text-xs text-muted-foreground">Trips Completed</div>
                  <div className="text-xs text-success mt-1">100% success rate</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Clock className="w-6 h-6 text-secondary" />
                  </div>
                  <div className="text-2xl font-display mb-1">6.5h</div>
                  <div className="text-xs text-muted-foreground">Hours Online</div>
                  <div className="text-xs text-muted-foreground mt-1">7:30 AM - 2:00 PM</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Star className="w-6 h-6 text-amber-500" />
                  </div>
                  <div className="text-2xl font-display mb-1">4.9</div>
                  <div className="text-xs text-muted-foreground">Avg Rating</div>
                  <div className="text-xs text-success mt-1">7 new ratings</div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>On-Time Deliveries</span>
                    <span>100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Customer Satisfaction</span>
                    <span>98%</span>
                  </div>
                  <Progress value={98} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Acceptance Rate</span>
                    <span>85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Weekly Earnings */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Earnings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { day: 'Monday', earnings: 95.50, trips: 6 },
                    { day: 'Tuesday', earnings: 123.75, trips: 8 },
                    { day: 'Wednesday', earnings: 87.25, trips: 5 },
                    { day: 'Thursday', earnings: 156.00, trips: 10 },
                    { day: 'Friday', earnings: 127.50, trips: 8 },
                    { day: 'Saturday', earnings: 0, trips: 0 },
                    { day: 'Sunday', earnings: 0, trips: 0 }
                  ].map((day) => (
                    <div key={day.day} className="flex items-center justify-between py-2">
                      <div>
                        <div className="font-medium text-sm">{day.day}</div>
                        <div className="text-xs text-muted-foreground">
                          {day.trips > 0 ? `${day.trips} trips` : 'Day off'}
                        </div>
                      </div>
                      <div className="font-mono font-medium">
                        ${day.earnings.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button className="w-full bg-primary text-primary-foreground">
                View Detailed Report
              </Button>
              <Button variant="outline" className="w-full">
                Share Performance
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}