import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { FaqTypes } from '@infrastructure/dtos/faq';

export async function getFaqsData(): Promise<FaqTypes[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.FAQS)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as FaqTypes);
}
