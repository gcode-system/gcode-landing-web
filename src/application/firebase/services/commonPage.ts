import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import {
  CommonPageKey,
  CommonPageType,
} from '@infrastructure/dtos/common_page';
import { COMMON_PAGE_KEYS } from '@/constants/commonPages';

export function createEmptyCommonPageData(
  pageKey: CommonPageKey,
): CommonPageType {
  return {
    pageKey,
    faqTitle: 'FAQ',
    productTitle: '문의 상품 선택',
    inquiryEnabled: true,
    faqs: [],
    products: [],
    createdAt: '',
    updatedAt: '',
  };
}

export async function getCommonPageData(
  pageKey: CommonPageKey,
): Promise<CommonPageType> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.COMMON_PAGES)
    .doc(pageKey)
    .get();

  if (!dataRef.exists) {
    return createEmptyCommonPageData(pageKey);
  }

  const data = dataRef.data() as Partial<CommonPageType>;
  const faqTitle = data.faqTitle?.trim();

  return {
    ...createEmptyCommonPageData(pageKey),
    ...data,
    pageKey,
    // 기존 기본값으로 저장된 Q&A도 새 기본 명칭인 FAQ로 바로 노출합니다.
    faqTitle: !faqTitle || faqTitle === 'Q&A' ? 'FAQ' : faqTitle,
    inquiryEnabled:
      typeof data.inquiryEnabled === 'boolean' ? data.inquiryEnabled : true,
    faqs: Array.isArray(data.faqs) ? data.faqs : [],
    products: Array.isArray(data.products) ? data.products : [],
  };
}

export async function getCommonPagesData(): Promise<CommonPageType[]> {
  return Promise.all(
    COMMON_PAGE_KEYS.map((pageKey) => getCommonPageData(pageKey)),
  );
}
