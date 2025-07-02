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
        <title>비엔케이시스템 | 개인정보 처리방침</title>
        <meta
          name="description"
          content="비지니스 파트너의 믿을 수 있는 선택, 비엔케이시스템"
        />
      </Head>

      <Privacy />
    </BaseLayout>
  );
}
