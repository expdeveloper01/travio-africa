// src/lib/auth/config.ts
import { NextAuthConfig } from 'next-auth';
import Google from 'next-auth/providers/google';
import Credentials from 'next-auth/providers/credentials';
import type { Session } from 'next-auth';
import type { JWT } from 'next-auth/jwt';
import { z } from 'zod';

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

// Backend API base URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://expedition-go-backend-v2.onrender.com/api';

// Sync user with backend
async function syncUserWithBackend(userData: {
  uid: string;
  email: string;
  name: string;
  photoURL?: string | null;
  provider: string;
}) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userData.uid}`,
      },
      body: JSON.stringify({
        name: userData.name,
        email: userData.email,
      }),
    });

    if (!response.ok) {
      console.error('Backend sync failed:', await response.text());
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error('Backend sync error:', error);
    return null;
  }
}

export const authConfig: NextAuthConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      allowDangerousEmailAccountLinking: true,
    }),
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        // Call backend to verify credentials
        try {
          const response = await fetch(`${API_BASE_URL}/auth/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(parsed.data),
          });

          if (!response.ok) return null;

          const user = await response.json();
          return {
            id: user.uid,
            email: user.email,
            name: user.name,
            image: user.photoURL,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      // Sync user with backend on sign in
      if (account?.provider === 'google' && user.email && user.name && user.id) {
        await syncUserWithBackend({
          uid: user.id,
          email: user.email,
          name: user.name,
          photoURL: user.image,
          provider: 'google',
        });
      }
      return true;
    },

    async jwt({ token, user, account, trigger, session }) {
      // Add user data to token on first sign in
      if (user) {
        token.uid = user.id;
        token.provider = account?.provider || 'credentials';
      }

      // Handle session updates
      if (trigger === 'update' && session) {
        token.name = session.name;
        token.email = session.email;
        token.picture = session.image;
      }

      return token;
    },

    async session({ session, token }: { session: Session; token: JWT }) {
      // Add user data to session
      if (session.user) {
        session.user.id = token.uid as string;
        session.user.provider = token.provider as string;
      }
      return session;
    },
  },
  events: {
    async signOut(message) {
      // Call backend logout
      if ('token' in message && message.token) {
        try {
          await fetch(`${API_BASE_URL}/auth/logout`, {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${message.token.uid}`,
            },
          });
        } catch (error) {
          console.error('Logout error:', error);
        }
      }
    },
  },

  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
};
