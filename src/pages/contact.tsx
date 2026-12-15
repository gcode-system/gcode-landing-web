import { COMPANY_NAME } from '@/constants/company';
import { getTitleData } from '@application/firebase/services/common';
import { introMotionState } from '@application/recoil/IntroMotion';
import { TitleType } from '@infrastructure/dtos/common';
import { Contact } from '@presentation/features/contact';
import { BaseLayout } from '@presentation/layout/base';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';

export default function ContactPage({ titleData }: { titleData: TitleType }) {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, [setIsEndedIntroMotion]);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>{`${COMPANY_NAME} | 상담신청`}</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Contact title={titleData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const titleData = await getTitleData('contact');

  return {
    props: {
      titleData,
    },
  };
};
