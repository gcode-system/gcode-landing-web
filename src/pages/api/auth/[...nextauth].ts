import NextAuth, { Session, User } from 'next-auth';
import { JWT } from 'next-auth/jwt';
import CredentialsProvider from 'next-auth/providers/credentials';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CommonUserType } from '@infrastructure/dtos/common/users';

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      authorize: async (credentials) => {
        if (!credentials) {
          return null;
        }

        const usersRef = firebaseAdminDB.collection('commonUsers');
        const querySnapshot = await usersRef
          .where('email', '==', credentials.email)
          .where('password', '==', credentials.password)
          .get();

        if (!querySnapshot.empty) {
          const user = querySnapshot.docs[0].data() as CommonUserType;
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          };
        } else {
          return null;
        }
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }: { token: JWT; user?: User }) {
      if (user) {
        token.user = user;
      }
      return token;
    },
    async session({ session, token }: { session: Session; token: JWT }) {
      session.user = token.user as CommonUserType;
      return session;
    },
  },
});
