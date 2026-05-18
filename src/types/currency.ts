// types/currency.ts

export type CurrencyCode =
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'JPY'
  | 'AUD'
  | 'CAD'
  | 'CHF'
  | 'CNY'
  | 'INR'
  | 'SGD'
  | 'HKD'
  | 'THB';

export interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  rate: number;
  name: string;
}

export interface ConvertedPrice {
  amount: number;
  formatted: string;
  symbol: string;
  code: CurrencyCode;
}

export interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  convertPrice: (priceInUSD: number) => ConvertedPrice;
  getCurrencyInfo: (code?: CurrencyCode) => CurrencyInfo;
  availableCurrencies: CurrencyInfo[];
}
