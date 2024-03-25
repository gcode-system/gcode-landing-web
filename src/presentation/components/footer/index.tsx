import { useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { firebaseDB } from 'initFirebase';
import { useRecoilState, useRecoilValue } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { CommonState } from '@application/recoil/common';
import { CommonTypes } from '@infrastructure/dtos/common';
import { Section } from '@presentation/components/section';
import { container } from './styles';

export function Footer(): React.ReactNode {
  const isHamburgerOpen = useRecoilValue(HamburgerState);
  const [commonData, setCommonData] = useRecoilState(CommonState);

  useEffect(() => {
    const fetchCommonData = async () => {
      try {
        const docRef = doc(firebaseDB, 'common', 'data');
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setCommonData(docSnap.data() as CommonTypes);
        }
      } catch (_error) {}
    };

    if (!commonData) {
      fetchCommonData();
    }
  }, [commonData]);

  if (!commonData) {
    return <></>;
  }

  return (
    <footer className={container(isHamburgerOpen)}>
      <Section>
        <h1>This is Footer Component !!!</h1>
        <h1>{commonData.company}</h1>
        <h1>{commonData.owner}</h1>
      </Section>
    </footer>
  );
}
