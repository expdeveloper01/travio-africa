"use client";

import { createContext, useContext, useState, useEffect, useMemo, ReactNode } from "react";

interface CurrencyContextType {
  currency: string;
  setCurrency: (currency: string) => void;
  convertPrice: (priceInUSD: number | string) => { amount: number; formatted: string; symbol: string; code: string };
  getCurrencyInfo: () => { symbol: string; rate: number; name: string } | undefined;
  availableCurrencies: { code: string; symbol: string; rate: number; name: string }[];
}

const CurrencyContext = createContext<CurrencyContextType | null>(null);

const exchangeRates: Record<string, { symbol: string; rate: number; name: string }> = {
  USD: { symbol: "$", rate: 1.00, name: "US Dollar" },
  EUR: { symbol: "€", rate: 0.95, name: "Euro" },
  GBP: { symbol: "£", rate: 0.82, name: "British Pound" },
  JPY: { symbol: "¥", rate: 155.00, name: "Japanese Yen" },
  AUD: { symbol: "A$", rate: 1.58, name: "Australian Dollar" },
  CAD: { symbol: "C$", rate: 1.42, name: "Canadian Dollar" },
  CHF: { symbol: "CHF", rate: 0.91, name: "Swiss Franc" },
  CNY: { symbol: "¥", rate: 7.45, name: "Chinese Yuan" },
  INR: { symbol: "₹", rate: 84.50, name: "Indian Rupee" },
  SGD: { symbol: "S$", rate: 1.38, name: "Singapore Dollar" },
  HKD: { symbol: "HK$", rate: 7.85, name: "Hong Kong Dollar" },
  THB: { symbol: "฿", rate: 37.50, name: "Thai Baht" },
};

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState(() => {
    if (typeof window === "undefined") return "USD";
    return localStorage.getItem("currency") || "USD";
  });

  useEffect(() => {
    localStorage.setItem("currency", currency);
  }, [currency]);

  const convertPrice = (priceInUSD: number | string) => {
    const numericPrice = typeof priceInUSD === "string"
      ? parseFloat(priceInUSD.replace(/[^0-9.]/g, ""))
      : priceInUSD;

    const rate = exchangeRates[currency]?.rate || 1;
    const convertedPrice = numericPrice * rate;

    let formatted;
    if (["JPY", "CNY", "INR", "THB"].includes(currency)) {
      formatted = `${exchangeRates[currency].symbol}${Math.round(convertedPrice)}`;
    } else {
      formatted = `${exchangeRates[currency].symbol}${convertedPrice.toFixed(2)}`;
    }

    return {
      amount: convertedPrice,
      formatted,
      symbol: exchangeRates[currency]?.symbol || "$",
      code: currency,
    };
  };

  const getCurrencyInfo = () => exchangeRates[currency];

  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      convertPrice,
      getCurrencyInfo,
      availableCurrencies: Object.keys(exchangeRates).map((code) => ({
        code,
        ...exchangeRates[code],
      })),
    }),
    [currency]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}