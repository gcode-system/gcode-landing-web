import { COMPANY_NAME } from '@/constants/company';
import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { getTitleData } from '@application/firebase/services/common';
import { getProgramsData } from '@application/firebase/services/program';
import { TitleType } from '@infrastructure/dtos/common';
import { ProgramTypes } from '@infrastructure/dtos/program';
import { BaseLayout } from '@presentation/layout/base';
import { Program } from '@presentation/features/program';

export default function ProgramPage({
  titleData,
  programsData,
}: {
  titleData: TitleType;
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
      <Head>
        <title>{COMPANY_NAME} | 프로그램소개</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Program type={validatedType} title={titleData} data={programsData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [titleData, programsData] = await Promise.all([
    getTitleData('program'),
    getProgramsData(),
  ]);

  return {
    props: {
      titleData,
      programsData,
    },
  };
};
