import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { ProgramTypeRenewType } from '@/infrastructure/dtos/program_type_renew';

export async function getProgramTypesData(): Promise<ProgramTypeRenewType[]> {
  try {
    const snapshot = await firebaseAdminDB
      .collection(CollectionEnum.PROGRAM_TYPES_RENEW)
      .orderBy('order', 'asc')
      .get();
    return snapshot.docs.map((doc) => doc.data() as ProgramTypeRenewType);
  } catch (error) {
    console.error('프로그램 구분 조회 실패, 기존 프로그램 탭으로 대체합니다.', error);
    return [];
  }
}
