// types/cart.ts

export interface CartItem {
  tourId: string;
  title: string;
  slug: string;
  duration: string;
  price: number;
  image: string;
  selectedDate: string;
  selectedDateEnd?: string;
  adults: number;
  seniors: number;
  youths: number;
  children: number;
  infants: number;
  addedAt: number;
  expiresAt: number;
}

export interface CartContextValue {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'addedAt' | 'expiresAt'>) => boolean;
  removeItem: (itemKey: string) => void;
  clearCart: () => void;
  isExpired: (item: CartItem) => boolean;
  getItemCount: () => number;
  getTotalPrice: () => number;
  updateItemQuantity: (itemKey: string, quantity: number) => void;
}

export interface TravelerOption {
  label: string;
  age: string;
  price: string;
  count: number;
  minCount?: number;
  maxCount?: number;
}

export interface BookingDateRange {
  start: Date;
  end: Date;
}
