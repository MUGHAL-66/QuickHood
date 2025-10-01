import React from 'react';
import { Star, Clock, ChefHat, Flower, Cake } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Vendor {
  id: string;
  name: string;
  category: 'bakery' | 'florist' | 'home-cook';
  image: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: string;
  description: string;
  isOnline: boolean;
  featured: boolean;
}

const vendors: Vendor[] = [
  {
    id: '1',
    name: 'Artisan Bread Co.',
    category: 'bakery',
    image: 'https://images.unsplash.com/photo-1742053010919-c4ac0b14dec1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYmFrZXIlMjBicmVhZCUyMGtpdGNoZW58ZW58MXx8fHwxNzU5MDg1MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.9,
    deliveryTime: '25-35 min',
    deliveryFee: '$3.99',
    description: 'Fresh sourdough, pastries & artisan coffee',
    isOnline: true,
    featured: true
  },
  {
    id: '2',
    name: 'Bloom & Petals',
    category: 'florist',
    image: 'https://images.unsplash.com/photo-1645440916000-970598410ddf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGZsb3dlcnMlMjBmbG9yaXN0JTIwYm91cXVldHxlbnwxfHx8fDE3NTkwODUxNTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.8,
    deliveryTime: '45-60 min',
    deliveryFee: '$4.99',
    description: 'Custom bouquets & seasonal arrangements',
    isOnline: true,
    featured: true
  },
  {
    id: '3',
    name: "Maria's Kitchen",
    category: 'home-cook',
    image: 'https://images.unsplash.com/photo-1758523420327-98445895114c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwY29vayUyMGtpdGNoZW4lMjBtZWFsJTIwcHJlcHxlbnwxfHx8fDE3NTkwODUxNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.7,
    deliveryTime: '30-45 min',
    deliveryFee: '$2.99',
    description: 'Authentic homemade Mexican cuisine',
    isOnline: true,
    featured: false
  },
  {
    id: '4',
    name: 'Sweet Dreams Bakery',
    category: 'bakery',
    image: 'https://images.unsplash.com/photo-1742053010919-c4ac0b14dec1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYmFrZXIlMjBicmVhZCUyMGtpdGNoZW58ZW58MXx8fHwxNzU5MDg1MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.6,
    deliveryTime: '20-30 min',
    deliveryFee: '$3.49',
    description: 'Custom cakes & gourmet cupcakes',
    isOnline: true,
    featured: false
  }
];

const categoryIcons = {
  bakery: ChefHat,
  florist: Flower,
  'home-cook': Cake
};

const categoryColors = {
  bakery: 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-200',
  florist: 'bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-200',
  'home-cook': 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200'
};

export function VendorCarousel() {
  return (
    <div className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-display mb-4">
            Top Local Vendors
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover talented artisans, bakers, and home cooks in your neighborhood. 
            Each vendor is carefully vetted for quality and freshness.
          </p>
        </div>

        {/* Vendor Grid - Desktop 3 cards, Mobile 1 card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vendors.map((vendor) => {
            const Icon = categoryIcons[vendor.category];
            
            return (
              <Card 
                key={vendor.id} 
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-card via-card to-card/50 overflow-hidden"
                style={{
                  background: 'linear-gradient(145deg, var(--color-card) 0%, rgba(255, 87, 34, 0.02) 50%, rgba(3, 169, 244, 0.02) 100%)'
                }}
              >
                <CardContent className="p-0">
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <ImageWithFallback
                      src={vendor.image}
                      alt={vendor.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Overlay Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {vendor.featured && (
                        <Badge className="bg-primary text-primary-foreground text-xs">
                          Featured
                        </Badge>
                      )}
                      {vendor.isOnline && (
                        <Badge className="bg-success text-success-foreground text-xs">
                          Online
                        </Badge>
                      )}
                    </div>

                    {/* Category Icon */}
                    <div className="absolute top-3 right-3">
                      <div className={`p-2 rounded-full ${categoryColors[vendor.category]}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="font-medium text-lg group-hover:text-primary transition-colors">
                        {vendor.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {vendor.description}
                      </p>
                    </div>

                    {/* Rating & Time */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{vendor.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{vendor.deliveryTime}</span>
                      </div>
                    </div>

                    {/* Delivery Fee & CTA */}
                    <div className="flex items-center justify-between pt-2 border-t border-border/50">
                      <div className="text-sm">
                        <span className="font-mono text-muted-foreground">{vendor.deliveryFee}</span>
                        <span className="text-xs text-muted-foreground ml-1">delivery</span>
                      </div>
                      <Button 
                        size="sm" 
                        className="bg-gradient-to-r from-primary to-secondary text-white border-0 hover:shadow-lg transition-all duration-200"
                      >
                        Order
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
          >
            View All Vendors
          </Button>
        </div>
      </div>
    </div>
  );
}