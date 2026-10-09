import type { IntroductionType } from '@infrastructure/dtos/introduction';

/**
 * The admin page has up to four fixed rows. Rows with only an image and a
 * numeric badge (e.g. "4️⃣") are placeholders, not published content.
 * Keep the Firestore data intact; omit those rows only on the public page.
 */
export function hasIntroductionContent(item: IntroductionType): boolean {
  const detailFields = [
    item.subTitle_1,
    item.subTitle_2,
    item.desc_1,
    item.desc_2,
  ];

  if (detailFields.some((value) => typeof value === 'string' && value.trim())) {
    return true;
  }

  const title = typeof item.title === 'string' ? item.title.trim() : '';
  // Ignore a number-only title, including emoji keycaps such as 4️⃣.
  const titleWithoutKeycapMarks = title.replace(/[\uFE0F\u20E3\s]/g, '');
  return titleWithoutKeycapMarks.length > 0 && !/^\d+$/.test(titleWithoutKeycapMarks);
}

/** Desktop grid: 1, 2, 4 => two tracks; 3 => three tracks. */
export function getIntroductionColumnCount(visibleCount: number): 2 | 3 {
  return visibleCount === 3 ? 3 : 2;
}
