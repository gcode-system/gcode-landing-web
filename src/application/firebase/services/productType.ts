import { collection, getDocs } from 'firebase/firestore';
import { firebaseDB } from 'initFirebase';
import { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';

const PRODUCT_TYPES_RENEW_COLLECTION = 'productTypesRenew';

export const getProductTypesData = async (): Promise<
  ProductTypeRenewType[]
> => {
  const querySnapshot = await getDocs(
    collection(firebaseDB, PRODUCT_TYPES_RENEW_COLLECTION),
  );

  return querySnapshot.docs
    .map((doc) => doc.data() as ProductTypeRenewType)
    .sort((a, b) => a.order - b.order);
};