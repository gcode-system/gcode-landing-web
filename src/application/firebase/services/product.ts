import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/home';
import { ProductType } from '@infrastructure/dtos/product';

export async function getProductData(): Promise<ProductType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.PRODUCT)
    // .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as ProductType);
}
