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

  const request = Promise.all([
    getDocs(
      query(
        collection(firebaseDB, CollectionEnum.PRODUCT_TYPES_RENEW),
        orderBy('order', 'asc'),
      ),
    ),
    getDocs(
      query(
        collection(firebaseDB, CollectionEnum.PROGRAMS_RENEW),
        orderBy('order', 'asc'),
      ),
    ),
    getDocs(
      query(
        collection(firebaseDB, CollectionEnum.PROGRAM_TYPES_RENEW),
        orderBy('order', 'asc'),
      ),
    ),
  ]).then(([products, programs, programTypes]) =>
    createUserPages({
      productTypes: products.docs.map((doc) => doc.data() as ProductTypeRenewType),
      programs: programs.docs.map((doc) => doc.data() as ProgramRenewTypes),
      programTypes: programTypes.docs.map(
        (doc) => doc.data() as ProgramTypeRenewType,
      ),
    }),
  );

  inFlight = request;
  const clear = () => {
    if (inFlight === request) inFlight = null;
  };
  void request.then(clear, clear);

  return request;
}
