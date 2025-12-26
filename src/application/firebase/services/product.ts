import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { ProductRenewType } from '@/infrastructure/dtos/product_renew';

export async function getProductsData(): Promise<ProductRenewType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.PRODUCTS_RENEW)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as ProductRenewType);
}
