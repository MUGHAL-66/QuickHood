import React from 'react';
import { Clock, Shield, MapPin, Star, Truck, Heart } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const features = [
  {
    icon: Clock,
    title: 'Same-Day Delivery',
    description: 'Order by 2 PM and get your fresh items delivered the same day. Perfect for last-minute needs.',
    color: 'text-primary'
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description: 'Every vendor is verified and rated by our community. 100% satisfaction guarantee or your money back.',
    color: 'text-secondary'
  },
  {
    icon: MapPin,
    title: 'Hyper-Local Focus',
    description: 'Support local artisans and businesses in your neighborhood. Fresh ingredients, authentic flavors.',
    color: 'text-success'
  },
  {
    icon: Star,
    title: 'Premium Curation',
    description: 'Hand-picked vendors who meet our high standards for quality, freshness, and customer service.',
    color: 'text-amber-500'
  },
  {
    icon: Truck,
    title: 'Real-Time Tracking',
    description: 'Follow your order from kitchen to doorstep with live GPS tracking and ETA updates.',
    color: 'text-blue-500'
  },
  {
    icon: Heart,
    title: 'Community Driven',
    description: 'Built by food lovers, for food lovers. Join a community that celebrates local culinary talent.',
    color: 'text-rose-500'
  }
];

export function FeaturesSection() {
  return (
    <div className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-display mb-6">
            Why Choose QuickHood?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're more than just a delivery platform. We're a community connecting you with 
            passionate local artisans who craft exceptional food, flowers, and experiences 
            right in your neighborhood.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="group hover:shadow-2xl transition-all duration-300 border-0 bg-card/80 backdrop-blur-sm overflow-hidden"
            >
              <CardContent className="p-8 text-center space-y-4">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-background to-muted/50 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-medium group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 p-6 bg-gradient-to-r from-primary to-secondary rounded-3xl text-white">
            <div className="flex -space-x-2">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-xl">👨‍🍳</span>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-xl">🌸</span>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-xl">🥖</span>
              </div>
            </div>
            <div className="text-left">
              <div className="font-medium">Join 10,000+ happy customers</div>
              <div className="text-white/80 text-sm">Experience local flavors today</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}