import React, { useState } from 'react';
import { Navigation } from './components/navigation';
import { HeroSection } from './components/hero-section';
import { HowItWorks } from './components/how-it-works';
import { VendorCarousel } from './components/vendor-carousel';
import { FeaturesSection } from './components/features-section';
import { Footer } from './components/footer';
import { ProductsPage } from './components/products-page';
import { CartCheckout } from './components/cart-checkout';
import { VendorDashboard } from './components/vendor-dashboard';
import { DriverApp } from './components/driver-app';
import { AuthModals } from './components/auth-modals';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState('home');
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Sourdough Bread', price: 8.99, quantity: 1, vendor: 'Artisan Bread Co.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300' },
    { id: 2, name: 'Chocolate Croissant', price: 4.50, quantity: 2, vendor: 'Artisan Bread Co.', image: 'https://images.unsplash.com/photo-1555507036-ab794f4afe18?w=300' }
  ]);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('signin');

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (id, quantity) => {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
    } else {
      setCartItems(prev => prev.map(item => 
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const openAuthModal = (mode = 'signin') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const handleNavigation = (view) => {
    setCurrentView(view);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'products':
        return <ProductsPage onAddToCart={addToCart} />;
      case 'cart':
        return <CartCheckout cartItems={cartItems} onUpdateQuantity={updateCartQuantity} />;
      case 'vendor-dashboard':
        return <VendorDashboard />;
      case 'driver-app':
        return <DriverApp />;
      default:
        return (
          <main>
            <HeroSection />
            <HowItWorks />
            <VendorCarousel />
            <FeaturesSection />
          </main>
        );
    }
  };

  return (
    <div className={`min-h-screen bg-background text-foreground ${isDarkMode ? 'dark' : ''}`}>
      <Navigation 
        cartItems={getCartItemsCount()}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        onNavigate={handleNavigation}
        onSignIn={() => openAuthModal('signin')}
        currentView={currentView}
      />
      
      {renderCurrentView()}
      
      {currentView === 'home' && <Footer />}
      
      <AuthModals 
        isOpen={showAuthModal}
        mode={authMode}
        onClose={() => setShowAuthModal(false)}
        onSwitchMode={setAuthMode}
      />
    </div>
  );
}