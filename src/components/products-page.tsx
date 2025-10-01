import React, { useState } from 'react';
import { Star, Filter, Search, Grid, List, Plus, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  vendor: string;
  category: string;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  prepTime: string;
  isAvailable: boolean;
  tags: string[];
}

interface ProductsPageProps {
  onAddToCart: (product: Product) => void;
}

export function ProductsPage({ onAddToCart }: ProductsPageProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const products: Product[] = [
    {
      id: 1,
      name: 'Artisan Sourdough Bread',
      price: 8.99,
      vendor: 'Artisan Bread Co.',
      category: 'bakery',
      rating: 4.9,
      reviewCount: 234,
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
      description: 'Handcrafted sourdough with a perfect crispy crust and soft interior',
      prepTime: '30-45 min',
      isAvailable: true,
      tags: ['organic', 'artisan', 'bestseller']
    },
    {
      id: 2,
      name: 'Chocolate Croissant',
      price: 4.50,
      originalPrice: 5.99,
      vendor: 'Artisan Bread Co.',
      category: 'bakery',
      rating: 4.8,
      reviewCount: 189,
      image: 'https://images.unsplash.com/photo-1555507036-ab794f4afe18?w=400',
      description: 'Buttery croissant filled with premium Belgian chocolate',
      prepTime: '15-25 min',
      isAvailable: true,
      tags: ['sale', 'popular']
    },
    {
      id: 3,
      name: 'Seasonal Bouquet',
      price: 24.99,
      vendor: 'Bloom & Petals',
      category: 'flowers',
      rating: 4.9,
      reviewCount: 156,
      image: 'https://images.unsplash.com/photo-1645440916000-970598410ddf?w=400',
      description: 'Beautiful arrangement of seasonal flowers, freshly picked',
      prepTime: '45-60 min',
      isAvailable: true,
      tags: ['fresh', 'seasonal']
    },
    {
      id: 4,
      name: 'Classic Tiramisu',
      price: 12.99,
      vendor: "Maria's Kitchen",
      category: 'dessert',
      rating: 4.7,
      reviewCount: 98,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
      description: 'Traditional Italian tiramisu with mascarpone and coffee',
      prepTime: '20-30 min',
      isAvailable: true,
      tags: ['traditional', 'homemade']
    },
    {
      id: 5,
      name: 'Honey Lavender Cookies',
      price: 6.99,
      vendor: 'Sweet Dreams Bakery',
      category: 'bakery',
      rating: 4.6,
      reviewCount: 167,
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
      description: 'Delicate cookies infused with local honey and lavender',
      prepTime: '25-35 min',
      isAvailable: false,
      tags: ['local', 'unique']
    },
    {
      id: 6,
      name: 'Fresh Herb Bundle',
      price: 8.50,
      vendor: 'Garden Fresh Co.',
      category: 'produce',
      rating: 4.8,
      reviewCount: 89,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      description: 'Mixed fresh herbs: basil, rosemary, thyme, and oregano',
      prepTime: '15-20 min',
      isAvailable: true,
      tags: ['organic', 'fresh']
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'bakery', label: 'Bakery' },
    { value: 'flowers', label: 'Flowers' },
    { value: 'dessert', label: 'Desserts' },
    { value: 'produce', label: 'Produce' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.vendor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id - a.id;
      default: // popular
        return b.reviewCount - a.reviewCount;
    }
  });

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

  const ProductCard = ({ product }: { product: Product }) => (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
      <CardContent className="p-0">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1">
            {product.originalPrice && (
              <Badge className="bg-destructive text-destructive-foreground text-xs">
                Sale
              </Badge>
            )}
            {!product.isAvailable && (
              <Badge variant="secondary" className="text-xs">
                Sold Out
              </Badge>
            )}
            {product.tags.includes('bestseller') && (
              <Badge className="bg-primary text-primary-foreground text-xs">
                Bestseller
              </Badge>
            )}
          </div>

          {product.originalPrice && (
            <div className="absolute top-3 right-3 bg-destructive text-destructive-foreground px-2 py-1 rounded text-xs font-medium">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
            </div>
          )}
        </div>

        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-medium text-lg group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground">{product.vendor}</p>
            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
              {product.description}
            </p>
          </div>

          {/* Rating & Reviews */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {renderStars(product.rating)}
            </div>
            <span className="font-medium text-sm">{product.rating}</span>
            <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
          </div>

          {/* Prep Time */}
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{product.prepTime}</span>
          </div>

          {/* Price & Action */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-mono font-medium text-lg">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => onAddToCart(product)}
              disabled={!product.isAvailable}
            >
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {product.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl lg:text-4xl font-display mb-4">
              Local Products & Artisan Goods
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover fresh, handcrafted products from local vendors in your neighborhood
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search products, vendors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-input-background border-border focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground">
            Showing {sortedProducts.length} of {products.length} products
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>Within 5 miles</span>
          </div>
        </div>

        {/* Products Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1'
        }`}>
          {sortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium mb-2">No products found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or filters
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}