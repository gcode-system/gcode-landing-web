import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getTitleData } from '@application/firebase/services/common';
import { getIntroductionsData } from '@application/firebase/services/introduction';
import { getBusinessesData } from '@application/firebase/services/business';
import { TitleType } from '@infrastructure/dtos/common';
import { IntroductionType } from '@infrastructure/dtos/introduction';
import { BusinessType } from '@infrastructure/dtos/business';
import { BaseLayout } from '@presentation/layout/base';
import { Introduction } from '@presentation/features/introduction';

export default function IntroductionPage({
  introductionTitleData,
  introductionsData,
  businessTitleData,
  businessesData,
}: {
  introductionTitleData: TitleType;
  introductionsData: IntroductionType[];
  businessTitleData: TitleType;
  businessesData: BusinessType[];
}) {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>비엔케이시스템 | 회사소개</title>
        <meta
          name="description"
          content="비지니스 파트너의 믿을 수 있는 선택, 비엔케이시스템"
        />
      </Head>

      <Introduction
        introductionTitle={introductionTitleData}
        introductionsData={introductionsData}
        businessTitle={businessTitleData}
        businessesData={businessesData}
      />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [introductionTitleData, introductionsData] = await Promise.all([
    getTitleData('introduction'),
    getIntroductionsData(),
  ]);

  const [businessTitleData, businessesData] = await Promise.all([
    getTitleData('business'),
    getBusinessesData(),
  ]);

  return {
    props: {
      introductionTitleData,
      introductionsData,
      businessTitleData,
      businessesData,
    },
  };
};
