import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getTitleData } from '@application/firebase/services/common';
import { getProductsData } from '@application/firebase/services/product';
import { TitleType } from '@infrastructure/dtos/common';
import { ProductType } from '@infrastructure/dtos/product';
import { BaseLayout } from '@presentation/layout/base';
import { Product } from '@presentation/features/product';

export default function ProductPage({
  titleData,
  productsData,
}: {
  titleData: TitleType;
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
      <Head>
        <title>BNK시스템 | 제품소개</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Product type={validatedType} title={titleData} data={productsData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [titleData, productsData] = await Promise.all([
    getTitleData('product'),
    getProductsData(),
  ]);

  return {
    props: {
      titleData,
      productsData,
    },
  };
};
