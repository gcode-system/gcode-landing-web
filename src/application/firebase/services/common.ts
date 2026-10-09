import { TitleType } from '@infrastructure/dtos/common';
import { STATIC_PAGE_TITLES } from '@/constants/pageTitles.generated';

/** Page headings are a one-time snapshot. No Firestore read on page visits. */
export async function getTitleData(name: string): Promise<TitleType | null> {
  return STATIC_PAGE_TITLES[name] ?? null;
}
