import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getTitleData } from '@application/firebase/services/common';
import { getFaqsData } from '@application/firebase/services/faq';
import { TitleType } from '@infrastructure/dtos/common';
import { FaqTypes } from '@infrastructure/dtos/faq';
import { BaseLayout } from '@presentation/layout/base';
import { FAQ } from '@presentation/features/faq';
import Head from 'next/head';

export default function FAQPage({
  titleData,
  faqsData,
}: {
  titleData: TitleType;
  faqsData: FaqTypes[];
}) {
  const router = useRouter();
  const { type } = router.query;
  const validatedType = typeof type === 'string' ? type : '설치문의';
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>비엔케이시스템 | 자주묻는질문</title>
        <meta
          name="description"
          content="비지니스 파트너의 믿을 수 있는 선택, 비엔케이시스템"
        />
      </Head>

      <FAQ type={validatedType} title={titleData} data={faqsData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [titleData, faqsData] = await Promise.all([
    getTitleData('faq'),
    getFaqsData(),
  ]);

  return {
    props: {
      titleData,
      faqsData,
    },
  };
};
