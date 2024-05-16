import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getProductsData } from '@application/firebase/services/product';
import { ProductType } from '@infrastructure/dtos/product';
import { BaseLayout } from '@presentation/layout/base';
import { Product } from '@presentation/features/product';

export default function ProductPage({
  productsData,
}: {
  productsData: ProductType[];
}) {
  const router = useRouter();
  const { type } = router.query;
  const validatedType = typeof type === 'string' ? type : 'pos';
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Product type={validatedType} data={productsData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [productsData] = await Promise.all([getProductsData()]);

  return {
    props: {
      productsData,
    },
  };
};
