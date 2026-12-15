import { getIndustries, getIndustryTypes } from '@/application/industry/server';
import { COMPANY_NAME } from '@/constants/company';
import { ProductRenewType } from '@/infrastructure/dtos/product_renew';
import { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
import { introMotionState } from '@application/recoil/IntroMotion';
import { TitleType } from '@infrastructure/dtos/common';
import { Product } from '@presentation/features/product';
import { BaseLayout } from '@presentation/layout/base';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';

export default function IndustryPage({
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
  const validatedType =
    typeof type === 'string' ? type : productTypesData[0]?.type || '';
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, [setIsEndedIntroMotion]);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>{`${COMPANY_NAME} | 업종선택`}</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Product
        industry
        type={validatedType}
        title={titleData}
        data={productsData}
        productTypesData={productTypesData}
      />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const [productsData, productTypesData] = await Promise.all([
    getIndustries(),
    getIndustryTypes(),
  ]);
  const titleData: TitleType = {
    id: 'industry',
    name: 'industry',
    pageTitle: '🏪 업종선택',
    title_1: '어떤 매장을 운영하시나요?',
    title_2: '업종에 맞는 장비와 서비스를 만나보세요.',
    order: 0,
    createdAt: '',
    updatedAt: '',
  };

  return {
    props: {
      titleData,
      productsData,
      productTypesData,
    },
  };
};
