import { firebaseAdminDB } from 'initFirebaseAdmin';
import { ProgramTypes } from '@infrastructure/dtos/program';
import { CollectionEnum } from '@infrastructure/enums/collections';

export async function getProgramsData(): Promise<ProgramTypes[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.PROGRAMS)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as ProgramTypes);
}
