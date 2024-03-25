import { firebaseAdminDB } from 'initFirebaseAdmin';
import { HistoriesTypes } from '@infrastructure/dtos/home';

export async function getHistoriesData(): Promise<HistoriesTypes[]> {
  const historiesRef = await firebaseAdminDB.collection('histories').get();
  return historiesRef.docs.map((doc) => doc.data() as HistoriesTypes);
}
