import React, { useState } from 'react';
import { Star, Clock, MapPin, Plus, Minus, Heart, Share, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular: boolean;
  inStock: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Artisan Sourdough Loaf',
    description: 'Fresh-baked daily with our signature 48-hour fermentation process',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1742053010919-c4ac0b14dec1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYmFrZXIlMjBicmVhZCUyMGtpdGNoZW58ZW58MXx8fHwxNzU5MDg1MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Bread',
    popular: true,
    inStock: true
  },
  {
    id: '2',
    name: 'Chocolate Croissant',
    description: 'Buttery, flaky pastry filled with premium Belgian chocolate',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1742053010919-c4ac0b14dec1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYmFrZXIlMjBicmVhZCUyMGtpdGNoZW58ZW58MXx8fHwxNzU5MDg1MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Pastries',
    popular: true,
    inStock: true
  },
  {
    id: '3',
    name: 'Cinnamon Roll',
    description: 'House-made with Ceylon cinnamon and cream cheese glaze',
    price: 5.25,
    image: 'https://images.unsplash.com/photo-1742053010919-c4ac0b14dec1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYmFrZXIlMjBicmVhZCUyMGtpdGNoZW58ZW58MXx8fHwxNzU5MDg1MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Pastries',
    popular: false,
    inStock: true
  },
  {
    id: '4',
    name: 'Espresso Blend Coffee',
    description: 'Single-origin beans from our partner roaster, medium roast',
    price: 3.75,
    image: 'https://images.unsplash.com/photo-1742053010919-c4ac0b14dec1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYmFrZXIlMjBicmVhZCUyMGtpdGNoZW58ZW58MXx8fHwxNzU5MDg1MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Beverages',
    popular: false,
    inStock: false
  }
];

const categories = ['All', 'Bread', 'Pastries', 'Beverages'];

export function VendorDetail() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isFavorite, setIsFavorite] = useState(false);

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const addToCart = (itemId: string) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[itemId] > 1) {
        newCart[itemId]--;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, count) => sum + count, 0);
  };

  const getTotalPrice = () => {
    return Object.entries(cart).reduce((sum, [itemId, count]) => {
      const item = menuItems.find(i => i.id === itemId);
      return sum + (item ? item.price * count : 0);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => setIsFavorite(!isFavorite)}>
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              <Button variant="ghost" size="sm">
                <Share className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Vendor Header */}
        <div className="mb-8">
          <div className="aspect-video rounded-3xl overflow-hidden mb-6">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1742053010919-c4ac0b14dec1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYmFrZXIlMjBicmVhZCUyMGtpdGNoZW58ZW58MXx8fHwxNzU5MDg1MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Artisan Bread Co."
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-display mb-2">Artisan Bread Co.</h1>
                <p className="text-muted-foreground">Fresh sourdough, pastries & artisan coffee</p>
              </div>
              <Badge className="bg-success text-success-foreground">
                Open
              </Badge>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">4.9</span>
                <span className="text-muted-foreground">(234 reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>25-35 min</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>0.8 mi away</span>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="bg-muted/50 rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Delivery: <span className="font-mono">$3.99</span></div>
                  <div className="text-sm text-muted-foreground">Free delivery on orders over $25</div>
                </div>
                <div className="text-right">
                  <div className="font-medium">Est. time: 25-35 min</div>
                  <div className="text-sm text-muted-foreground">Order by 2 PM for same-day</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="space-y-6">
          <h2 className="text-2xl font-display">Menu</h2>

          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full grid-cols-4">
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={selectedCategory} className="mt-6">
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex gap-4 p-4">
                        <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-medium">{item.name}</h3>
                                {item.popular && (
                                  <Badge variant="secondary" className="text-xs">
                                    Popular
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {item.description}
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="font-mono font-medium">
                                ${item.price.toFixed(2)}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              {!item.inStock && (
                                <Badge variant="destructive" className="text-xs">
                                  Out of stock
                                </Badge>
                              )}
                            </div>

                            <div className="flex items-center gap-2">
                              {cart[item.id] ? (
                                <div className="flex items-center gap-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => removeFromCart(item.id)}
                                    className="w-8 h-8 p-0"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </Button>
                                  <span className="w-8 text-center font-medium">
                                    {cart[item.id]}
                                  </span>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => addToCart(item.id)}
                                    className="w-8 h-8 p-0"
                                    disabled={!item.inStock}
                                  >
                                    <Plus className="w-3 h-3" />
                                  </Button>
                                </div>
                              ) : (
                                <Button
                                  size="sm"
                                  onClick={() => addToCart(item.id)}
                                  disabled={!item.inStock}
                                  className="bg-primary text-primary-foreground"
                                >
                                  <Plus className="w-3 h-3 mr-1" />
                                  Add
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Floating Cart */}
      {getTotalItems() > 0 && (
        <div className="fixed bottom-6 left-4 right-4 z-50">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-primary text-primary-foreground shadow-2xl">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">
                      {getTotalItems()} item{getTotalItems() !== 1 ? 's' : ''} in cart
                    </div>
                    <div className="text-sm text-primary-foreground/80">
                      Total: <span className="font-mono">${getTotalPrice().toFixed(2)}</span>
                    </div>
                  </div>
                  <Button 
                    className="bg-white text-primary hover:bg-white/90"
                  >
                    View Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}