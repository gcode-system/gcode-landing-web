import { COMPANY_NAME } from '@/constants/company';
import { getTitleData } from '@application/firebase/services/common';
import { getGreetingData } from '@application/firebase/services/greeting';
import { introMotionState } from '@application/recoil/IntroMotion';
import { TitleType } from '@infrastructure/dtos/common';
import { GreetingType } from '@infrastructure/dtos/greeting';
import { Greeting } from '@presentation/features/greeting';
import { BaseLayout } from '@presentation/layout/base';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';

export default function GreetingPage({
  titleData,
  data,
}: {
  titleData: TitleType | null;
  data: GreetingType;
}) {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);
  const pageTitle = titleData?.pageTitle || '대표인사말';

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, [setIsEndedIntroMotion]);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>
          {COMPANY_NAME} | {pageTitle}
        </title>
        <meta name="description" content={`${COMPANY_NAME} ${pageTitle}`} />
      </Head>

      <Greeting title={titleData} data={data} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const [titleData, data] = await Promise.all([
    getTitleData('greeting'),
    getGreetingData(),
  ]);

  return {
    props: {
      titleData,
      data,
    },
  };
};
