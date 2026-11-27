import CredentialsProvider from "next-auth/providers/credentials";
import { NextAuthOptions } from "next-auth";
import { supabase } from "./supabase";
import { createHash, timingSafeEqual } from "crypto";

// Owner login. Only a SHA-256 hash of the password is stored here.
// Override with OWNER_EMAIL / OWNER_PASSWORD_SHA256 env vars if needed.
const OWNER_EMAIL = (process.env.OWNER_EMAIL || "vcbodheesh@gmail.com").toLowerCase();
const OWNER_PASSWORD_SHA256 = process.env.OWNER_PASSWORD_SHA256 || "92fca835d79e7c80c7a47c75e50ddd4ca3eb6bd3f06404a1d91ff0b8d0ab9d2b";

function isOwnerPassword(password: string) {
  const a = Buffer.from(createHash("sha256").update(password.trim().toUpperCase()).digest("hex"));
  const b = Buffer.from(OWNER_PASSWORD_SHA256);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        bypass: { label: "Bypass", type: "text" }
      },
      async authorize(credentials) {
        // "Get Started" button: no login, sign straight in as the owner
        const isBypass = credentials?.bypass === "1";

        if (!isBypass && (!credentials?.email || !credentials?.password)) {
          return null;
        }

        const email = isBypass ? OWNER_EMAIL : credentials!.email.trim().toLowerCase();

        // Owner account: vcbodheesh@gmail.com
        if (email === OWNER_EMAIL) {
          if (!isBypass && !isOwnerPassword(credentials!.password)) return null;

          let { data: owner } = await supabase
            .from('User')
            .select('*')
            .eq('email', OWNER_EMAIL)
            .maybeSingle();

          // Create the owner row the first time if it doesn't exist yet
          if (!owner) {
            const { data: created, error: createError } = await supabase
              .from('User')
              .insert({ name: 'Bodheesh', email: OWNER_EMAIL, updatedAt: new Date().toISOString() })
              .select()
              .single();
            if (createError || !created) {
              console.error("Failed to create owner user:", createError);
              // Still let the owner in even if the database is unreachable
              return { id: "owner", email: OWNER_EMAIL, name: "Bodheesh", role: "ME" };
            }
            owner = created;
          }

          return { id: owner.id, email: owner.email, name: owner.name, role: owner.role };
        }

        // Check if user exists in the User table
        const { data: user, error } = await supabase
          .from('User')
          .select('*')
          .eq('email', credentials.email)
          .single();

        if (error || !user) {
          console.error("User not found:", error);
          return null;
        }

        // For demo purposes, we'll accept any password for existing users
        // In production, you'd verify the hashed password here
        // const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
        // if (!isPasswordValid) {
        //   return null;
        // }

        // Special case for demo user
        if (credentials.email === "demo@example.com" && credentials.password === "demo") {
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          };
        }

        // For other users, accept any password (demo only - remove in production)
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET || "fallback-secret-key",
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    }
  }
};
