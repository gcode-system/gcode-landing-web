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
  HomeMessageType,
  HomeMessageHeroType,
  HomeBannerType,
  HomeVendorType,
  HomeAdvantageType,
  HOME_REVIEW_SETTINGS_DOC_ID,
} from '@infrastructure/dtos/home';

export async function getHomeBannersData(): Promise<HomeBannerType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_BANNERS)
    .where('isVisible', '==', true)
    .orderBy('order', 'asc')
    .limit(3)
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomeBannerType);
}

export async function getHomeMessagesHeroData(): Promise<
  HomeMessageHeroType[]
> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_MESSAGES_HERO)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomeMessageHeroType);
}

export async function getHomeMessagesData(): Promise<HomeMessageType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_MESSAGES)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomeMessageType);
}

export async function getHomeAdvantageData(): Promise<HomeAdvantageType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_ADVANTAGE)
    // The public home uses data[0] only. Keep the first document in the
    // original Firestore document-ID order while avoiding unused reads.
    .limit(1)
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomeAdvantageType);
}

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
    // Home renders only the first two items (data.slice(0, 2)).
    .limit(2)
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

export async function getHomeReviewSectionVisibility(): Promise<boolean> {
  try {
    const settingsRef = await firebaseAdminDB
      .collection(CollectionEnum.HOME_REVIEWS)
      .doc(HOME_REVIEW_SETTINGS_DOC_ID)
      .get();

    if (!settingsRef.exists) return true;

    return settingsRef.data()?.isSectionVisible !== false;
  } catch (error) {
    console.error('Failed to load home review visibility settings:', error);
    return true;
  }
}

export async function getHomePartnersData(): Promise<HomePartnerType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_PARTNERS)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomePartnerType);
}

export async function getHomeVendorsData(): Promise<HomeVendorType[]> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.HOME_VENDORS)
    .orderBy('order', 'asc')
    .get();

  return dataRef.docs.map((doc) => doc.data() as HomeVendorType);
}
