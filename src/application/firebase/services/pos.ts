import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/home';
import { PosTypes } from '@infrastructure/dtos/pos';

export async function getPosData(): Promise<PosTypes[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.POS)
    // .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as PosTypes);
}
