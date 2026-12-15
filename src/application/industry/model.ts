import type { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';

export const INDUSTRY_TYPES = 'industryTypesRenew';
export const INDUSTRIES = 'industriesRenew';
export const INDUSTRY_SEED_MARKER = '__initialized_v1';
export const DEFAULT_INDUSTRY_TYPES: ProductTypeRenewType[] = [
  ['cafe-bakery', '카페/베이커리'],
  ['restaurant', '음식점'],
  ['beauty', '뷰티샵'],
  ['bar', '술집'],
  ['fitness', '피트니스'],
].map(([type, title], index) => ({
  id: `industry-${type}`, type, title, order: index + 1,
  createdAt: '2026-12-15T00:00:00.000Z', updatedAt: '2026-12-15T00:00:00.000Z',
}));

export function industryLink(type?: string): string {
  return type ? `/industry?type=${encodeURIComponent(type)}` : '/industry';
}

export function sortIndustryTypes(types: ProductTypeRenewType[]) {
  return [...types].sort((a, b) => a.order - b.order || a.type.localeCompare(b.type));
}
