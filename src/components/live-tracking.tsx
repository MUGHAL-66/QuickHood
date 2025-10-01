import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Phone, MessageSquare, Navigation, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface OrderStatus {
  step: number;
  status: 'completed' | 'current' | 'pending';
  title: string;
  description: string;
  timestamp?: string;
}

const orderSteps: OrderStatus[] = [
  {
    step: 1,
    status: 'completed',
    title: 'Order Confirmed',
    description: 'Your order has been received and confirmed',
    timestamp: '2:15 PM'
  },
  {
    step: 2,
    status: 'completed',
    title: 'Preparing',
    description: 'Artisan Bread Co. is preparing your items',
    timestamp: '2:18 PM'
  },
  {
    step: 3,
    status: 'current',
    title: 'Out for Delivery',
    description: 'Your order is on the way',
    timestamp: '2:45 PM'
  },
  {
    step: 4,
    status: 'pending',
    title: 'Delivered',
    description: 'Order delivered to your door',
    timestamp: ''
  }
];

export function LiveTracking() {
  const [estimatedTime, setEstimatedTime] = useState(8);
  const [progress, setProgress] = useState(75);

  useEffect(() => {
    const interval = setInterval(() => {
      setEstimatedTime(prev => Math.max(0, prev - 1));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display mb-2">Order on the way!</h1>
          <p className="text-muted-foreground">Track your order from Artisan Bread Co.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* ETA Card */}
            <Card className="bg-gradient-to-r from-primary to-secondary text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-white/80 mb-1">Estimated arrival</div>
                    <div className="text-3xl font-display">
                      {estimatedTime} min
                    </div>
                    <div className="text-sm text-white/80">3:15 PM - 3:25 PM</div>
                  </div>
                  <div className="text-right">
                    <Navigation className="w-8 h-8 mb-2 animate-pulse" />
                    <div className="text-sm text-white/80">Live tracking</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Mock Map */}
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-muted/50 to-muted relative overflow-hidden">
                  {/* Map Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/20 dark:to-green-950/20">
                    {/* Street Grid */}
                    <svg className="absolute inset-0 w-full h-full opacity-20">
                      <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>

                  {/* Route Path */}
                  <svg className="absolute inset-0 w-full h-full">
                    <path
                      d="M 100 300 Q 200 200 300 250 T 500 200"
                      stroke="#FF5722"
                      strokeWidth="4"
                      strokeDasharray="8,4"
                      fill="none"
                      className="animate-pulse"
                    />
                  </svg>

                  {/* Vendor Location */}
                  <div className="absolute top-16 left-16">
                    <div className="relative">
                      <div className="w-4 h-4 bg-primary rounded-full animate-ping absolute"></div>
                      <div className="w-4 h-4 bg-primary rounded-full relative z-10"></div>
                    </div>
                    <div className="bg-white dark:bg-card px-3 py-1 rounded-lg shadow-lg mt-2 text-sm font-medium border border-border">
                      Artisan Bread Co.
                    </div>
                  </div>

                  {/* Driver Location */}
                  <div className="absolute top-32 left-1/2 transform -translate-x-1/2">
                    <div className="relative">
                      <div className="w-6 h-6 bg-secondary rounded-full animate-bounce"></div>
                      <div className="absolute inset-0 w-6 h-6 bg-secondary rounded-full animate-ping opacity-75"></div>
                    </div>
                    <div className="bg-white dark:bg-card px-3 py-1 rounded-lg shadow-lg mt-2 text-sm font-medium border border-border">
                      Alex - Driver
                    </div>
                  </div>

                  {/* Your Location */}
                  <div className="absolute bottom-16 right-16">
                    <div className="relative">
                      <div className="w-4 h-4 bg-success rounded-full animate-pulse"></div>
                    </div>
                    <div className="bg-white dark:bg-card px-3 py-1 rounded-lg shadow-lg mt-2 text-sm font-medium border border-border">
                      Your Location
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Driver Info */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src="/placeholder-avatar.jpg" />
                      <AvatarFallback>AJ</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">Alex Johnson</div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <span>4.9</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <div key={i} className="w-3 h-3 text-yellow-400">⭐</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Details Sidebar */}
          <div className="space-y-6">
            {/* Order Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Order Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  {orderSteps.map((step) => (
                    <div key={step.step} className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                        step.status === 'completed' 
                          ? 'bg-success text-success-foreground' 
                          : step.status === 'current'
                          ? 'bg-primary text-primary-foreground animate-pulse'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {step.status === 'completed' ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <span className="text-xs font-medium">{step.step}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className={`font-medium ${step.status === 'current' ? 'text-primary' : ''}`}>
                          {step.title}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {step.description}
                        </div>
                        {step.timestamp && (
                          <div className="text-xs text-muted-foreground mt-1">
                            {step.timestamp}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Artisan Sourdough Loaf</span>
                    <span className="font-mono">$8.99</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Chocolate Croissant × 2</span>
                    <span className="font-mono">$9.00</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Delivery Fee</span>
                    <span className="font-mono">$3.99</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Tip</span>
                    <span className="font-mono">$2.00</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-border">
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span className="font-mono">$23.98</span>
                  </div>
                </div>

                <div className="pt-4">
                  <div className="text-sm text-muted-foreground">
                    <div>Order #QH-2024-0892</div>
                    <div>Delivery to: 123 Main St, Apt 2B</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardContent className="p-4 space-y-3">
                <Button variant="outline" className="w-full">
                  Contact Support
                </Button>
                <Button variant="outline" className="w-full">
                  Delivery Instructions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}