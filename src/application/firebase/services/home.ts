import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/home';
import {
  CompareType,
  MapType,
  PartnerType,
  PointType,
  ReviewType,
  ServiceType,
  SolutionType,
  StoreType,
} from '@infrastructure/dtos/home';

export async function getSolutionData(): Promise<SolutionType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.SOLUTION)
    // .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as SolutionType);
}

export async function getServiceData(): Promise<ServiceType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.SERVICE)
    // .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as ServiceType);
}

export async function getPointData(): Promise<PointType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.POINT)
    // .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as PointType);
}

export async function getCompareData(): Promise<CompareType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.COMPARE)
    // .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as CompareType);
}

export async function getStoreData(): Promise<StoreType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.STORE)
    // .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as StoreType);
}

export async function getReviewData(): Promise<ReviewType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.REVIEW)
    // .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as ReviewType);
}

export async function getPartnerData(): Promise<PartnerType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.PARTNER)
    // .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as PartnerType);
}

export async function getMapData(): Promise<MapType> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.MAP)
    .limit(1)
    .get();

  return dataRef.docs[0].data() as MapType;
}
