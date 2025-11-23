import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2, CreditCard, Landmark } from 'lucide-react';
import { queryClient, apiRequest } from '@/lib/queryClient';

interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  price: string;
  product?: {
    name: string;
    imageUrl?: string;
  };
}

export default function CheckoutPage() {
  const { user, sessionId } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [paymentMethod, setPaymentMethod] = useState<'bank_transfer' | 'stripe'>('bank_transfer');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['/api/cart'],
    queryFn: async () => {
      const headers: Record<string, string> = {};
      if (sessionId) {
        headers['Authorization'] = `Bearer ${sessionId}`;
      }
      const tempCartId = localStorage.getItem('tempCartId');
      if (tempCartId) {
        headers['x-cart-id'] = tempCartId;
      }

      const response = await fetch('/api/cart', { headers });
      if (!response.ok) throw new Error('Failed to fetch cart');
      return response.json();
    },
    enabled: !!user,
  });

  const checkoutMutation = useMutation({
    mutationFn: async (formData: { customerName: string; customerEmail: string }) => {
      if (!sessionId) throw new Error('Not authenticated');

      const response = await apiRequest('/api/checkout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${sessionId}`,
        },
        body: JSON.stringify({
          ...formData,
          paymentMethod,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Checkout failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      setOrderId(data.order.id);
      setOrderSuccess(true);
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: 'Order placed successfully!',
        description: 'Your order has been received.',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Checkout failed',
        description: error.message || 'Could not complete checkout. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    checkoutMutation.mutate({
      customerName: formData.get('name') as string,
      customerEmail: formData.get('email') as string,
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle>Login Required</CardTitle>
            <CardDescription>Please login to continue with checkout</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button onClick={() => setLocation('/auth')} className="w-full">
              Go to Login
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading checkout...</p>
        </div>
      </div>
    );
  }

  const items: CartItem[] = data?.items || [];
  const total = items.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);

  if (items.length === 0 && !orderSuccess) {
    setLocation('/cart');
    return null;
  }

  if (orderSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
        <Card className="max-w-2xl w-full">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
              <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <CardTitle className="text-2xl">Order Confirmed!</CardTitle>
            <CardDescription>
              Thank you for your order. We've received your order and will process it shortly.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm font-medium mb-1">Order Number</p>
              <p className="text-lg font-mono" data-testid="text-order-id">{orderId}</p>
            </div>

            {paymentMethod === 'bank_transfer' && (
              <div className="border p-4 rounded-lg space-y-3">
                <h3 className="font-semibold">Bank Transfer Instructions</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium">Bank Name:</span> Chase Bank USA
                  </div>
                  <div>
                    <span className="font-medium">Account Name:</span> Dr Abdul PHS LLC
                  </div>
                  <div>
                    <span className="font-medium">Account Number:</span> 1234567890
                  </div>
                  <div>
                    <span className="font-medium">Routing Number:</span> 021000021
                  </div>
                  <div>
                    <span className="font-medium">Reference:</span> Order #{orderId}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Please include your order number in the transfer reference. Your order will be processed once payment is confirmed.
                </p>
              </div>
            )}

            <p className="text-sm text-muted-foreground text-center">
              A confirmation email has been sent to {user.email}
            </p>
          </CardContent>
          <CardFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setLocation('/products')} className="flex-1">
              Continue Shopping
            </Button>
            <Button onClick={() => setLocation('/orders')} className="flex-1" data-testid="button-view-orders">
              View Orders
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      defaultValue={user.username}
                      required
                      data-testid="input-customer-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      defaultValue={user.email}
                      required
                      data-testid="input-customer-email"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                  <CardDescription>Choose how you'd like to pay</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as any)}>
                    <div className="flex items-center space-x-3 p-4 border rounded-lg hover-elevate cursor-pointer">
                      <RadioGroupItem value="bank_transfer" id="bank_transfer" data-testid="radio-bank-transfer" />
                      <Label htmlFor="bank_transfer" className="flex items-center gap-3 flex-1 cursor-pointer">
                        <Landmark className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Bank Transfer</p>
                          <p className="text-sm text-muted-foreground">Pay via direct bank transfer</p>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 p-4 border rounded-lg hover-elevate cursor-pointer">
                      <RadioGroupItem value="stripe" id="stripe" data-testid="radio-stripe" />
                      <Label htmlFor="stripe" className="flex items-center gap-3 flex-1 cursor-pointer">
                        <CreditCard className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Credit/Debit Card</p>
                          <p className="text-sm text-muted-foreground">Secure payment via Stripe</p>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {item.product?.name} x {item.quantity}
                        </span>
                        <span>${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-muted-foreground">TBD</span>
                  </div>

                  <Separator />

                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span data-testid="text-checkout-total">${total.toFixed(2)}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={checkoutMutation.isPending}
                    data-testid="button-place-order"
                  >
                    {checkoutMutation.isPending ? 'Processing...' : 'Place Order'}
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
