import { ProgramTypes } from '@infrastructure/dtos/program';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { firebaseAdminDB } from 'initFirebaseAdmin';

export async function getProgramsData(): Promise<ProgramTypes[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.PROGRAMS_RENEW)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as ProgramTypes);
}
