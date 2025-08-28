import { createContext, useContext } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Types for cart and product
interface CartItem {
  id: number; // cart line id
  productId: number;
  quantity: number;
  product: Product;
}

interface Product {
  id: number;
  name: string;
  price: string; // keep as string to match existing utils
  image?: string;
  description?: string;
  scent?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, quantity?: number) => Promise<void>;
  updateQuantity: (cartItemId: number, quantity: number) => Promise<void>;
  removeFromCart: (cartItemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();

  // Helpers to interact with localStorage
  const readCart = (): CartItem[] => {
    try {
      const raw = localStorage.getItem('cart');
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  };

  const writeCart = (items: CartItem[]) => {
    localStorage.setItem('cart', JSON.stringify(items));
  };

  const { data: cartItems = [], isLoading } = useQuery<CartItem[]>({
    queryKey: ['/api/cart'],
    queryFn: async () => readCart(),
  });

  const addToCartMutation = useMutation({
    mutationFn: async ({ product, quantity = 1 }: { product: Product; quantity?: number }) => {
      const items = readCart();
      const existing = items.find((i) => i.productId === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        items.push({
          id: Date.now() + Math.floor(Math.random() * 1000),
          productId: product.id,
          quantity,
          product,
        });
      }
      writeCart(items);
      return items;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ cartItemId, quantity }: { cartItemId: number; quantity: number }) => {
      const items = readCart();
      const target = items.find((i) => i.id === cartItemId);
      if (target) target.quantity = Math.max(1, quantity);
      writeCart(items);
      return items;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const removeFromCartMutation = useMutation({
    mutationFn: async (cartItemId: number) => {
      const items = readCart().filter((i) => i.id !== cartItemId);
      writeCart(items);
      return items;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: async () => {
      writeCart([]);
      return [] as CartItem[];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + parseFloat(item.product.price) * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart: async (product: Product, quantity = 1) => {
          await addToCartMutation.mutateAsync({ product, quantity });
        },
        updateQuantity: async (cartItemId: number, quantity: number) => {
          await updateQuantityMutation.mutateAsync({ cartItemId, quantity });
        },
        removeFromCart: async (cartItemId: number) => {
          await removeFromCartMutation.mutateAsync(cartItemId);
        },
        clearCart: async () => {
          await clearCartMutation.mutateAsync();
        },
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
