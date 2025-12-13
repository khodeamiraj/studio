'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CartItem, Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface CartState {
  items: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addToCart: (product, quantity) => {
        const { toast } = useToast.getState();
        const existingItem = get().items.find((item) => item.product.id === product.id);

        if (existingItem) {
          const newQuantity = existingItem.quantity + quantity;
          if (newQuantity > product.stock) {
             toast({
                variant: 'destructive',
                title: 'موجودی کافی نیست',
                description: `شما نمی‌توانید بیشتر از موجودی انبار (${product.stock} عدد) به سبد خرید اضافه کنید.`,
            });
            return;
          }
           set((state) => ({
            items: state.items.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: newQuantity }
                : item
            ),
          }));
        } else {
             if (quantity > product.stock) {
                toast({
                    variant: 'destructive',
                    title: 'موجودی کافی نیست',
                    description: `شما نمی‌توانید بیشتر از موجودی انبار (${product.stock} عدد) به سبد خرید اضافه کنید.`,
                });
                return;
            }
          set((state) => ({
            items: [...state.items, { product, quantity }],
          }));
        }
        toast({
            title: 'محصول به سبد خرید اضافه شد',
            description: `${product.name} (تعداد: ${quantity}) به سبد خرید شما اضافه شد.`,
        });
      },
      removeFromCart: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity: Math.max(0, quantity) } : item
          ).filter(item => item.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
      getTotalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
      getTotalPrice: () =>
        get().items.reduce((total, item) => {
          const price = item.product.price || 0;
          return total + price * item.quantity;
        }, 0),
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useCartStore;
