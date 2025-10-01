import React from 'react';
import { Search, MapPin, ArrowRight, Clock, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary"
        style={{
          background: 'linear-gradient(135deg, #FF5722 0%, #FF7043 50%, #03A9F4 100%)'
        }}
      />
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="hero-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="white" opacity="0.5"/>
              <circle cx="12" cy="8" r="1" fill="white" opacity="0.3"/>
              <circle cx="6" cy="14" r="1" fill="white" opacity="0.4"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-pattern)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 flex items-center min-h-screen">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                <Clock className="w-3 h-3 mr-1" />
                Same-day delivery
              </Badge>
              
              <h1 className="text-5xl lg:text-6xl font-display leading-tight">
                Local flavors
                <br />
                <span className="text-white/90">delivered fresh</span>
              </h1>
              
              <p className="text-xl text-white/80 leading-relaxed max-w-lg">
                Discover artisan bakers, local florists, and talented home cooks in your neighborhood. 
                Fresh, authentic, and delivered the same day.
              </p>
            </div>

            {/* Search Bar */}
            <div className="bg-white rounded-2xl p-2 shadow-2xl max-w-md">
              <div className="flex items-center space-x-2">
                <div className="flex-1 relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Enter your address"
                    className="pl-10 border-0 bg-transparent focus:ring-0 text-foreground"
                  />
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-white px-6 rounded-xl">
                  <Search className="w-4 h-4 mr-2" />
                  Find Food
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 text-white/90">
              <div className="text-center">
                <div className="text-2xl font-display">500+</div>
                <div className="text-sm">Local vendors</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-display">4.9</div>
                <div className="text-sm flex items-center">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  Rating
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-display">30min</div>
                <div className="text-sm">Avg delivery</div>
              </div>
            </div>
          </div>

          {/* Right Content - Featured Items */}
          <div className="space-y-6">
            {/* Featured Vendor Card */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <Badge className="bg-success text-success-foreground">
                  Online now
                </Badge>
                <div className="flex items-center text-white/90">
                  <Star className="w-4 h-4 mr-1 fill-current" />
                  4.8
                </div>
              </div>
              
              <div className="aspect-video rounded-2xl overflow-hidden mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1742053010919-c4ac0b14dec1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYmFrZXIlMjBicmVhZCUyMGtpdGNoZW58ZW58MXx8fHwxNzU5MDg1MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Artisan Bread Co."
                  className="w-full h-full object-cover"
                />
              </div>
              
              <h3 className="text-xl font-medium text-white mb-2">Artisan Bread Co.</h3>
              <p className="text-white/70 text-sm mb-4">Fresh sourdough, pastries & coffee</p>
              
              <div className="flex items-center justify-between">
                <div className="text-white/90">
                  <span className="font-mono text-sm">$3.99</span>
                  <span className="text-xs ml-1">delivery</span>
                </div>
                <Button 
                  size="sm" 
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Order Now
                  <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>

            {/* Quick Categories */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 text-center border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
                <div className="text-2xl mb-2">🥖</div>
                <div className="text-white text-sm font-medium">Bakeries</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 text-center border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
                <div className="text-2xl mb-2">🌸</div>
                <div className="text-white text-sm font-medium">Flowers</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 text-center border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
                <div className="text-2xl mb-2">🍲</div>
                <div className="text-white text-sm font-medium">Home Cooks</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16">
          <path 
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
            opacity=".25" 
            fill="currentColor"
            className="text-background"
          />
          <path 
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" 
            opacity=".5" 
            fill="currentColor"
            className="text-background"
          />
          <path 
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" 
            fill="currentColor"
            className="text-background"
          />
        </svg>
      </div>
    </div>
  );
}