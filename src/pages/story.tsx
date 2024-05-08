import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getStoryData } from '@application/firebase/services/story';
import { CaseType } from '@infrastructure/dtos/case';
import { BaseLayout } from '@presentation/layout/base';
import { Story } from '@presentation/features/story';

export default function StoryPage({ storyData }: { storyData: CaseType }) {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Story data={storyData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.query;

  if (typeof id !== 'string') {
    return {
      notFound: true,
    };
  }

  const storyData = await getStoryData(id);

  if (!storyData) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      storyData,
    },
  };
};
