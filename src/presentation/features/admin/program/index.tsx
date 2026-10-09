import { ProgramRenewTypes } from '@/infrastructure/dtos/program_renew';
import { ProgramTypeRenewType } from '@/infrastructure/dtos/program_type_renew';
import { programName, programThumbnail, programTypeOptions } from '@presentation/features/program/model';
import { css } from '@emotion/react';
import { CollectionEnum } from '@infrastructure/enums/collections';
import {
  activeItem,
  alignCenterInput,
  alignLeftInput,
  alignLeftLabel,
  button,
  buttons,
  checkbox,
  container,
  createButton,
  deleteButton,
  form,
  header,
  hiddenInput,
  item,
  items,
  label,
  linkButton,
  table,
  th,
  updateButton,
} from '@presentation/assets/styles/common';
import { palette } from '@presentation/assets/styles/palette';
import { Grid } from '@presentation/components/grid';
import { Hr } from '@presentation/components/hr';
import Pagination from '@presentation/components/pagenation';
import dayjs from 'dayjs';
import {
  addDoc,
  collection,
  deleteDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from 'firebase/storage';
import { firebaseDB, firebaseStorage } from 'initFirebase';
import isEqual from 'lodash/isEqual';
import Link from 'next/link';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { BeatLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const itemsPerPage: number = 10;

const headerTemplate =
  '6rem 20rem 20rem 24rem minmax(16rem, 1fr) minmax(16rem, 1fr) 5.2rem auto';

const tableTemplate =
  '2.2rem 2.8rem 6rem 20rem 20rem 24rem minmax(16rem, 1fr) minmax(16rem, 1fr) 13.2rem 13.2rem 13.2rem 4rem';

const selectInput = css`
  padding: 0.8rem 0;
  border-bottom: 0.1rem solid rgba(0, 0, 0, 0.1);
  text-align: left;
`;

const nestedItem = css`
  ${item};
  flex-direction: column;
  align-items: stretch;
`;

const parentRow = css`
  width: 100%;
`;

const childRows = css`
  width: 100%;
  padding-left: 4rem;
  background: #eeeeee;
  border-top: 0.1rem solid #eeeeee;
`;

const childRow = css`
  position: relative;
  width: 100%;

  &:not(:last-child) {
    border-bottom: 0.1rem solid #eeeeee;
  }

  &::before {
    content: '↳';
    position: absolute;
    top: 50%;
    left: -1rem;
    transform: translateY(-50%);
    color: #2d5af0;
    font-weight: 700;
  }
`;

const normalizeSlug = (value?: string): string => {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/_+/g, '-')
    .replace(/[^a-z0-9가-힣-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
};

const normalizeType = (value?: string): string => {
  return String(value || '').trim();
};

const normalizeParentId = (value?: string): string => {
  return normalizeSlug(value);
};

const isRootProgram = (program: ProgramRenewTypes): boolean => {
  return !normalizeParentId(program.parentId);
};

const getParentOptionValue = (program: ProgramRenewTypes): string => {
  return program.id;
};

const normalizeProgramData = (program: ProgramRenewTypes): ProgramRenewTypes => {
  return {
    ...program,
    type: normalizeType(program.type),
    parentId: normalizeParentId(program.parentId),
    slug: normalizeSlug(program.slug),
    order: Number(program.order),
    name: programName(program),
    thumbnailUrl: programThumbnail(program),
  };
};

const isChildOfProgram = (
  childProgram: ProgramRenewTypes,
  parentProgram: ProgramRenewTypes,
): boolean => {
  const parentKey = normalizeParentId(childProgram.parentId);

  if (!parentKey) return false;

  return (
    parentKey === parentProgram.id ||
    parentKey === normalizeSlug(parentProgram.slug)
  );
};

const getChildCount = (
  programs: ProgramRenewTypes[],
  parentProgram: ProgramRenewTypes,
): number => {
  return programs.filter(
    (program) =>
      normalizeType(program.type) === normalizeType(parentProgram.type) &&
      isChildOfProgram(program, parentProgram),
  ).length;
};

const getChildPrograms = (
  programs: ProgramRenewTypes[],
  parentProgram: ProgramRenewTypes,
): ProgramRenewTypes[] => {
  return programs
    .filter(
      (program) =>
        normalizeType(program.type) === normalizeType(parentProgram.type) &&
        isChildOfProgram(program, parentProgram),
    )
    .sort((a, b) => a.order - b.order);
};

const getParentProgramList = (
  programs: ProgramRenewTypes[],
  type: string,
  excludedId?: string,
): ProgramRenewTypes[] => {
  return programs
    .filter(
      (program) =>
        program.id !== excludedId &&
        normalizeType(program.type) === normalizeType(type) &&
        isRootProgram(program),
    )
    .sort((a, b) => a.order - b.order);
};

const findParentProgram = (
  programs: ProgramRenewTypes[],
  program: ProgramRenewTypes,
): ProgramRenewTypes | null => {
  const parentKey = normalizeParentId(program.parentId);

  if (!parentKey) return null;

  return (
    programs.find(
      (item) =>
        item.id !== program.id &&
        normalizeType(item.type) === normalizeType(program.type) &&
        isRootProgram(item) &&
        (item.id === parentKey || normalizeSlug(item.slug) === parentKey),
    ) || null
  );
};

const getScopeParentKey = (
  programs: ProgramRenewTypes[],
  program: ProgramRenewTypes,
): string => {
  const parentProgram = findParentProgram(programs, program);

  return parentProgram ? parentProgram.id : '';
};

type DuplicatedSlugResult = {
  program: ProgramRenewTypes;
  duplicatedProgram: ProgramRenewTypes;
  slug: string;
  parentProgram: ProgramRenewTypes | null;
};

type SameSlugAsParentResult = {
  program: ProgramRenewTypes;
  parentProgram: ProgramRenewTypes;
  slug: string;
};

const findDuplicatedSlugProgram = (
  programs: ProgramRenewTypes[],
): DuplicatedSlugResult | null => {
  const slugMap = new Map<string, ProgramRenewTypes>();

  for (const program of programs) {
    const type = normalizeType(program.type);
    const parentKey = getScopeParentKey(programs, program);
    const slug = normalizeSlug(program.slug);

    if (!type || !slug) continue;

    const key = `${type}__${parentKey}__${slug}`;
    const savedProgram = slugMap.get(key);

    if (savedProgram && savedProgram.id !== program.id) {
      return {
        program,
        duplicatedProgram: savedProgram,
        slug,
        parentProgram: findParentProgram(programs, program),
      };
    }

    slugMap.set(key, program);
  }

  return null;
};

const findSameSlugAsParentProgram = (
  programs: ProgramRenewTypes[],
): SameSlugAsParentResult | null => {
  for (const program of programs) {
    const parentKey = normalizeParentId(program.parentId);
    const programSlug = normalizeSlug(program.slug);

    if (!parentKey || !programSlug) continue;

    if (parentKey === programSlug) {
      const parentProgram = findParentProgram(programs, program);

      return {
        program,
        parentProgram: parentProgram || program,
        slug: programSlug,
      };
    }

    const parentProgram = findParentProgram(programs, program);

    if (!parentProgram) continue;

    const parentSlug = normalizeSlug(parentProgram.slug);

    if (!parentSlug) continue;

    if (programSlug === parentSlug) {
      return {
        program,
        parentProgram,
        slug: programSlug,
      };
    }
  }

  return null;
};

const findInvalidParentProgram = (
  programs: ProgramRenewTypes[],
): ProgramRenewTypes | null => {
  for (const program of programs) {
    const parentKey = normalizeParentId(program.parentId);

    if (!parentKey) continue;

    const parentProgram = findParentProgram(programs, program);

    if (!parentProgram) {
      return program;
    }

    if (parentProgram.id === program.id) {
      return program;
    }

    if (!isRootProgram(parentProgram)) {
      return program;
    }

    if (normalizeType(parentProgram.type) !== normalizeType(program.type)) {
      return program;
    }

    if (getChildCount(programs, program) > 0) {
      return program;
    }
  }

  return null;
};

export function AdminProgram({
  initialData,
  programTypesData,
}: {
  initialData: ProgramRenewTypes[];
  programTypesData: ProgramTypeRenewType[];
}): React.ReactNode {
  const [data, setData] = useState<ProgramRenewTypes[]>(
    [...initialData].sort((a, b) => a.order - b.order),
  );
  const [changedData, setChangedData] = useState<
    Record<string, ProgramRenewTypes>
  >({});
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const [changedThumbnails, setChangedThumbnails] = useState<
    Record<string, File>
  >({});
  const [newThumbnailImage, setNewThumbnailImage] = useState<File | null>(null);

  const { register, reset, handleSubmit, setFocus, watch } =
    useForm<ProgramRenewTypes>();
  const watchedFields = watch();

  const watchedType = normalizeType(watchedFields.type);

  const sortedProgramTypes = useMemo(
    () => programTypeOptions(data, programTypesData),
    [data, programTypesData],
  );

  const newParentOptions = useMemo(() => {
    return getParentProgramList(data, watchedType);
  }, [data, watchedType]);

  const rootData = useMemo(() => {
    return data
      .filter((program) => isRootProgram(program))
      .sort((a, b) => a.order - b.order);
  }, [data]);

  const visibleData = rootData.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage,
  );

  const childCountMap = useMemo(() => {
    const map = new Map<string, number>();

    data.forEach((program) => {
      map.set(program.id, getChildCount(data, program));
    });

    return map;
  }, [data]);

  const isFormFilled = () => {
    return (
      newThumbnailImage &&
      watchedFields.type &&
      watchedFields.name &&
      watchedFields.order !== undefined &&
      watchedFields.order !== null
    );
  };

  const handlePaginationChange = (event: { selected: number }) => {
    setCurrentPage(event.selected);
    setChangedData({});
    setCheckedItems([]);
  };

  const confirmAction = (message: string): boolean => {
    return window.confirm(message);
  };

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    id: string,
  ) => {
    const { name, value } = event.target;
    const originalItem = data.find((d) => d.id === id);

    if (!originalItem) return;

    let updatedValue: string | number = value;

    if (name === 'order') {
      updatedValue = Number(value);
    }

    if (name === 'type') {
      updatedValue = normalizeType(value);
    }

    if (name === 'parentId') {
      updatedValue = normalizeParentId(value);
    }

    if (name === 'slug') {
      updatedValue = normalizeSlug(value);
    }

    const currentData = changedData[id] || originalItem;

    const updatedData = {
      ...currentData,
      [name]: updatedValue,
      ...(name === 'type' ? { parentId: '' } : {}),
    } as ProgramRenewTypes;

    if (isEqual(updatedData, originalItem)) {
      const newChangedData = { ...changedData };
      delete newChangedData[id];
      setChangedData(newChangedData);
    } else {
      setChangedData((prev) => ({
        ...prev,
        [id]: updatedData,
      }));
    }
  };

  const updateDocument = async (id: string, newData: ProgramRenewTypes) => {
    try {
      const q = query(
        collection(firebaseDB, CollectionEnum.PROGRAMS_RENEW),
        where('id', '==', id),
      );
      const querySnapshot = await getDocs(q);
      const dataRef = querySnapshot.docs[0];

      if (!dataRef) {
        toast.error('수정할 문서를 찾지 못했습니다.');
        return;
      }

      const updatedData = {
        ...normalizeProgramData(newData),
        updatedAt: dayjs().toISOString(),
      };

      await updateDoc(dataRef.ref, updatedData);

      setData((prevData) =>
        prevData
          .map((item) => (item.id === id ? { ...item, ...updatedData } : item))
          .sort((a, b) => a.order - b.order),
      );
    } catch (_error) {
      toast.error('문서 업데이트에 실패했습니다.');
      throw _error;
    }
  };

  const deleteImage = async (filePath: string) => {
    const imageRef = ref(firebaseStorage, filePath);

    try {
      await deleteObject(imageRef);
    } catch (_error) {}
  };

  const handleUpdateClick = async () => {
    if (isUpdating) return;

    if (
      checkedItems.length > 0 &&
      !confirmAction('선택하신 리스트가 초기화됩니다.\n계속하시겠습니까?')
    ) {
      return;
    }

    const preparedUpdates = Object.entries(changedData)
      .map(([id, itemData]) => {
        const originalItem = data.find((d) => d.id === id);

        if (!originalItem) return null;

        return {
          id,
          data: normalizeProgramData({
            ...originalItem,
            ...itemData,
          }),
        };
      })
      .filter(
        (item): item is { id: string; data: ProgramRenewTypes } => item !== null,
      );

    if (preparedUpdates.length === 0) return;

    const nextData = data.map((item) => {
      const changedItem = preparedUpdates.find(
        (updatedItem) => updatedItem.id === item.id,
      );

      return changedItem ? changedItem.data : item;
    });

    const sameSlugAsParentProgram = findSameSlugAsParentProgram(nextData);

    if (sameSlugAsParentProgram) {
      toast.error(
        `"${sameSlugAsParentProgram.program.name}"의 URL은 이미 있어요.\n다른 URL로 바꿔주세요.`,
      );
      return;
    }

    const invalidParentProgram = findInvalidParentProgram(nextData);

    if (invalidParentProgram) {
      toast.error(
        `"${invalidParentProgram.name}"의 상위 프로그램이 없어요.\n상위 프로그램을 다시 선택해주세요.`,
      );
      return;
    }

    const duplicatedSlugResult = findDuplicatedSlugProgram(nextData);

    if (duplicatedSlugResult) {
      toast.error(
        `"${duplicatedSlugResult.program.name}"의 URL은 이미 있어요.\n다른 URL로 바꿔주세요.`,
      );
      return;
    }

    setIsUpdating(true);

    const totalCount = preparedUpdates.length;
    let successCount = 0;
    let failedCount = 0;

    for (const { id, data: itemData } of preparedUpdates) {
      try {
        const index = data.findIndex((d) => d.id === id);
        const thumbnailFile = changedThumbnails[id];
        const updatedItemData = { ...itemData };

        if (thumbnailFile) {
          const thumbnailUrl = await imageUpdateAndGetUrl(thumbnailFile);
          updatedItemData.thumbnailUrl = thumbnailUrl;

          setChangedThumbnails((prev) => {
            const newChangedThumbnails = { ...prev };
            delete newChangedThumbnails[id];
            return newChangedThumbnails;
          });
        }

        await updateDocument(id, updatedItemData);
        successCount++;

        setChangedData((prevData) => {
          const newData = { ...prevData };
          delete newData[id];
          return newData;
        });
      } catch (error) {
        failedCount++;

        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    }

    setCheckedItems([]);

    if (successCount > 0) {
      toast.success(`${totalCount}개 중 ${successCount}개 수정 완료.`);
    }

    if (failedCount > 0) {
      toast.error(`${totalCount}개 중 ${failedCount}개 수정 실패.`);
    }

    setIsUpdating(false);
  };

  const handleCheckboxChange = (id: string, isChecked: boolean) => {
    setCheckedItems((prevSelectedItems) => {
      if (isChecked) {
        return [...prevSelectedItems, id];
      } else {
        return prevSelectedItems.filter((itemId) => itemId !== id);
      }
    });
  };

  const handleDeleteClick = async () => {
    if (isDeleting) return;

    const selectedSet = new Set(checkedItems);

    const remainingChild = data.find((program) => {
      const parentKey = normalizeParentId(program.parentId);

      if (!parentKey) return false;

      const parentProgram = data.find(
        (item) =>
          selectedSet.has(item.id) &&
          (item.id === parentKey || normalizeSlug(item.slug) === parentKey),
      );

      return !!parentProgram && !selectedSet.has(program.id);
    });

    if (remainingChild) {
      toast.error(
        `"${remainingChild.name}"의 상위 프로그램이 함께 삭제됩니다. 하위 프로그램도 같이 선택하거나 먼저 이동해주세요.`,
      );
      return;
    }

    const confirmation = window.confirm('선택하신 데이터를 지우시겠습니까?');
    if (!confirmation) return;

    setIsDeleting(true);

    try {
      for (const id of checkedItems) {
        const selectedData = data.find((item) => item.id === id);

        if (selectedData) {
          if (selectedData.thumbnailUrl) {
            await deleteImage(selectedData.thumbnailUrl);
          }
        }

        const q = query(
          collection(firebaseDB, CollectionEnum.PROGRAMS_RENEW),
          where('id', '==', selectedData?.id),
        );
        const querySnapshot = await getDocs(q);
        const dataRef = querySnapshot.docs[0];

        if (dataRef) {
          await deleteDoc(dataRef.ref);
        }
      }

      const newData = data.filter((item) => !checkedItems.includes(item.id));
      setData(newData);

      const newTotalPages = Math.ceil(
        newData.filter((program) => isRootProgram(program)).length /
          itemsPerPage,
      );

      if (currentPage >= newTotalPages) {
        setCurrentPage(Math.max(newTotalPages - 1, 0));
      }

      setCheckedItems([]);
      toast.success('데이터 삭제 완료.');
    } catch (_error) {
      toast.error('데이터 삭제 실패.');
    } finally {
      setIsDeleting(false);
    }
  };

  const imageUpdateAndGetUrl = async (file: File) => {
    const fileExtension = file.name.split('.').pop();
    const storageRef = ref(
      firebaseStorage,
      `${CollectionEnum.PROGRAMS_RENEW}/${Date.now()}.${fileExtension}`,
    );

    await uploadBytes(storageRef, file);

    return getDownloadURL(storageRef);
  };

  const handleThumbnailChange = (
    event: ChangeEvent<HTMLInputElement>,
    id: string,
  ) => {
    const file = event.target.files?.[0];
    const originalItem = data.find((d) => d.id === id);

    if (file && originalItem) {
      const imageUrl = URL.createObjectURL(file);

      setChangedThumbnails((prev) => ({ ...prev, [id]: file }));
      setChangedData((prev) => ({
        ...prev,
        [id]: {
          ...originalItem,
          ...prev[id],
          thumbnailUrl: imageUrl,
        },
      }));
    }
  };

  const handleNewThumbnailChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setNewThumbnailImage(file);
      setFocus('type');
    }
  };

  const uploadImageToStorage = async (file: File): Promise<string> => {
    const fileExtension = file.name.split('.').pop();
    const storageRef = ref(
      firebaseStorage,
      `${CollectionEnum.PROGRAMS_RENEW}/${Date.now()}.${fileExtension}`,
    );

    await uploadBytes(storageRef, file);

    return getDownloadURL(storageRef);
  };

  const handleAddBanner = async (formData: ProgramRenewTypes) => {
    if (isCreating) return;

    try {
      setIsCreating(true);

      if (!newThumbnailImage) {
        toast.error('이미지를 추가해주세요.');
        return;
      }

      const normalizedType = normalizeType(formData.type);
      const normalizedParentId = normalizeParentId(formData.parentId);
      const normalizedSlug = normalizeSlug(formData.slug);

      if (!normalizedType) {
        toast.error('프로그램구분을 선택해주세요.');
        return;
      }

      if (normalizedParentId) {
        const parentProgram = data.find(
          (item) =>
            normalizeType(item.type) === normalizedType &&
            isRootProgram(item) &&
            (item.id === normalizedParentId ||
              normalizeSlug(item.slug) === normalizedParentId),
        );

        if (!parentProgram) {
          toast.error('상위 프로그램이 없어요.\n상위 프로그램을 다시 선택해주세요.');
          return;
        }
      }

      const preparedNewData: ProgramRenewTypes = {
        ...formData,
        id: uuidv4(),
        type: normalizedType,
        parentId: normalizedParentId,
        slug: normalizedSlug,
        order: Number(formData.order),
        createdAt: dayjs().toISOString(),
        updatedAt: dayjs().toISOString(),
        thumbnailUrl: '',
        faqTitle: 'FAQ',
        faqs: [],
        inquiryEnabled: true,
      };

      const nextData = [...data, preparedNewData];

      const sameSlugAsParentProgram = findSameSlugAsParentProgram(nextData);

      if (sameSlugAsParentProgram) {
        toast.error(
          `"${sameSlugAsParentProgram.program.name}"의 URL은 이미 있어요.\n다른 URL로 바꿔주세요.`,
        );
        return;
      }

      const duplicatedSlugResult = findDuplicatedSlugProgram(nextData);

      if (duplicatedSlugResult) {
        toast.error(
          `"${duplicatedSlugResult.program.name}"의 URL은 이미 있어요.\n다른 URL로 바꿔주세요.`,
        );
        return;
      }

      const thumbnailUrl = await uploadImageToStorage(newThumbnailImage);
      const now = dayjs().toISOString();

      const newData: ProgramRenewTypes = {
        ...preparedNewData,
        createdAt: now,
        updatedAt: now,
        thumbnailUrl,
      };

      await addDoc(
        collection(firebaseDB, CollectionEnum.PROGRAMS_RENEW),
        newData,
      );

      setData((prevData) =>
        [...prevData, newData].sort((a, b) => a.order - b.order),
      );

      toast.success('데이터 추가 완료.');
      setNewThumbnailImage(null);
      reset();

      setTimeout(() => {
        setFocus('type');
      }, 0);
    } catch (_error) {
      toast.error('데이터 추가 실패.');
    } finally {
      setIsCreating(false);
    }
  };

  useEffect(() => {
    setFocus('type');
  }, [setFocus]);

  return (
    <div css={container}>
      <div css={header}>
        <form css={form} onSubmit={handleSubmit(handleAddBanner)}>
          <Grid template={headerTemplate} isWithPaddingHorizontal={false}>
            <label
              htmlFor="new-thumbnail-image"
              css={label}
              style={{
                background: `${
                  newThumbnailImage
                    ? `url(${URL.createObjectURL(
                        newThumbnailImage,
                      )}) no-repeat center center/contain`
                    : '#EEEEEE'
                }`,
              }}
            />
            <input
              id="new-thumbnail-image"
              type="file"
              onChange={handleNewThumbnailChange}
              accept="image/*"
              css={hiddenInput}
            />

            <select {...register('type', { required: true })} css={selectInput}>
              <option value="">프로그램구분 선택</option>
              {sortedProgramTypes.map((programType) => (
                <option key={programType.id} value={programType.type}>
                  {programType.title}
                </option>
              ))}
            </select>

            <select {...register('parentId')} css={selectInput}>
              <option value="">상위 프로그램 없음</option>
              {newParentOptions.map((parentProgram) => (
                <option
                  key={parentProgram.id}
                  value={getParentOptionValue(parentProgram)}
                >
                  {parentProgram.name}
                </option>
              ))}
            </select>

            <input
              {...register('slug')}
              placeholder="URL 주소값 선택 예: smt-t266"
            />

            <input
              {...register('name', { required: true })}
              placeholder="이름"
            />

            <input
              {...register('desc')}
              placeholder="설명"
            />

            <input
              type="number"
              {...register('order', { required: true, valueAsNumber: true })}
              placeholder="순서"
              css={alignCenterInput}
            />

            <input type="submit" css={hiddenInput} />

            <button
              type="submit"
              css={css`
                ${button};
                ${createButton};
              `}
              disabled={!isFormFilled()}
            >
              {isCreating ? (
                <BeatLoader margin={2.2} size={5} color={palette.white} />
              ) : (
                <span>추가</span>
              )}
            </button>
          </Grid>
        </form>

        <div css={buttons}>
          <button
            onClick={handleUpdateClick}
            css={css`
              ${button};
              ${updateButton};
            `}
            disabled={Object.keys(changedData).length === 0}
          >
            {isUpdating ? (
              <BeatLoader margin={2.2} size={5} color={palette.white} />
            ) : (
              <span>수정</span>
            )}
          </button>

          <button
            onClick={handleDeleteClick}
            css={css`
              ${button};
              ${deleteButton};
            `}
            disabled={checkedItems.length === 0}
          >
            {isDeleting ? (
              <BeatLoader margin={2.2} size={5} color={palette.white} />
            ) : (
              <span>삭제</span>
            )}
          </button>
        </div>
      </div>

      <Hr />

      <div css={table}>
        <div css={th}>
          <Grid template={tableTemplate}>
            <span></span>
            <span></span>
            <span>썸네일</span>
            <span css={alignLeftLabel}>프로그램구분</span>
            <span css={alignLeftLabel}>상위 프로그램</span>
            <span css={alignLeftLabel}>URL 주소값</span>
            <span css={alignLeftLabel}>이름</span>
            <span css={alignLeftLabel}>설명</span>
            <span>상세 페이지 수정</span>
            <span>FAQ 관리</span>
            <span>문의 프로그램 관리</span>
            <span>순서</span>
          </Grid>
        </div>

        <ul
          css={css`
            ${items};
            display: flex;
            flex-direction: column;
            height: auto;
            min-height: 100%;
          `}
        >
          {visibleData.map((program, index) => {
            const currentProgram = changedData[program.id] || program;
            const currentType = normalizeType(currentProgram.type);
            const currentParentId = normalizeParentId(currentProgram.parentId);
            const hasChildren = (childCountMap.get(program.id) || 0) > 0;
            const parentOptions = getParentProgramList(
              data,
              currentType,
              program.id,
            );
            const children = getChildPrograms(data, program);

            return (
              <li
                key={program.id}
                css={css`
                  ${nestedItem};
                  ${changedData[program.id] ? activeItem : ''}
                `}
              >
                <div css={parentRow}>
                  <Grid template={tableTemplate} useLargePadding>
                    <input
                      type="checkbox"
                      checked={checkedItems.includes(program.id)}
                      onChange={(event) =>
                        handleCheckboxChange(program.id, event.target.checked)
                      }
                      css={checkbox}
                    />

                    <span>{currentPage * itemsPerPage + index + 1}.</span>

                    <label
                      htmlFor={`thumbnail-image-${program.id}`}
                      css={label}
                      style={{
                        background: `${
                          changedData[program.id]?.thumbnailUrl ||
                          (program.thumbnailUrl || program.imgUrl)
                            ? `url(${
                                changedData[program.id]?.thumbnailUrl ||
                                (program.thumbnailUrl || program.imgUrl)
                              }) no-repeat center center/contain`
                            : '#EEEEEE'
                        }`,
                      }}
                    />
                    <input
                      id={`thumbnail-image-${program.id}`}
                      type="file"
                      onChange={(event) =>
                        handleThumbnailChange(event, program.id)
                      }
                      css={hiddenInput}
                    />

                    <select
                      name="type"
                      value={currentType}
                      onChange={(event) => handleInputChange(event, program.id)}
                      css={selectInput}
                      disabled={hasChildren}
                      title={
                        hasChildren
                          ? '하위 프로그램이 있는 항목은 프로그램구분을 변경할 수 없습니다.'
                          : ''
                      }
                    >
                      <option value="">프로그램구분 선택</option>
                      {sortedProgramTypes.map((programType) => (
                        <option key={programType.id} value={programType.type}>
                          {programType.title}
                        </option>
                      ))}
                    </select>

                    <select
                      name="parentId"
                      value={currentParentId}
                      onChange={(event) => handleInputChange(event, program.id)}
                      css={selectInput}
                      disabled={hasChildren}
                      title={
                        hasChildren
                          ? '하위 프로그램이 있는 항목은 상위 프로그램을 지정할 수 없습니다.'
                          : ''
                      }
                    >
                      <option value="">상위 프로그램 없음</option>
                      {parentOptions.map((parentProgram) => (
                        <option
                          key={parentProgram.id}
                          value={getParentOptionValue(parentProgram)}
                        >
                          {parentProgram.name}
                        </option>
                      ))}
                    </select>

                    <input
                      type="text"
                      name="slug"
                      defaultValue={program.slug || ''}
                      placeholder="예: smt-t266"
                      onChange={(event) => handleInputChange(event, program.id)}
                      css={alignLeftInput}
                    />

                    <input
                      type="text"
                      name="name"
                      defaultValue={program.name || program.title || ""}
                      onChange={(event) => handleInputChange(event, program.id)}
                      css={alignLeftInput}
                    />

                    <input
                      type="text"
                      name="desc"
                      defaultValue={program.desc}
                      onChange={(event) => handleInputChange(event, program.id)}
                      css={alignLeftInput}
                    />

                    <Link
                      href={`/admin/program/${program.id}`}
                      css={linkButton}
                    >
                      <span>상세 페이지 수정</span>
                    </Link>

                    <Link href={`/admin/program/${program.id}/faq`} css={linkButton}>
                      <span>FAQ 관리</span>
                    </Link>

                    <Link href={`/admin/program/${program.id}/inquiry`} css={linkButton}>
                      <span>문의 프로그램 관리</span>
                    </Link>

                    <input
                      type="number"
                      name="order"
                      defaultValue={program.order}
                      onChange={(event) => handleInputChange(event, program.id)}
                    />
                  </Grid>
                </div>

                {children.length > 0 && (
                  <div css={childRows}>
                    {children.map((childProgram, childIndex) => {
                      const currentChildProgram =
                        changedData[childProgram.id] || childProgram;
                      const currentChildType = normalizeType(
                        currentChildProgram.type,
                      );
                      const currentChildParentId = normalizeParentId(
                        currentChildProgram.parentId,
                      );
                      const childParentOptions = getParentProgramList(
                        data,
                        currentChildType,
                        childProgram.id,
                      );

                      return (
                        <div
                          key={childProgram.id}
                          css={css`
                            ${childRow};
                            ${changedData[childProgram.id] ? activeItem : ''}
                          `}
                        >
                          <Grid template={tableTemplate} useLargePadding>
                            <input
                              type="checkbox"
                              checked={checkedItems.includes(childProgram.id)}
                              onChange={(event) =>
                                handleCheckboxChange(
                                  childProgram.id,
                                  event.target.checked,
                                )
                              }
                              css={checkbox}
                            />

                            <span>
                              {currentPage * itemsPerPage + index + 1}-
                              {childIndex + 1}.
                            </span>

                            <label
                              htmlFor={`thumbnail-image-${childProgram.id}`}
                              css={label}
                              style={{
                                background: `${
                                  changedData[childProgram.id]?.thumbnailUrl ||
                                  (childProgram.thumbnailUrl || childProgram.imgUrl)
                                    ? `url(${
                                        changedData[childProgram.id]
                                          ?.thumbnailUrl ||
                                        (childProgram.thumbnailUrl || childProgram.imgUrl)
                                      }) no-repeat center center/contain`
                                    : '#EEEEEE'
                                }`,
                              }}
                            />
                            <input
                              id={`thumbnail-image-${childProgram.id}`}
                              type="file"
                              onChange={(event) =>
                                handleThumbnailChange(event, childProgram.id)
                              }
                              css={hiddenInput}
                            />

                            <select
                              name="type"
                              value={currentChildType}
                              onChange={(event) =>
                                handleInputChange(event, childProgram.id)
                              }
                              css={selectInput}
                            >
                              <option value="">프로그램구분 선택</option>
                              {sortedProgramTypes.map((programType) => (
                                <option
                                  key={programType.id}
                                  value={programType.type}
                                >
                                  {programType.title}
                                </option>
                              ))}
                            </select>

                            <select
                              name="parentId"
                              value={currentChildParentId}
                              onChange={(event) =>
                                handleInputChange(event, childProgram.id)
                              }
                              css={selectInput}
                            >
                              <option value="">상위 프로그램 없음</option>
                              {childParentOptions.map((parentProgram) => (
                                <option
                                  key={parentProgram.id}
                                  value={getParentOptionValue(parentProgram)}
                                >
                                  {parentProgram.name}
                                </option>
                              ))}
                            </select>

                            <input
                              type="text"
                              name="slug"
                              defaultValue={childProgram.slug || ''}
                              placeholder="예: delivery"
                              onChange={(event) =>
                                handleInputChange(event, childProgram.id)
                              }
                              css={alignLeftInput}
                            />

                            <input
                              type="text"
                              name="name"
                              defaultValue={childProgram.name || childProgram.title || ""}
                              onChange={(event) =>
                                handleInputChange(event, childProgram.id)
                              }
                              css={alignLeftInput}
                            />

                            <input
                              type="text"
                              name="desc"
                              defaultValue={childProgram.desc}
                              onChange={(event) =>
                                handleInputChange(event, childProgram.id)
                              }
                              css={alignLeftInput}
                            />

                            <Link
                              href={`/admin/program/${childProgram.id}`}
                              css={linkButton}
                            >
                              <span>상세 페이지 수정</span>
                            </Link>

                            <Link href={`/admin/program/${childProgram.id}/faq`} css={linkButton}>
                              <span>FAQ 관리</span>
                            </Link>

                            <Link href={`/admin/program/${childProgram.id}/inquiry`} css={linkButton}>
                              <span>문의 프로그램 관리</span>
                            </Link>

                            <input
                              type="number"
                              name="order"
                              defaultValue={childProgram.order}
                              onChange={(event) =>
                                handleInputChange(event, childProgram.id)
                              }
                            />
                          </Grid>
                        </div>
                      );
                    })}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {rootData.length > itemsPerPage && (
        <Pagination
          totalPages={Math.ceil(rootData.length / itemsPerPage)}
          currentPage={currentPage}
          onPageChange={handlePaginationChange}
        />
      )}
    </div>
  );
}
