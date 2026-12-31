import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

const API = process.env.API_URL;
const SEVEN_DAYS = 7 * 24 * 60 * 60;

export const option: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        try {
          const response = await axios.post(`${API}/users/sign-in`, {
            email: credentials?.email,
            password: credentials?.password,
          });

          const { token, user } = response.data;

          return {
            id: user._id,
            name: user.name,
            email: user.email,
            token,
          };
        } catch {
          return null;
        }
      },
    }),
  ],

  session: { maxAge: SEVEN_DAYS },

  pages: { signIn: "/sign-in" },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.email = user.email;
        token.accessToken = user.token;
        token.expiresAt = Date.now() + SEVEN_DAYS * 1000;
      }

      return token;
    },

    async session({ session, token }) {
      if (token.sub) {
        session.user.id = token.sub;
      }
      session.accessToken = token.accessToken;

      return session;
    },
  },
};
