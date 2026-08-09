import { COMPANY_NAME } from '@/constants/company';
import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getCommonPageData } from '@application/firebase/services/commonPage';
import { getTitleData } from '@application/firebase/services/common';
import { getStoresData } from '@application/firebase/services/store';
import { TitleType } from '@infrastructure/dtos/common';
import { CommonPageType } from '@infrastructure/dtos/common_page';
import { StoreType } from '@infrastructure/dtos/store';
import { BaseLayout } from '@presentation/layout/base';
import { CommonPageSection } from '@presentation/features/commonPage';
import { Store } from '@presentation/features/store';
import Head from 'next/head';

export default function StorePage({
  titleData,
  storesData,
  commonPageData,
}: {
  titleData: TitleType;
  storesData: StoreType[];
  commonPageData: CommonPageType;
}) {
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
      <Head>
        <title>{COMPANY_NAME} | 설치사례</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Store initialPage={page} title={titleData} data={storesData} />

      <CommonPageSection data={commonPageData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const [titleData, storesData, commonPageData] = await Promise.all([
    getTitleData('store'),
    getStoresData(),
    getCommonPageData('store'),
  ]);

  return {
    props: {
      titleData,
      storesData,
      commonPageData,
    },
  };
};
