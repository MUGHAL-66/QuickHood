import React, { useState } from 'react';
import { Search, MapPin, User, ShoppingCart, Menu, X, Sun, Moon } from 'lucide-react';
import { Logo } from './logo';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

interface NavigationProps {
  cartItems?: number;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  className?: string;
  onNavigate?: (view: string) => void;
  onSignIn?: () => void;
  currentView?: string;
}

export function Navigation({ cartItems = 0, isDarkMode = false, onToggleDarkMode, className = '', onNavigate, onSignIn, currentView = 'home' }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className={`bg-background/95 backdrop-blur-lg border-b border-border sticky top-0 z-50 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo size="md" theme={isDarkMode ? 'dark' : 'light'} />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              <Button 
                variant="ghost" 
                size="sm" 
                className={`text-muted-foreground hover:text-foreground ${currentView === 'home' ? 'text-primary' : ''}`}
                onClick={() => onNavigate?.('home')}
              >
                Home
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className={`text-muted-foreground hover:text-foreground ${currentView === 'products' ? 'text-primary' : ''}`}
                onClick={() => onNavigate?.('products')}
              >
                Products
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className={`text-muted-foreground hover:text-foreground ${currentView === 'vendor-dashboard' ? 'text-primary' : ''}`}
                onClick={() => onNavigate?.('vendor-dashboard')}
              >
                Vendor
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className={`text-muted-foreground hover:text-foreground ${currentView === 'driver-app' ? 'text-primary' : ''}`}
                onClick={() => onNavigate?.('driver-app')}
              >
                Driver
              </Button>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onToggleDarkMode}
              className="text-muted-foreground hover:text-foreground"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>

            <Button 
              variant="ghost" 
              size="sm" 
              className="text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all duration-200"
              onClick={onSignIn}
            >
              <User className="w-4 h-4 mr-2" />
              Sign In
            </Button>

            <Button 
              variant="ghost" 
              size="sm" 
              className="relative text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all duration-200"
              onClick={() => onNavigate?.('cart')}
            >
              <ShoppingCart className="w-4 h-4" />
              {cartItems > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full p-0 flex items-center justify-center text-xs bg-primary"
                >
                  {cartItems}
                </Badge>
              )}
            </Button>

            <Button 
              className="bg-gradient-to-r from-primary to-secondary text-white border-0 hover:shadow-lg hover:shadow-primary/25 transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #FF5722 0%, #03A9F4 100%)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #E64A19 0%, #0288D1 100%)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #FF5722 0%, #03A9F4 100%)';
              }}
              onClick={() => onNavigate?.('products')}
            >
              Order Now
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-muted-foreground hover:text-foreground"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-lg">
          <div className="px-4 pt-4 pb-6 space-y-4">
            {/* Mobile Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder="Search for bakeries, florists, or dishes..."
                className="pl-10 bg-input-background border-0"
              />
            </div>

            {/* Mobile Actions */}
            <div className="flex flex-col space-y-2">
              <Button 
                variant="ghost" 
                className="justify-start text-muted-foreground hover:text-foreground"
                onClick={() => { onNavigate?.('home'); setIsMobileMenuOpen(false); }}
              >
                Home
              </Button>
              
              <Button 
                variant="ghost" 
                className="justify-start text-muted-foreground hover:text-foreground"
                onClick={() => { onNavigate?.('products'); setIsMobileMenuOpen(false); }}
              >
                Products
              </Button>
              
              <Button 
                variant="ghost" 
                className="justify-start text-muted-foreground hover:text-foreground"
                onClick={() => { onSignIn?.(); setIsMobileMenuOpen(false); }}
              >
                <User className="w-4 h-4 mr-3" />
                Sign In
              </Button>
              
              <Button 
                variant="ghost" 
                className="justify-start relative text-muted-foreground hover:text-foreground"
                onClick={() => { onNavigate?.('cart'); setIsMobileMenuOpen(false); }}
              >
                <ShoppingCart className="w-4 h-4 mr-3" />
                Cart
                {cartItems > 0 && (
                  <Badge variant="destructive" className="ml-auto bg-primary">
                    {cartItems}
                  </Badge>
                )}
              </Button>

              <Button 
                variant="ghost" 
                className="justify-start text-muted-foreground hover:text-foreground"
                onClick={onToggleDarkMode}
              >
                {isDarkMode ? <Sun className="w-4 h-4 mr-3" /> : <Moon className="w-4 h-4 mr-3" />}
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
              </Button>
            </div>

            <Button 
              className="w-full bg-gradient-to-r from-primary to-secondary text-white border-0 hover:shadow-lg hover:shadow-primary/25 transition-all duration-200 mt-4"
              style={{
                background: 'linear-gradient(135deg, #FF5722 0%, #03A9F4 100%)'
              }}
              onClick={() => { onNavigate?.('products'); setIsMobileMenuOpen(false); }}
            >
              Order Now
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}