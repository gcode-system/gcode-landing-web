import { firebaseAdminDB } from 'initFirebaseAdmin';
import type { ProductRenewType } from '@/infrastructure/dtos/product_renew';
import type { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
import { DEFAULT_INDUSTRY_TYPES, INDUSTRIES, INDUSTRY_TYPES, INDUSTRY_SEED_MARKER, sortIndustryTypes } from './model';

// The marker has no order field and is excluded from the ordered query.
// It remains after the administrator intentionally deletes every category.
export async function getIndustryTypes(initialize = false): Promise<ProductTypeRenewType[]> {
  const types = firebaseAdminDB.collection(INDUSTRY_TYPES);
  const marker = types.doc(INDUSTRY_SEED_MARKER);
  const ordered = types.orderBy('order', 'asc');
  if (initialize) {
    return firebaseAdminDB.runTransaction(async (tx) => {
      const [state, snapshot] = await Promise.all([tx.get(marker), tx.get(ordered)]);
      const existing = snapshot.docs.map((doc) => doc.data() as ProductTypeRenewType);
      if (state.exists) return sortIndustryTypes(existing);
      if (existing.length) {
        tx.set(marker, { initialized: true });
        return sortIndustryTypes(existing);
      }
      const now = new Date().toISOString();
      const defaults = DEFAULT_INDUSTRY_TYPES.map((item) => ({ ...item, createdAt: now, updatedAt: now }));
      defaults.forEach((item) => tx.set(types.doc(item.id), item));
      tx.set(marker, { initialized: true });
      return defaults;
    });
  }
  // Read both in a transaction to avoid inconsistent reads during first initialization.
  return firebaseAdminDB.runTransaction(async (tx) => {
    const [state, snapshot] = await Promise.all([tx.get(marker), tx.get(ordered)]);
    const existing = snapshot.docs.map((doc) => doc.data() as ProductTypeRenewType);
    return state.exists || existing.length ? sortIndustryTypes(existing) : DEFAULT_INDUSTRY_TYPES;
  });
}

export async function getIndustries(): Promise<ProductRenewType[]> {
  const snapshot = await firebaseAdminDB.collection(INDUSTRIES).orderBy('order', 'asc').get();
  return snapshot.docs.map((doc) => doc.data() as ProductRenewType);
}
