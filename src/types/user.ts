// types/user.ts
import { DefaultSession } from 'next-auth';

// Extend NextAuth types
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      provider: string;
    } & DefaultSession['user'];
  }

  interface User {
    provider?: string;
  }
}

export interface User {
  id: string;
  email: string;
  name: string;
  image?: string | null;
  provider: string;
  emailVerified?: boolean;
}

export interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  signOut: () => Promise<void>;
}

export interface BackendUser {
  uid: string;
  email: string;
  name: string;
  photoURL?: string | null;
  provider: string;
  emailVerified?: boolean;
}

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface SignUpCredentials extends SignInCredentials {
  name: string;
}
