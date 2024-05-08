import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getCaseData } from '@application/firebase/services/case';
import { CaseType } from '@infrastructure/dtos/case';
import { BaseLayout } from '@presentation/layout/base';
import { Case } from '@presentation/features/case';

export default function CasePage({ caseData }: { caseData: CaseType[] }) {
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
      <Case data={caseData} initialPage={page} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [caseData] = await Promise.all([getCaseData()]);

  return {
    props: {
      caseData,
    },
  };
};
