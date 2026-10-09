import type { ProgramRenewTypes } from '@/infrastructure/dtos/program_renew';
import type { ProgramTypeRenewType } from '@/infrastructure/dtos/program_type_renew';

export const normalizeProgramSlug = (value?: string): string =>
  String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/_+/g, '-')
    .replace(/[^a-z0-9가-힣-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

export const programName = (program: ProgramRenewTypes): string =>
  program.name?.trim() || program.title?.trim() || program.type;

export const programThumbnail = (program: ProgramRenewTypes): string =>
  program.thumbnailUrl || program.imgUrl || '';

/** Render existing imgUrl images inside the new editor without mutating Firestore on a GET. */
export const programEditorHtml = (program: ProgramRenewTypes): string => {
  const content = program.content || '';
  const legacyImage = program.imgUrl?.trim();
  if (!legacyImage || content.replace(/&amp;/g, '&').includes(legacyImage)) return content;
  if (!/^(https?:\/\/|\/)/i.test(legacyImage)) return content;
  const safeUrl = legacyImage.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return `<p><img src="${safeUrl}" alt="${programName(program).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')}" /></p>${content}`;
};

export const programRoots = (items: ProgramRenewTypes[], type: string) =>
  items.filter((item) => item.type === type && !item.parentId?.trim());

export const programChildren = (items: ProgramRenewTypes[], parent: ProgramRenewTypes) =>
  items.filter(
    (item) => item.id !== parent.id && item.type === parent.type &&
      (item.parentId === parent.id ||
        (!!normalizeProgramSlug(parent.slug) &&
          normalizeProgramSlug(item.parentId) === normalizeProgramSlug(parent.slug))),
  );

export const programParent = (items: ProgramRenewTypes[], child: ProgramRenewTypes) =>
  programRoots(items, child.type).find((parent) =>
    programChildren([child], parent).length > 0,
  ) || null;

export const programQueryKey = (item: ProgramRenewTypes) => item.slug || item.id;
export const programMatchesQuery = (item: ProgramRenewTypes, value: string) =>
  item.id === value ||
  (!!item.slug && normalizeProgramSlug(item.slug) === normalizeProgramSlug(value));

export const programTypeOptions = (
  programs: ProgramRenewTypes[],
  savedTypes: ProgramTypeRenewType[] = [],
): ProgramTypeRenewType[] => {
  const result = [...savedTypes].sort((a, b) => a.order - b.order);
  const used = new Set(result.map((item) => item.type));
  // Preserve old program tabs until the new programTypesRenew collection is populated.
  [...programs].sort((a, b) => a.order - b.order).forEach((item) => {
    if (!item.type || used.has(item.type)) return;
    result.push({
      id: `legacy-${item.type}`,
      type: item.type,
      title: item.title || item.type,
      order: Number(item.order) || 0,
      createdAt: item.createdAt || '',
      updatedAt: item.updatedAt || '',
    });
    used.add(item.type);
  });
  return result;
};
