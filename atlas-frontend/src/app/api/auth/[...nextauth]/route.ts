import NextAuth from "next-auth"
import type { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Demo credentials for easy access
        const demoCredentials = [
          { email: "demo@atlas.com", password: "demo123" },
          { email: "user@example.com", password: "password" },
          { email: "test@test.com", password: "test123" }
        ]

        // Check demo credentials first
        const demoUser = demoCredentials.find(
          cred => cred.email === credentials.email && cred.password === credentials.password
        )

        if (demoUser) {
          return {
            id: "demo-user-123",
            email: credentials.email,
            name: credentials.email.split('@')[0],
            accessToken: "demo-token-123",
          }
        }

        try {
          // Try FastAPI backend authentication if not demo credentials
          const response = await fetch("http://127.0.0.1:8000/api/v1/auth/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          })

          if (!response.ok) {
            return null
          }

          const data = await response.json()
          
          return {
            id: data.user_id,
            email: credentials.email,
            accessToken: data.access_token,
          }
        } catch (error) {
          console.error("Authentication error:", error)
          // If backend is not available, allow any email/password for demo
          if (credentials.email && credentials.password) {
            return {
              id: "demo-user-fallback",
              email: credentials.email,
              name: credentials.email.split('@')[0],
              accessToken: "demo-token-fallback",
            }
          }
          return null
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken
      }
      return token
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken
      session.user.id = token.sub
      return session
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
  session: {
    strategy: "jwt",
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }