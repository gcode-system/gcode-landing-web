import { ProgramRenewTypes } from '@infrastructure/dtos/program_renew';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { firebaseAdminDB } from 'initFirebaseAdmin';

export async function getProgramsData(): Promise<ProgramRenewTypes[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.PROGRAMS_RENEW)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as ProgramRenewTypes);
}
