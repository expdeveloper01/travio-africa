// types/components.ts
import { ReactNode } from 'react';
import { Tour, DetailedTour, DealTour, SimilarExperienceTour } from './tour';

// Button props
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  isLoading?: boolean;
  asChild?: boolean;
}

// Card props
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

// Tour Card props
export interface TourCardProps {
  tour: Tour;
  variant?: 'default' | 'compact' | 'hero' | 'sidebar';
  showDiscount?: boolean;
  showWishlistButton?: boolean;
  onAddToCart?: () => void;
  onAddToWishlist?: () => void;
  className?: string;
}

// Deal Card props
export interface DealCardProps {
  deal: DealTour;
  className?: string;
}

// Hero Section props
export interface HeroSectionProps {
  featuredTours: Tour[];
  className?: string;
}

// Navbar props
export interface NavbarProps {
  transparent?: boolean;
  className?: string;
}

// Auth Form props
export interface AuthFormProps {
  mode: 'signin' | 'register';
  onError?: (error: Error) => void;
  redirectUrl?: string;
}

// Dialog props
export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  title?: string;
  description?: string;
}

// Loading Spinner props
export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

// Error Boundary props
export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

// Language Selector props
export interface LanguageSelectorProps {
  variant?: 'dropdown' | 'modal';
  className?: string;
}

// Currency Selector props
export interface CurrencySelectorProps {
  variant?: 'dropdown' | 'modal';
  className?: string;
}

// Footer props
export interface FooterProps {
  className?: string;
}

// Page Container props
export interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

// SEO props
export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  locale?: string;
}

// Skip Link props
export interface SkipLinkProps {
  targetId: string;
  children: ReactNode;
}
