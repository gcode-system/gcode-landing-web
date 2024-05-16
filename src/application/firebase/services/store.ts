import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { StoreType } from '@infrastructure/dtos/store';

export async function getStoresData(): Promise<StoreType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.STORES)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as StoreType);
}
