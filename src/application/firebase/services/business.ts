import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { BusinessType } from '@infrastructure/dtos/business';

export async function getBusinessesData(): Promise<BusinessType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.BUSINESSES)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as BusinessType);
}
