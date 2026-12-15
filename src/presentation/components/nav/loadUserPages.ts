import { DEFAULT_INDUSTRY_TYPES } from '@/application/industry/model';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { firebaseDB } from 'initFirebase';
import type { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
import type { ProgramRenewTypes } from '@/infrastructure/dtos/program_renew';
import type { ProgramTypeRenewType } from '@/infrastructure/dtos/program_type_renew';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { createUserPages } from '@infrastructure/data/pages/user';
import type { UserPageTypes } from '@infrastructure/data/pages/user/types';

// Share an *in-flight* request between the desktop and mobile navigation.
// Do not cache completed results: an admin's menu edits still become visible
// on the next mount, just as they did before this optimization.
let inFlight: Promise<UserPageTypes[]> | null = null;

export function loadUserNavigationPages(): Promise<UserPageTypes[]> {
  if (inFlight) return inFlight;

  const readCollection = async <T,>(name: CollectionEnum): Promise<T[]> => {
    try {
      const snapshot = await getDocs(query(collection(firebaseDB, name), orderBy('order', 'asc')));
      return snapshot.docs.map((doc) => doc.data() as T);
    } catch (error) {
      console.error('Navigation collection read failed', name, error);
      return [];
    }
  };
  const request = Promise.all([
    fetch('/api/industry/types', { cache: 'no-store' }).then(async (res) => {
      if (!res.ok) throw new Error('Industry navigation read failed');
      return await res.json() as ProductTypeRenewType[];
    }).catch(() => DEFAULT_INDUSTRY_TYPES),
    readCollection<ProductTypeRenewType>(CollectionEnum.PRODUCT_TYPES_RENEW),
    readCollection<ProgramRenewTypes>(CollectionEnum.PROGRAMS_RENEW),
    readCollection<ProgramTypeRenewType>(CollectionEnum.PROGRAM_TYPES_RENEW),
  ]).then(([industryTypes, productTypes, programs, programTypes]) =>
    createUserPages({ industryTypes, productTypes, programs, programTypes }),
  );

  inFlight = request;
  const clear = () => {
    if (inFlight === request) inFlight = null;
  };
  void request.then(clear, clear);

  return request;
}
