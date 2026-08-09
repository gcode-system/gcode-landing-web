import { COMPANY_NAME } from '@/constants/company';
import { getTitleData } from '@application/firebase/services/common';
import { getCommonPageData } from '@application/firebase/services/commonPage';
import { introMotionState } from '@application/recoil/IntroMotion';
import { TitleType } from '@infrastructure/dtos/common';
import { CommonPageType } from '@infrastructure/dtos/common_page';
import { Contact } from '@presentation/features/contact';
import { BaseLayout } from '@presentation/layout/base';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';

export default function ContactPage({
  titleData,
  commonPageData,
}: {
  titleData: TitleType;
  commonPageData: CommonPageType;
}) {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>{COMPANY_NAME} | 상담신청</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Contact title={titleData} commonPageData={commonPageData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [titleData, commonPageData] = await Promise.all([
    getTitleData('contact'),
    getCommonPageData('contact'),
  ]);

  return {
    props: {
      titleData,
      commonPageData,
    },
  };
};
