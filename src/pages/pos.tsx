import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getPosData } from '@application/firebase/services/pos';
import { PosTypes } from '@infrastructure/dtos/pos';
import { BaseLayout } from '@presentation/layout/base';
import { Pos } from '@presentation/features/pos';

export default function PosPage({ posData }: { posData: PosTypes[] }) {
  const router = useRouter();
  const { type } = router.query;
  const validatedType = typeof type === 'string' ? type : 'food';
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Pos type={validatedType} data={posData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [posData] = await Promise.all([getPosData()]);

  return {
    props: {
      posData,
    },
  };
};
