import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getStoresData } from '@application/firebase/services/store';
import { StoreType } from '@infrastructure/dtos/store';
import { BaseLayout } from '@presentation/layout/base';
import { Store } from '@presentation/features/store';

export default function StorePage({ storesData }: { storesData: StoreType[] }) {
  const router = useRouter();
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  const page = router.query.page
    ? parseInt(router.query.page as string, 10) - 1
    : 0;

  return (
    <BaseLayout usePaddingVertical={true}>
      <Store data={storesData} initialPage={page} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [storesData] = await Promise.all([getStoresData()]);

  return {
    props: {
      storesData,
    },
  };
};
