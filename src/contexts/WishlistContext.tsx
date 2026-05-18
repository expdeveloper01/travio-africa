"use client";

import { createContext, useContext, useState, useEffect, useMemo, useCallback, ReactNode } from "react";
import { toast } from "sonner";
import { devWarn } from "@/lib/logger";

interface WishlistItem {
  title: string;
  duration?: string;
  price?: string;
  rating?: string;
  reviews?: number;
  image?: string;
  discount?: string;
  addedAt?: string;
  [key: string]: unknown;
}

interface WishlistContextType {
  wishlist: WishlistItem[];
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (itemTitle: string) => void;
  isInWishlist: (itemTitle: string) => boolean;
  toggleWishlist: (item: WishlistItem) => void;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    if (typeof window === "undefined") return [];
    const savedWishlist = localStorage.getItem("wishlist");
    if (!savedWishlist) return [];
    try {
      return JSON.parse(savedWishlist);
    } catch (error) {
      devWarn("[wishlist] Failed to parse localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = useCallback((item: WishlistItem) => {
    setWishlist((prev) => {
      const exists = prev.some((i) => i.title === item.title);
      if (exists) return prev;
      return [...prev, { ...item, addedAt: new Date().toISOString() }];
    });
  }, []);

  const removeFromWishlist = useCallback((itemTitle: string) => {
    setWishlist((prev) => prev.filter((item) => item.title !== itemTitle));
  }, []);

  const wishlistTitles = useMemo(() => new Set(wishlist.map((item) => item.title)), [wishlist]);

  const isInWishlist = useCallback((itemTitle: string) => wishlistTitles.has(itemTitle), [wishlistTitles]);

  const toggleWishlist = useCallback((item: WishlistItem) => {
    const exists = wishlistTitles.has(item.title);

    setWishlist((prev) => {
      if (exists) {
        return prev.filter((i) => i.title !== item.title);
      }
      return [...prev, { ...item, addedAt: new Date().toISOString() }];
    });

    if (exists) {
      toast.error("Removed from WishList", {
        style: {
          background: "#FEF2F2",
          color: "#B91C1C",
          border: "1px solid rgba(185, 28, 28, 0.25)",
        },
      });
    } else {
      toast.success("Added to Wishlist");
    }
  }, [wishlistTitles]);

  const value = useMemo(
    () => ({
      wishlist,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      toggleWishlist,
    }),
    [wishlist, addToWishlist, removeFromWishlist, isInWishlist, toggleWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}