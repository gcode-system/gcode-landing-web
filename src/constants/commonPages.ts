import type { CommonPageKey } from '@infrastructure/dtos/common_page';

export const COMMON_PAGE_KEYS: CommonPageKey[] = [
  'product',
  'program',
  'store',
  'introduction',
  'contact',
];

export const COMMON_PAGE_NAMES: Record<CommonPageKey, string> = {
  product: '제품소개',
  program: '프로그램소개',
  store: '설치사례',
  introduction: '사업소개',
  contact: '상담신청',
};
