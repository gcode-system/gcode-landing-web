import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getStoriesData } from '@application/firebase/services/story';
import { StoreType } from '@infrastructure/dtos/store';
import { BaseLayout } from '@presentation/layout/base';
import { Story } from '@presentation/features/story';

export default function StoryPage({ storyData }: { storyData: StoreType }) {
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

  const storyData = await getStoriesData(id);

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
