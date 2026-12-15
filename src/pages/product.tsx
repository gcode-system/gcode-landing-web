import { COMPANY_NAME } from '@/constants/company';
import { ProductRenewType } from '@/infrastructure/dtos/product_renew';
import { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
import { getTitleData } from '@application/firebase/services/common';
import { getProductsData } from '@application/firebase/services/product';
import { getProductTypesData } from '@application/firebase/services/productType';
import { introMotionState } from '@application/recoil/IntroMotion';
import { TitleType } from '@infrastructure/dtos/common';
import { Product } from '@presentation/features/product';
import { BaseLayout } from '@presentation/layout/base';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';

export default function ProductPage({
  titleData,
  productsData,
  productTypesData,
}: {
  titleData: TitleType;
  productsData: ProductRenewType[];
  productTypesData: ProductTypeRenewType[];
}) {
  const router = useRouter();
  const { type } = router.query;
  const validatedType = typeof type === 'string' ? type : 'pos';
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, [setIsEndedIntroMotion]);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>{`${COMPANY_NAME} | 제품소개`}</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Product
        type={validatedType}
        title={titleData}
        data={productsData}
        productTypesData={productTypesData}
      />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const [titleData, productsData, productTypesData] = await Promise.all([
    getTitleData('product'),
    getProductsData(),
    getProductTypesData(),
  ]);

  return {
    props: {
      titleData,
      productsData,
      productTypesData,
    },
  };
};
