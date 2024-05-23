import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getTitleData } from '@application/firebase/services/common';
import { getBusinessesData } from '@application/firebase/services/business';
import { TitleType } from '@infrastructure/dtos/common';
import { BusinessType } from '@infrastructure/dtos/business';
import { BaseLayout } from '@presentation/layout/base';
import { Business } from '@presentation/features/business';

export default function BusinessPage({
  titleData,
  businessesData,
}: {
  titleData: TitleType;
  businessesData: BusinessType[];
}) {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Business title={titleData} data={businessesData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [titleData, businessesData] = await Promise.all([
    getTitleData('business'),
    getBusinessesData(),
  ]);

  return {
    props: {
      titleData,
      businessesData,
    },
  };
};
