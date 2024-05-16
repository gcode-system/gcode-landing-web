import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import {
  HomeServiceType,
  HomeSolutionType,
  HomeMeritType,
  HomeComparisonType,
  HomeStoreType,
  HomeReviewType,
  HomePartnerType,
} from '@infrastructure/dtos/home';

export async function getHomeSolutionsData(): Promise<HomeSolutionType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_SOLUTIONS)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomeSolutionType);
}

export async function getHomeServicesData(): Promise<HomeServiceType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_SERVICES)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomeServiceType);
}

export async function getHomeMeritsData(): Promise<HomeMeritType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_MERITS)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomeMeritType);
}

export async function getHomeComparisonsData(): Promise<HomeComparisonType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_COMPARISONS)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomeComparisonType);
}

export async function getHomeStoresData(): Promise<HomeStoreType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_STORES)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomeStoreType);
}

export async function getHomeReviewsData(): Promise<HomeReviewType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_REVIEWS)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomeReviewType);
}

export async function getHomePartnersData(): Promise<HomePartnerType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_PARTNERS)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomePartnerType);
}
