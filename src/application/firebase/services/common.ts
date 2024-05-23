import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { TitleType } from '@infrastructure/dtos/common';

export async function getTitleData(name: string): Promise<TitleType | null> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.TITLES)
    .where('name', '==', name)
    .get();

  if (dataRef.empty) {
    return null;
  }

  return dataRef.docs[0].data() as TitleType;
}
