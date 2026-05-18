// types/wishlist.ts

export interface WishlistItem {
  tourId: string;
  title: string;
  slug: string;
  duration: string;
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  discount?: string;
  addedAt: string;
}

export interface WishlistContextValue {
  items: WishlistItem[];
  addItem: (item: Omit<WishlistItem, 'addedAt'>) => void;
  removeItem: (tourId: string) => void;
  isInWishlist: (tourId: string) => boolean;
  toggleItem: (item: Omit<WishlistItem, 'addedAt'>) => void;
  clearWishlist: () => void;
}
