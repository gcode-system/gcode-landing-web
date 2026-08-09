import { COMPANY_NAME } from '@/constants/company';
import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getCommonPageData } from '@application/firebase/services/commonPage';
import { getTitleData } from '@application/firebase/services/common';
import { getProgramsData } from '@application/firebase/services/program';
import { TitleType } from '@infrastructure/dtos/common';
import { CommonPageType } from '@infrastructure/dtos/common_page';
import { ProgramTypes } from '@infrastructure/dtos/program';
import { BaseLayout } from '@presentation/layout/base';
import { CommonPageSection } from '@presentation/features/commonPage';
import { Program } from '@presentation/features/program';

export default function ProgramPage({
  titleData,
  programsData,
  commonPageData,
}: {
  titleData: TitleType;
  programsData: ProgramTypes[];
  commonPageData: CommonPageType;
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
      <Head>
        <title>{COMPANY_NAME} | 프로그램소개</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Program type={validatedType} title={titleData} data={programsData} />

      <CommonPageSection data={commonPageData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const [titleData, programsData, commonPageData] = await Promise.all([
    getTitleData('program'),
    getProgramsData(),
    getCommonPageData('program'),
  ]);

  return {
    props: {
      titleData,
      programsData,
      commonPageData,
    },
  };
};
