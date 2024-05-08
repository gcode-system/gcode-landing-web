import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/home';
import { CaseType } from '@infrastructure/dtos/case';

export async function getStoryData(id: string): Promise<CaseType | null> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.CASE)
    .where('id', '==', id)
    .get();

  if (dataRef.empty) {
    return null;
  }

  return dataRef.docs[0].data() as CaseType;
}
