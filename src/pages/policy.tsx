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
        <title>비엔케이시스템 | 서비스 이용약관</title>
        <meta
          name="description"
          content="비지니스 파트너의 믿을 수 있는 선택, 비엔케이시스템"
        />
      </Head>

      <Policy />
    </BaseLayout>
  );
}
