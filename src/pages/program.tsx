import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getProgramsData } from '@application/firebase/services/program';
import { ProgramTypes } from '@infrastructure/dtos/program';
import { BaseLayout } from '@presentation/layout/base';
import { Program } from '@presentation/features/program';

export default function ProgramPage({
  programsData,
}: {
  programsData: ProgramTypes[];
}) {
  const router = useRouter();
  const { type } = router.query;
  const validatedType = typeof type === 'string' ? type : 'food';
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Program type={validatedType} data={programsData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [programsData] = await Promise.all([getProgramsData()]);

  return {
    props: {
      programsData,
    },
  };
};
