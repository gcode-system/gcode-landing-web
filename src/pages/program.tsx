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
import { ProgramRenewTypes } from '@infrastructure/dtos/program_renew';
import { ProgramTypeRenewType } from '@infrastructure/dtos/program_type_renew';
import { getProgramTypesData } from '@application/firebase/services/programType';
import { BaseLayout } from '@presentation/layout/base';
import { Program } from '@presentation/features/program';

export default function ProgramPage({
  titleData,
  programsData,
  programTypesData,
}: {
  titleData: TitleType;
  programsData: ProgramRenewTypes[];
  programTypesData: ProgramTypeRenewType[];
}) {
  const router = useRouter();
  const { type } = router.query;
  const validatedType = typeof type === 'string' ? type : (programTypesData[0]?.type || programsData[0]?.type || 'food');
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>{`${COMPANY_NAME} | 프로그램소개`}</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Program type={validatedType} title={titleData} data={programsData} programTypesData={programTypesData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const [titleData, programsData, programTypesData] = await Promise.all([
    getTitleData('program'),
    getProgramsData(),
    getProgramTypesData(),
  ]);

  return {
    props: {
      titleData,
      programsData,
      programTypesData,
    },
  };
};
