import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { StoreType } from '@infrastructure/dtos/store';

export async function getStoriesData(id: string): Promise<StoreType | null> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.STORES)
    .where('id', '==', id)
    .get();

  if (dataRef.empty) {
    return null;
  }

  return dataRef.docs[0].data() as StoreType;
}
