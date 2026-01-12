import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface MysteryBox {
  id: string;
  merchantName: string;
  title: string;
  price: string;
  tags: string[];
  stock: number;
}

export interface Order {
  id: string;
  boxTitle: string;
  userName: string;
  userAllergies: string[];
  status: 'Pending' | 'Diproses' | 'Selesai';
  timestamp: string;
}

interface MysteryFoodStore {
  boxes: MysteryBox[];
  orders: Order[];
  userAllergies: string[];
  
  // Actions for User
  setUserAllergies: (allergies: string[]) => void;
  claimBox: (box: MysteryBox) => void;
  
  // Actions for Merchant
  addBox: (box: Omit<MysteryBox, 'id'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

export const useFoodStore = create<MysteryFoodStore>()(
  persist(
    (set) => ({
      boxes: [
        { id: '1', merchantName: 'Warung Bu Agus', title: 'Surprise Breakfast', price: 'Rp 15.000', tags: ['Ayam', 'Nasi'], stock: 5 },
        { id: '2', merchantName: 'Bakery Lezat', title: 'Mystery Pastry', price: 'Rp 20.000', tags: ['Susu', 'Gandum'], stock: 3 },
      ],
      orders: [],
      userAllergies: [],

      setUserAllergies: (allergies) => set({ userAllergies: allergies }),

      claimBox: (box) => set((state) => ({
        orders: [
          ...state.orders,
          {
            id: Math.random().toString(36).substr(2, 9),
            boxTitle: box.title,
            userName: 'User Misterius', // Idealnya diambil dari profil
            userAllergies: state.userAllergies,
            status: 'Pending',
            timestamp: new Date().toLocaleTimeString(),
          },
        ],
        // Kurangi stok box
        boxes: state.boxes.map((b) => b.id === box.id ? { ...b, stock: b.stock - 1 } : b)
      })),

      addBox: (newBox) => set((state) => ({
        boxes: [...state.boxes, { ...newBox, id: Date.now().toString() }]
      })),

      updateOrderStatus: (orderId, status) => set((state) => ({
        orders: state.orders.map((o) => o.id === orderId ? { ...o, status } : o)
      })),
    }),
    {
      name: 'mystery-food-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);