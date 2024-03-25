import { firebaseAdminDB } from 'initFirebaseAdmin';
import { MachinesTypes } from '@infrastructure/dtos/common';

export async function getMachinesData(): Promise<MachinesTypes[]> {
  const machinesRef = await firebaseAdminDB.collection('machines').get();
  return machinesRef.docs.map((doc) => doc.data() as MachinesTypes);
}
