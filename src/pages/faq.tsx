import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getFaqsData } from '@application/firebase/services/faq';
import { FaqTypes } from '@infrastructure/dtos/faq';
import { BaseLayout } from '@presentation/layout/base';
import { FAQ } from '@presentation/features/faq';

export default function FAQPage({ faqsData }: { faqsData: FaqTypes[] }) {
  const router = useRouter();
  const { type } = router.query;
  const validatedType = typeof type === 'string' ? type : '설치문의';
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <FAQ type={validatedType} data={faqsData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [faqsData] = await Promise.all([getFaqsData()]);

  return {
    props: {
      faqsData,
    },
  };
};
