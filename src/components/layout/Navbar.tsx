import { NavbarClient } from './NavbarClient';
import { auth } from '@/lib/auth';

export async function Navbar() {
  const session = await auth();

  const navItems = [
    { href: '/tours', label: 'Tours' },
    { href: '/destinations', label: 'Destinations' },
    { href: '/deals', label: 'Deals' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <NavbarClient 
      navItems={navItems}
      user={session?.user}
      translations={{
        wishlist: 'Wishlist',
        cart: 'Cart',
        bookings: 'My Bookings',
        profile: 'Profile',
        settings: 'Settings',
        support: 'Support',
        updates: 'Language',
        signOut: 'Sign Out',
        signIn: 'Sign In',
        signUp: 'Sign Up',
        search: 'Search',
        searchPlaceholder: 'Search tours...',
      }}
    />
  );
}