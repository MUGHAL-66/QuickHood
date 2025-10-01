import React from 'react';
import { Search, ShoppingCart, Truck } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Browse & Discover',
    description: 'Find local artisans, bakers, and home cooks in your neighborhood. Browse menus and read reviews from fellow food lovers.',
    color: 'text-primary'
  },
  {
    icon: ShoppingCart,
    step: '02', 
    title: 'Order & Customize',
    description: 'Add items to your cart, customize your order, and choose your delivery time. Secure checkout with multiple payment options.',
    color: 'text-secondary'
  },
  {
    icon: Truck,
    step: '03',
    title: 'Track & Enjoy',
    description: 'Follow your order in real-time from kitchen to doorstep. Get fresh, authentic local flavors delivered the same day.',
    color: 'text-success'
  }
];

export function HowItWorks() {
  return (
    <div className="py-20 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-secondary blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-display mb-6">
            How QuickHood Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From discovery to delivery, we've made it simple to connect with local food artisans 
            and get fresh, authentic flavors delivered to your door.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <Card 
              key={index}
              className="group relative border-0 bg-card/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              {/* Step connector line - hidden on mobile */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8 w-6 lg:w-8 h-0.5 bg-gradient-to-r from-muted to-muted/50 transform -translate-y-1/2 z-10">
                  <div className="absolute right-0 top-1/2 w-2 h-2 bg-muted rounded-full transform -translate-y-1/2 translate-x-1"></div>
                </div>
              )}

              <CardContent className="p-8 text-center space-y-6 relative">
                {/* Step number */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center">
                  <span className="text-sm font-display text-muted-foreground">{step.step}</span>
                </div>

                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-background to-muted/30 group-hover:scale-110 transition-transform duration-300">
                  <step.icon className={`w-10 h-10 ${step.color}`} />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-medium group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
              <span>500+ Local Vendors</span>
            </div>
            <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <span>Same-Day Delivery</span>
            </div>
            <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
              <span>Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}