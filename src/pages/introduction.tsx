import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getTitleData } from '@application/firebase/services/common';
import { getIntroductionsData } from '@application/firebase/services/introduction';
import { TitleType } from '@infrastructure/dtos/common';
import { IntroductionType } from '@infrastructure/dtos/introduction';
import { BaseLayout } from '@presentation/layout/base';
import { Introduction } from '@presentation/features/introduction';

export default function IntroductionPage({
  titleData,
  introductionsData,
}: {
  titleData: TitleType;
  introductionsData: IntroductionType[];
}) {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Introduction title={titleData} data={introductionsData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [titleData, introductionsData] = await Promise.all([
    getTitleData('introduction'),
    getIntroductionsData(),
  ]);

  return {
    props: {
      titleData,
      introductionsData,
    },
  };
};
