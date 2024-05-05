import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/home';
import { FaqTypes } from '@infrastructure/dtos/faq';

export async function getFaqData(): Promise<FaqTypes[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.FAQ)
    // .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as FaqTypes);
}
