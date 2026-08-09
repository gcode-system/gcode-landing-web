import { COMPANY_NAME } from '@/constants/company';
import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getCommonPageData } from '@application/firebase/services/commonPage';
import { getTitleData } from '@application/firebase/services/common';
import { getIntroductionsData } from '@application/firebase/services/introduction';
import { getBusinessesData } from '@application/firebase/services/business';
import { TitleType } from '@infrastructure/dtos/common';
import { CommonPageType } from '@infrastructure/dtos/common_page';
import { IntroductionType } from '@infrastructure/dtos/introduction';
import { BusinessType } from '@infrastructure/dtos/business';
import { BaseLayout } from '@presentation/layout/base';
import { CommonPageSection } from '@presentation/features/commonPage';
import { Introduction } from '@presentation/features/introduction';

export default function IntroductionPage({
  introductionTitleData,
  introductionsData,
  businessTitleData,
  businessesData,
  commonPageData,
}: {
  introductionTitleData: TitleType;
  introductionsData: IntroductionType[];
  businessTitleData: TitleType;
  businessesData: BusinessType[];
  commonPageData: CommonPageType;
}) {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>{COMPANY_NAME} | 회사소개</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Introduction
        introductionTitle={introductionTitleData}
        introductionsData={introductionsData}
        businessTitle={businessTitleData}
        businessesData={businessesData}
      />

      <CommonPageSection data={commonPageData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const [
    introductionTitleData,
    introductionsData,
    businessTitleData,
    businessesData,
    commonPageData,
  ] = await Promise.all([
    getTitleData('introduction'),
    getIntroductionsData(),
    getTitleData('business'),
    getBusinessesData(),
    getCommonPageData('introduction'),
  ]);

  return {
    props: {
      introductionTitleData,
      introductionsData,
      businessTitleData,
      businessesData,
      commonPageData,
    },
  };
};
