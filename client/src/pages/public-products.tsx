import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart } from 'lucide-react';
import { queryClient, apiRequest } from '@/lib/queryClient';
import saltJarUrl from "@assets/generated_images/himalayan_pink_salt_jar.png";
import saltLampUrl from "@assets/generated_images/himalayan_salt_lamp_product.png";
import cookingBlockUrl from "@assets/generated_images/salt_cooking_block_product.png";
import bathCrystalsUrl from "@assets/generated_images/salt_bath_crystals_product.png";
import saltCrystalsUrl from "@assets/generated_images/pink_salt_crystals_closeup.png";

interface Product {
  id: string;
  name: string;
  category: string;
  description?: string;
  price: string;
  stock: number;
  imageUrl?: string;
  features?: string[];
}

const defaultImages: Record<string, string> = {
  'Edible': saltJarUrl,
  'Lighting': saltLampUrl,
  'Cooking': cookingBlockUrl,
  'Wellness': bathCrystalsUrl,
  'Halotherapy': saltCrystalsUrl,
  'Industrial': saltJarUrl,
};

const services = [
  {
    title: "Mining & Sourcing",
    description: "Direct sourcing from Khewra Salt Mines with ethical practices"
  },
  {
    title: "Salt Processing & Refinement",
    description: "State-of-the-art processing while maintaining natural purity"
  },
  {
    title: "Customized Product Manufacturing",
    description: "Tailored products to meet specific client requirements"
  },
  {
    title: "Halotherapy Room & Spa Setup",
    description: "Complete design and installation of therapeutic salt rooms"
  },
  {
    title: "Global Export & Distribution",
    description: "Worldwide shipping with reliable logistics partners"
  },
  {
    title: "Research, Development & Consultancy",
    description: "Expert guidance on salt-based wellness solutions"
  },
];

export default function PublicProducts() {
  const { sessionId } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const addToCartMutation = useMutation({
    mutationFn: async (productId: string) => {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      
      if (sessionId) {
        headers['Authorization'] = `Bearer ${sessionId}`;
      }

      const tempCartId = localStorage.getItem('tempCartId');
      if (tempCartId) {
        headers['x-cart-id'] = tempCartId;
      }

      const response = await fetch('/api/cart/items', {
        method: 'POST',
        headers,
        body: JSON.stringify({ productId, quantity: 1 }),
      });

      if (!response.ok) throw new Error('Failed to add to cart');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: 'Added to cart',
        description: 'Product has been added to your cart.',
      });
    },
    onError: () => {
      toast({
        title: 'Failed to add to cart',
        description: 'Could not add product to cart. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const handleAddToCart = (productId: string) => {
    addToCartMutation.mutate(productId);
  };

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-page-title">Our Products & Services</h1>
          <p className="text-xl text-muted-foreground">
            Authentic Himalayan Pink Salt products sourced directly from the ancient Khewra mines
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold mb-12 text-center">Our Product Range</h2>
          
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading products...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products?.map((product) => {
                const imageUrl = product.imageUrl || defaultImages[product.category] || saltJarUrl;
                const features = product.features || [];
                const inStock = product.stock > 0;

                return (
                  <Card key={product.id} className="overflow-hidden" data-testid={`card-product-${product.id}`}>
                    <div className="aspect-square overflow-hidden bg-muted/30">
                      <img
                        src={imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover hover-elevate"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <CardTitle className="text-xl">{product.name}</CardTitle>
                        <Badge variant="secondary">{product.category}</Badge>
                      </div>
                      {product.description && (
                        <p className="text-sm text-muted-foreground">{product.description}</p>
                      )}
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {features.length > 0 && (
                        <div className="space-y-2">
                          {features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center justify-between pt-2">
                        <div>
                          <p className="text-2xl font-bold" data-testid={`text-price-${product.id}`}>
                            ${parseFloat(product.price).toFixed(2)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {inStock ? `${product.stock} in stock` : 'Out of stock'}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        className="w-full"
                        onClick={() => handleAddToCart(product.id)}
                        disabled={!inStock || addToCartMutation.isPending}
                        data-testid={`button-add-to-cart-${product.id}`}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        {inStock ? 'Add to Cart' : 'Out of Stock'}
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Why Khewra Salt */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8 text-center">Why Khewra Salt is Unique</h2>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Pure. Natural. Unprocessed.</h3>
                <p className="text-muted-foreground">
                  Unlike industrial table salt, Himalayan Pink Salt is free from chemical refinement, bleaching, and additives. It contains over 84 essential minerals that support overall health and wellness.
                </p>
              </CardContent>
            </Card>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">Hydration & Electrolyte Balance</h4>
                  <p className="text-sm text-muted-foreground">Natural minerals help maintain optimal hydration</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">Respiratory & Lung Function</h4>
                  <p className="text-sm text-muted-foreground">Halotherapy benefits for breathing health</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">Healthy Circulation</h4>
                  <p className="text-sm text-muted-foreground">Supports blood purification naturally</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">Nervous System Stability</h4>
                  <p className="text-sm text-muted-foreground">Promotes relaxation and stress relief</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold mb-12 text-center">Our Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <Card key={idx}>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
