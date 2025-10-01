import React from 'react';
import { Star, Clock, MapPin, X, Check, Info, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

// Pricing Card Component
export function PricingCard({ 
  title, 
  price, 
  period = 'month', 
  features, 
  popular = false,
  buttonText = 'Get Started',
  onSelect 
}: {
  title: string;
  price: number;
  period?: string;
  features: string[];
  popular?: boolean;
  buttonText?: string;
  onSelect?: () => void;
}) {
  return (
    <Card className={`relative overflow-hidden ${popular ? 'border-primary border-2' : ''}`}>
      {popular && (
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-primary to-secondary text-white text-center py-2 text-sm font-medium">
          Most Popular
        </div>
      )}
      
      <CardHeader className={`text-center ${popular ? 'pt-14' : 'pt-6'}`}>
        <CardTitle className="text-xl">{title}</CardTitle>
        <div className="mt-4">
          <span className="text-4xl font-display">${price}</span>
          <span className="text-muted-foreground">/{period}</span>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3">
              <Check className="w-4 h-4 text-success flex-shrink-0" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        
        <Button 
          className={`w-full ${popular ? 'bg-gradient-to-r from-primary to-secondary text-white' : ''}`}
          variant={popular ? 'default' : 'outline'}
          onClick={onSelect}
        >
          {buttonText}
        </Button>
      </CardContent>
    </Card>
  );
}

// Vendor Profile Card Component
export function VendorProfileCard({
  name,
  category,
  image,
  rating,
  reviewCount,
  deliveryTime,
  deliveryFee,
  description,
  isOnline = true,
  isFeatured = false,
  onSelect
}: {
  name: string;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  description: string;
  isOnline?: boolean;
  isFeatured?: boolean;
  onSelect?: () => void;
}) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${
          i < Math.floor(rating) 
            ? 'text-yellow-400 fill-current' 
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer" onClick={onSelect}>
      <CardContent className="p-0">
        {/* Image */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Overlay Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {isFeatured && (
              <Badge className="bg-primary text-primary-foreground text-xs">
                Featured
              </Badge>
            )}
            {isOnline && (
              <Badge className="bg-success text-success-foreground text-xs">
                Online
              </Badge>
            )}
          </div>

          {/* Category Badge */}
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="text-xs">
              {category}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-medium text-lg group-hover:text-primary transition-colors">
              {name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {description}
            </p>
          </div>

          {/* Rating & Reviews */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {renderStars(rating)}
            </div>
            <span className="font-medium text-sm">{rating}</span>
            <span className="text-xs text-muted-foreground">({reviewCount})</span>
          </div>

          {/* Delivery Info */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{deliveryTime}</span>
            </div>
            <div>
              <span className="font-mono">${deliveryFee.toFixed(2)}</span>
              <span className="text-xs text-muted-foreground ml-1">delivery</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Notification Toast Component
export function NotificationToast({
  type = 'info',
  title,
  message,
  onClose,
  action
}: {
  type?: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  onClose?: () => void;
  action?: { label: string; onClick: () => void };
}) {
  const getToastStyles = () => {
    switch (type) {
      case 'success':
        return 'border-success bg-success/5 text-success-foreground';
      case 'error':
        return 'border-destructive bg-destructive/5 text-destructive-foreground';
      case 'warning':
        return 'border-amber-500 bg-amber-500/5 text-amber-900 dark:text-amber-100';
      default:
        return 'border-primary bg-primary/5 text-primary-foreground';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <Check className="w-5 h-5 text-success" />;
      case 'error':
        return <X className="w-5 h-5 text-destructive" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      default:
        return <Info className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className={`max-w-sm p-4 rounded-lg border shadow-lg ${getToastStyles()}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          {getIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-sm">{title}</h4>
          <p className="text-sm text-muted-foreground mt-1">{message}</p>
          
          {action && (
            <Button
              size="sm"
              variant="ghost"
              className="mt-2 p-0 h-auto font-medium text-primary hover:text-primary/80"
              onClick={action.onClick}
            >
              {action.label}
            </Button>
          )}
        </div>
        
        {onClose && (
          <Button
            size="sm"
            variant="ghost"
            className="p-0 h-auto w-5 h-5 text-muted-foreground hover:text-foreground"
            onClick={onClose}
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

// Button Variants
export function ButtonVariants() {
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="font-medium">Primary Buttons</h3>
        <div className="flex flex-wrap gap-3">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Primary
          </Button>
          <Button 
            className="bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/25 transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, #FF5722 0%, #03A9F4 100%)'
            }}
          >
            Gradient
          </Button>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            Outlined
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium">Secondary Buttons</h3>
        <div className="flex flex-wrap gap-3">
          <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Secondary
          </Button>
          <Button variant="ghost" className="text-secondary hover:bg-secondary/10">
            Ghost
          </Button>
          <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
            Outlined
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium">Success & Destructive</h3>
        <div className="flex flex-wrap gap-3">
          <Button className="bg-success text-success-foreground hover:bg-success/90">
            Success
          </Button>
          <Button className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            Destructive
          </Button>
          <Button variant="outline" className="border-success text-success hover:bg-success hover:text-success-foreground">
            Success Outline
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium">Sizes</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" className="bg-primary text-primary-foreground">
            Small
          </Button>
          <Button className="bg-primary text-primary-foreground">
            Default
          </Button>
          <Button size="lg" className="bg-primary text-primary-foreground">
            Large
          </Button>
        </div>
      </div>
    </div>
  );
}

// Design System Showcase
export function DesignSystemShowcase() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      <div>
        <h1 className="text-3xl font-display mb-2">QuickHood Design System</h1>
        <p className="text-muted-foreground">Reusable components with 8-point grid system</p>
      </div>

      {/* Pricing Cards */}
      <section className="space-y-6">
        <h2 className="text-2xl font-medium">Pricing Cards</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <PricingCard
            title="Basic"
            price={29}
            features={[
              'Up to 100 orders/month',
              'Basic analytics',
              'Email support',
              '5% commission rate'
            ]}
          />
          <PricingCard
            title="Professional"
            price={79}
            features={[
              'Up to 500 orders/month',
              'Advanced analytics',
              'Priority support',
              '3% commission rate',
              'Marketing tools'
            ]}
            popular
          />
          <PricingCard
            title="Enterprise"
            price={199}
            features={[
              'Unlimited orders',
              'Custom analytics',
              'Dedicated support',
              '2% commission rate',
              'Advanced marketing',
              'API access'
            ]}
          />
        </div>
      </section>

      {/* Vendor Profile Cards */}
      <section className="space-y-6">
        <h2 className="text-2xl font-medium">Vendor Profile Cards</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <VendorProfileCard
            name="Artisan Bread Co."
            category="Bakery"
            image="https://images.unsplash.com/photo-1742053010919-c4ac0b14dec1?w=400"
            rating={4.9}
            reviewCount={234}
            deliveryTime="25-35 min"
            deliveryFee={3.99}
            description="Fresh sourdough, pastries & artisan coffee"
            isFeatured
            onSelect={() => console.log('Selected Artisan Bread Co.')}
          />
          <VendorProfileCard
            name="Bloom & Petals"
            category="Florist"
            image="https://images.unsplash.com/photo-1645440916000-970598410ddf?w=400"
            rating={4.8}
            reviewCount={156}
            deliveryTime="45-60 min"
            deliveryFee={4.99}
            description="Custom bouquets & seasonal arrangements"
            onSelect={() => console.log('Selected Bloom & Petals')}
          />
        </div>
      </section>

      {/* Notification Toasts */}
      <section className="space-y-6">
        <h2 className="text-2xl font-medium">Notification Toasts</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <NotificationToast
              type="success"
              title="Order Confirmed"
              message="Your order has been successfully placed and will be ready in 25-30 minutes."
              action={{ label: 'Track Order', onClick: () => console.log('Track clicked') }}
            />
            <NotificationToast
              type="error"
              title="Payment Failed"
              message="We couldn't process your payment. Please try again or use a different payment method."
              action={{ label: 'Retry Payment', onClick: () => console.log('Retry clicked') }}
            />
          </div>
          <div className="space-y-4">
            <NotificationToast
              type="warning"
              title="Delivery Delayed"
              message="Your order may be delayed by 10-15 minutes due to high demand."
              onClose={() => console.log('Toast closed')}
            />
            <NotificationToast
              type="info"
              title="New Vendor Available"
              message="Check out the new artisan bakery that just joined in your area!"
              action={{ label: 'Browse Menu', onClick: () => console.log('Browse clicked') }}
            />
          </div>
        </div>
      </section>

      {/* Button Variants */}
      <section className="space-y-6">
        <h2 className="text-2xl font-medium">Button Variants</h2>
        <ButtonVariants />
      </section>
    </div>
  );
}