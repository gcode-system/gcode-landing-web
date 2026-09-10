export type HomeBannerType = {
  id: string;
  name: string;
  imgUrl: string;
  order: number;
  isVisible: boolean;
  createdAt: string;
  updatedAt: string;
};

export type HomeMessageHeroType = {
  id: string;
  message_1?: string;
  message_2?: string;
  message_3?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};

export type HomeMessageType = {
  id: string;
  imgUrl: string;
  title: string;
  message: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};

export type HomeAdvantageType = {
  id: string;
  desktopContentBeforeReview?: string;
  desktopContentAfterReview?: string;
  mobileContentBeforeReview?: string;
  mobileContentAfterReview?: string;
  desktopContent?: string;
  mobileContent?: string;
  content?: string;
  desktopImgUrl?: string;
  mobileImgUrl?: string;
  createdAt: string;
  updatedAt: string;
};

export type HomeSolutionType = {
  id: string;
  imgUrl: string;
  type: string;
  title: string;
  desc: string;
  order: number;
  href: string;
  createdAt: string;
  updatedAt: string;
};

export type HomeServiceType = {
  id: string;
  imgUrl: string;
  title: string;
  desc: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};

export type HomeMeritType = {
  id: string;
  imgUrl: string;
  title: string;
  desc: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};

export type HomeComparisonType = {
  id: string;
  title: string;
  desc: string;
  item_1_title: string;
  item_1_desc: string;
  item_2_title: string;
  item_2_desc: string;
  item_3_title: string;
  item_3_desc: string;
  item_4_title: string;
  item_4_desc: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};

export type HomeStoreType = {
  id: string;
  type: string;
  name: string;
  imgUrl: string;
  href: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};

export const HOME_REVIEW_SETTINGS_DOC_ID = 'review-section-settings';

export type HomeReviewType = {
  id: string;
  name: string;
  comment: string;
  href?: string;
  imgUrl?: string;
  logoImgUrl?: string;
  representative?: string;
  rating?: string; // legacy field kept for existing Firestore documents
  order: number;
  createdAt: string;
  updatedAt: string;
};

export type HomePartnerType = {
  id: string;
  name: string;
  imgUrl: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};

export type HomeVendorType = {
  id: string;
  name: string;
  imgUrl: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};
