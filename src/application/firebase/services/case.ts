import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/home';
import { CaseType } from '@infrastructure/dtos/case';

export async function getCaseData(): Promise<CaseType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.CASE)
    // .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as CaseType);
}
