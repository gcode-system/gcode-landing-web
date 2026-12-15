import { COMPANY_NAME } from '@/constants/company';
import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { BaseLayout } from '@presentation/layout/base';
import { Privacy } from '@presentation/features/privacy';
import Head from 'next/head';

export default function PrivacyPage() {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Head>
        <title>{`${COMPANY_NAME} | 개인정보 처리방침`}</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Privacy />
    </BaseLayout>
  );
}
