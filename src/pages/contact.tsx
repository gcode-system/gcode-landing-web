import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useSetRecoilState } from 'recoil';
import { getTitleData } from '@application/firebase/services/common';
import { introMotionState } from '@application/recoil/IntroMotion';
import { TitleType } from '@infrastructure/dtos/common';
import { BaseLayout } from '@presentation/layout/base';
import { Contact } from '@presentation/features/contact';
import Head from 'next/head';

export default function ContactPage({ titleData }: { titleData: TitleType }) {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>비엔케이시스템 | 상담신청</title>
        <meta
          name="description"
          content="비지니스 파트너의 믿을 수 있는 선택, 비엔케이시스템"
        />
      </Head>

      <Contact title={titleData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [titleData] = await Promise.all([getTitleData('contact')]);

  return {
    props: {
      titleData,
    },
  };
};
