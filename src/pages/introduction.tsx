import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getIntroductionsData } from '@application/firebase/services/introduction';
import { IntroductionType } from '@infrastructure/dtos/introduction';
import { BaseLayout } from '@presentation/layout/base';
import { Introduction } from '@presentation/features/introduction';

export default function IntroductionPage({
  introductionsData,
}: {
  introductionsData: IntroductionType[];
}) {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Introduction data={introductionsData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [introductionsData] = await Promise.all([getIntroductionsData()]);

  return {
    props: {
      introductionsData,
    },
  };
};
