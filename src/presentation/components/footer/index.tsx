import { useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { firebaseDB } from 'initFirebase';
import { useRecoilState, useRecoilValue } from 'recoil';
import { hamburgerState } from '@application/recoil/hamburger';
import { commonState } from '@application/recoil/common';
import { CommonTypes } from '@infrastructure/dtos/common';
import { container, hiddenContainer } from './styles';

export function Footer(): React.ReactNode {
  const isHamburgerOpen = useRecoilValue(hamburgerState);
  const [commonData, setCommonData] = useRecoilState(commonState);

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
    <footer className={`${container} ${isHamburgerOpen && hiddenContainer}`}>
      <h1>This is Footer Component !!!</h1>
      <h1>{commonData.company}</h1>
      <h1>{commonData.owner}</h1>
    </footer>
  );
}
