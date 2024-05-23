import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getBusinessesData } from '@application/firebase/services/business';
import { BusinessType } from '@infrastructure/dtos/business';
import { BaseLayout } from '@presentation/layout/base';
import { Business } from '@presentation/features/business';

export default function IntroductionPage({
  businessesData,
}: {
  businessesData: BusinessType[];
}) {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Business data={businessesData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [businessesData] = await Promise.all([getBusinessesData()]);

  return {
    props: {
      businessesData,
    },
  };
};
