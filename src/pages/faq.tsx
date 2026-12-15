import { COMPANY_NAME } from '@/constants/company';
import { getTitleData } from '@application/firebase/services/common';
import { getFaqsData } from '@application/firebase/services/faq';
import { introMotionState } from '@application/recoil/IntroMotion';
import { TitleType } from '@infrastructure/dtos/common';
import { FaqTypes } from '@infrastructure/dtos/faq';
import { FAQ } from '@presentation/features/faq';
import { BaseLayout } from '@presentation/layout/base';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';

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
        <title>{`${COMPANY_NAME} | 자주묻는질문`}</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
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
