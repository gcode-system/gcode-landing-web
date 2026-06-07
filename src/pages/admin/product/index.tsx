import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { ProductRenewType } from '@infrastructure/dtos/product_renew';
import { ProductTypeRenewType } from '@infrastructure/dtos/product_type_renew';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProduct } from '@presentation/features/admin/product';

export default function AdminProductPage({
  session,
  data,
  productTypesData,
}: {
  session: Session | null;
  data: ProductRenewType[];
  productTypesData: ProductTypeRenewType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProduct
          initialData={data}
          productTypesData={productTypesData}
        />
      </AuthLayout>
    </SessionProvider>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  if (!session) {
    return {
      redirect: {
        destination: '/admin/auth',
        permanent: false,
      },
    };
  }

  const [dataRef, productTypesDataRef] = await Promise.all([
    firebaseAdminDB
      .collection(CollectionEnum.PRODUCTS_RENEW)
      .orderBy('order', 'asc')
      .get(),

    firebaseAdminDB
      .collection(CollectionEnum.PRODUCT_TYPES_RENEW)
      .orderBy('order', 'asc')
      .get(),
  ]);

  const data = dataRef.docs.map((doc) => doc.data() as ProductRenewType);

  const productTypesData = productTypesDataRef.docs.map(
    (doc) => doc.data() as ProductTypeRenewType,
  );

  return {
    props: {
      session,
      data,
      productTypesData,
    },
  };
};