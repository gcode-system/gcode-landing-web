import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import { BaseLayout } from '@presentation/layout/base';
import { Privacy } from '@presentation/features/privacy';

export default function PrivacyPage() {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(true);
  }, []);

  return (
    <BaseLayout usePaddingVertical={true}>
      <Privacy />
    </BaseLayout>
  );
}
