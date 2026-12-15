import { COMPANY_NAME } from '@/constants/company';
import { useEffect } from 'react';
import Head from 'next/head';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { BaseLayout } from '@presentation/layout/base';
import { Policy } from '@presentation/features/policy';

export default function PolicyPage() {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>{`${COMPANY_NAME} | 서비스 이용약관`}</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Policy />
    </BaseLayout>
  );
}
