'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface FestivalState {
  isActive: boolean;
  days: number;
  hours: number;
  discount: number;
  productIds: string[];
  toggleIsActive: () => void;
  setDuration: (days: number, hours: number) => void;
  setDiscount: (discount: number) => void;
  toggleProduct: (productId: string) => void;
  clearProducts: () => void;
}

const useFestivalStore = create<FestivalState>()(
  persist(
    (set) => ({
      isActive: false,
      days: 0,
      hours: 0,
      discount: 10,
      productIds: [],
      toggleIsActive: () => set((state) => ({ isActive: !state.isActive })),
      setDuration: (days, hours) => set({ days, hours }),
      setDiscount: (discount) => set({ discount }),
      toggleProduct: (productId) =>
        set((state) => ({
          productIds: state.productIds.includes(productId)
            ? state.productIds.filter((id) => id !== productId)
            : [...state.productIds, productId],
        })),
      clearProducts: () => set({ productIds: [] }),
    }),
    {
      name: 'festival-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
    }
  )
);

export default useFestivalStore;
