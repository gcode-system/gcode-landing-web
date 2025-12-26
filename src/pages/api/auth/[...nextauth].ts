import NextAuth, { Session, User } from 'next-auth';
import { JWT } from 'next-auth/jwt';
import CredentialsProvider from 'next-auth/providers/credentials';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { UserType } from '@infrastructure/dtos/users';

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

        const usersRef = firebaseAdminDB.collection(CollectionEnum.USERS);
        const querySnapshot = await usersRef
          .where('email', '==', credentials.email)
          .where('password', '==', credentials.password)
          .get();

        if (!querySnapshot.empty) {
          const user = querySnapshot.docs[0].data() as UserType;

          if (user.role < 2) {
            throw new Error(
              `접근이 허용되지 않은 계정입니다.\n관리자에게 문의해주세요.`,
            );
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          };
        } else {
          throw new Error(
            `로그인에 실패하였습니다.\n로그인 정보를 확인해주세요.`,
          );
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
      session.user = token.user as UserType;
      return session;
    },
  },
});
