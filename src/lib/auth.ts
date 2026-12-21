/**
 * AUTH SCAFFOLD
 * =============
 * This project ships without a wired-up auth provider, since that requires
 * real secrets (NEXTAUTH_SECRET, OAuth client IDs, etc.) that only you can
 * supply. The schema and role model are already in place — `User.role`
 * supports USER | EDITOR | ADMIN — so this file documents the intended shape.
 *
 * Recommended approach: NextAuth.js (Auth.js) v5 with the Prisma adapter.
 *
 *   npm install next-auth @auth/prisma-adapter
 *
 * Then:
 *
 *   import NextAuth from 'next-auth';
 *   import { PrismaAdapter } from '@auth/prisma-adapter';
 *   import Credentials from 'next-auth/providers/credentials';
 *   import { prisma } from './prisma';
 *
 *   export const { handlers, auth, signIn, signOut } = NextAuth({
 *     adapter: PrismaAdapter(prisma),
 *     providers: [
 *       Credentials({
 *         credentials: { email: {}, password: {} },
 *         authorize: async (creds) => {
 *           // 1. look up user by email
 *           // 2. compare password hash (e.g. bcrypt.compare)
 *           // 3. return the user object or null
 *         },
 *       }),
 *       // GitHub({ clientId: process.env.GITHUB_ID, clientSecret: process.env.GITHUB_SECRET }),
 *     ],
 *     session: { strategy: 'jwt' },
 *     callbacks: {
 *       session: ({ session, token }) => {
 *         if (session.user) session.user.role = token.role;
 *         return session;
 *       },
 *     },
 *   });
 *
 * Then protect /admin and API routes with a `requireRole` helper that reads
 * the session server-side (never trust a client-side role check alone), e.g.:
 *
 *   export async function requireRole(role: 'ADMIN' | 'EDITOR') {
 *     const session = await auth();
 *     if (!session || (session.user.role !== role && session.user.role !== 'ADMIN')) {
 *       throw new Error('Unauthorized');
 *     }
 *     return session;
 *   }
 *
 * Never store password hashes, session secrets, or OAuth secrets in
 * client-side code or commit them to source control — keep them in
 * `.env.local`, which is already gitignored.
 */

export {};
