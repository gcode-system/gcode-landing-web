import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { ProductType } from '@infrastructure/dtos/product';

export async function getIntroductionsData(): Promise<ProductType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.INTRODUCTIOS)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as ProductType);
}
