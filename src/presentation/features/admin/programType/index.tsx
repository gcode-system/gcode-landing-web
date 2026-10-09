import { ChangeEvent, useEffect, useState } from 'react';
import isEqual from 'lodash/isEqual';
import { v4 as uuidv4 } from 'uuid';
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
import { firebaseDB } from 'initFirebase';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { BeatLoader } from 'react-spinners';
import { css } from '@emotion/react';
import { ProgramTypeRenewType } from '@/infrastructure/dtos/program_type_renew';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { Grid } from '@presentation/components/grid';
import { Hr } from '@presentation/components/hr';
import Pagination from '@presentation/components/pagenation';
import { palette } from '@presentation/assets/styles/palette';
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
  table,
  th,
  updateButton,
} from '@presentation/assets/styles/common';

const itemsPerPage: number = 10;
const headerTemplate = 'minmax(16rem, 1fr) minmax(16rem, 2fr) 5.2rem auto';
const tableTemplate =
  '2.2rem 2.8rem minmax(16rem, 1fr) minmax(16rem, 2fr) 4rem';

const normalizeType = (value?: string): string => {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/_+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
};

const normalizeProgramTypeData = (
  programType: ProgramTypeRenewType,
): ProgramTypeRenewType => {
  return {
    ...programType,
    type: normalizeType(programType.type),
    title: String(programType.title || '').trim(),
    order: Number(programType.order),
  };
};

const findDuplicatedType = (
  programTypes: ProgramTypeRenewType[],
): ProgramTypeRenewType | null => {
  const typeMap = new Map<string, string>();

  for (const programType of programTypes) {
    const type = normalizeType(programType.type);

    if (!type) continue;

    const savedId = typeMap.get(type);

    if (savedId && savedId !== programType.id) {
      return programType;
    }

    typeMap.set(type, programType.id);
  }

  return null;
};

export function AdminProgramType({
  initialData,
  legacyTypes,
}: {
  initialData: ProgramTypeRenewType[];
  legacyTypes: ProgramTypeRenewType[];
}): React.ReactNode {
  const [data, setData] = useState<ProgramTypeRenewType[]>(
    [...initialData].sort((a, b) => a.order - b.order),
  );
  const [changedData, setChangedData] = useState<
    Record<string, ProgramTypeRenewType>
  >({});
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [isImporting, setIsImporting] = useState(false);

  const { register, reset, handleSubmit, setFocus, watch } =
    useForm<ProgramTypeRenewType>();
  const watchedFields = watch();

  const isFormFilled = () => {
    return (
      watchedFields.type &&
      watchedFields.title &&
      watchedFields.order !== undefined &&
      watchedFields.order !== null
    );
  };

  const handlePaginationChange = (event: { selected: number }) => {
    setCurrentPage(event.selected);
    setChangedData({});
    setCheckedItems([]);
  };

  const visibleData = data.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage,
  );

  const confirmAction = (message: string): boolean => {
    return window.confirm(message);
  };

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement>,
    id: string,
  ) => {
    const { name, value } = event.target;
    const originalItem = data.find((d) => d.id === id);

    if (!originalItem) return;

    let updatedValue: string | number = value;

    if (name === 'type') {
      updatedValue = normalizeType(value);
    }

    if (name === 'title') {
      updatedValue = value.trim();
    }

    if (name === 'order') {
      updatedValue = Number(value);
    }

    const currentData = changedData[id] || originalItem;
    const updatedData = {
      ...currentData,
      [name]: updatedValue,
    } as ProgramTypeRenewType;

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

  const updateDocument = async (id: string, newData: ProgramTypeRenewType) => {
    try {
      const q = query(
        collection(firebaseDB, CollectionEnum.PROGRAM_TYPES_RENEW),
        where('id', '==', id),
      );
      const querySnapshot = await getDocs(q);
      const dataRef = querySnapshot.docs[0];

      if (!dataRef) {
        toast.error('수정할 문서를 찾지 못했습니다.');
        return;
      }

      const updatedData = {
        ...normalizeProgramTypeData(newData),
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
          data: normalizeProgramTypeData({
            ...originalItem,
            ...itemData,
          }),
        };
      })
      .filter(
        (item): item is { id: string; data: ProgramTypeRenewType } =>
          item !== null,
      );

    if (preparedUpdates.length === 0) return;

    const nextData = data.map((item) => {
      const changedItem = preparedUpdates.find(
        (updatedItem) => updatedItem.id === item.id,
      );

      return changedItem ? changedItem.data : item;
    });

    const duplicatedType = findDuplicatedType(nextData);

    if (duplicatedType) {
      toast.error(`"${duplicatedType.title}"의 타입 영문 값이 중복됩니다.`);
      return;
    }

    for (const { id, data: update } of preparedUpdates) {
      const old = data.find((candidate) => candidate.id === id);
      if (old && update.type !== old.type) {
        const inUse = await getDocs(query(
          collection(firebaseDB, CollectionEnum.PROGRAMS_RENEW),
          where('type', '==', old.type),
        ));
        if (!inUse.empty) {
          toast.error(`"${old.title}" 구분에 프로그램이 있어 영문 타입을 변경할 수 없습니다.`);
          return;
        }
      }
    }

    setIsUpdating(true);

    const totalCount = preparedUpdates.length;
    let successCount = 0;
    let failedCount = 0;

    for (const { id, data: itemData } of preparedUpdates) {
      try {
        await updateDocument(id, itemData);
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

    for (const id of checkedItems) {
      const saved = data.find((item) => item.id === id);
      if (!saved) continue;
      try {
        const inUse = await getDocs(query(
          collection(firebaseDB, CollectionEnum.PROGRAMS_RENEW),
          where('type', '==', saved.type),
        ));
        if (!inUse.empty) {
          toast.error(`"${saved.title}" 구분에 프로그램이 있어 삭제할 수 없습니다.`);
          return;
        }
      } catch {
        toast.error('프로그램 구분 사용 여부를 확인하지 못했습니다.');
        return;
      }
    }
    const confirmation = window.confirm('선택하신 프로그램구분 데이터를 지우시겠습니까?');
    if (!confirmation) return;

    setIsDeleting(true);

    try {
      for (const id of checkedItems) {
        const selectedData = data.find((item) => item.id === id);

        const q = query(
          collection(firebaseDB, CollectionEnum.PROGRAM_TYPES_RENEW),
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

      const newTotalPages = Math.ceil(newData.length / itemsPerPage);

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

  const handleAddProgramType = async (formData: ProgramTypeRenewType) => {
    if (isCreating) return;

    try {
      setIsCreating(true);

      const normalizedType = normalizeType(formData.type);
      const normalizedTitle = String(formData.title || '').trim();

      if (!normalizedType) {
        toast.error('타입 영문 값을 입력해주세요.');
        return;
      }

      if (!normalizedTitle) {
        toast.error('타입 한글 값을 입력해주세요.');
        return;
      }

      const isDuplicatedType = data.some(
        (item) => normalizeType(item.type) === normalizedType,
      );

      if (isDuplicatedType) {
        toast.error('동일한 타입 영문 값이 이미 있습니다.');
        return;
      }

      const id = uuidv4();
      const now = dayjs().toISOString();

      const newData: ProgramTypeRenewType = {
        ...formData,
        id,
        type: normalizedType,
        title: normalizedTitle,
        order: Number(formData.order),
        createdAt: now,
        updatedAt: now,
      };

      await addDoc(collection(firebaseDB, CollectionEnum.PROGRAM_TYPES_RENEW), newData);

      setData((prevData) =>
        [...prevData, newData].sort((a, b) => a.order - b.order),
      );

      toast.success('데이터 추가 완료.');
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

  const handleImportLegacyTypes = async () => {
    if (isImporting || !legacyTypes.length) return;
    if (!window.confirm('기존 프로그램 탭을 구분 관리 목록으로 가져오시겠습니까?')) return;
    setIsImporting(true);
    try {
      const incoming = legacyTypes.filter((candidate) =>
        !data.some((saved) => saved.type === candidate.type),
      );
      const imported: ProgramTypeRenewType[] = [];
      for (const candidate of incoming) {
        const now = dayjs().toISOString();
        const item = { ...candidate, id: uuidv4(), createdAt: now, updatedAt: now };
        await addDoc(collection(firebaseDB, CollectionEnum.PROGRAM_TYPES_RENEW), item);
        imported.push(item);
      }
      setData((prev) => [...prev, ...imported].sort((a, b) => a.order - b.order));
      toast.success(`${imported.length}개 프로그램 구분을 가져왔습니다.`);
    } catch (error) {
      toast.error('구분 가져오기에 실패했습니다. 권한을 확인해주세요.');
    } finally { setIsImporting(false); }
  };

  useEffect(() => {
    setFocus('type');
  }, [setFocus]);

  return (
    <div css={container}>
      <div css={header}>
        <form css={form} onSubmit={handleSubmit(handleAddProgramType)}>
          <Grid template={headerTemplate} isWithPaddingHorizontal={false}>
            <input
              {...register('type', { required: true })}
              placeholder="타입 (영문) 예: food"
            />

            <input
              {...register('title', { required: true })}
              placeholder="타입 (한글) 예: 외식업"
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

      {legacyTypes.some((candidate) => !data.some((saved) => saved.type === candidate.type)) && (
        <div style={{ padding: '1.6rem 0', display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
          <button type="button" onClick={handleImportLegacyTypes} disabled={isImporting}
            style={{ border: '1px solid #2d5af0', padding: '1rem 1.6rem', borderRadius: '0.6rem', color: '#2d5af0' }}>
            {isImporting ? '가져오는 중...' : '기존 프로그램 구분 가져오기'}
          </button>
          <span>기존 탭 이름을 구분 관리에 등록합니다. 프로그램 및 이미지는 변경하지 않습니다.</span>
        </div>
      )}
      <Hr />

      <div css={table}>
        <div css={th}>
          <Grid template={tableTemplate}>
            <span></span>
            <span></span>
            <span css={alignLeftLabel}>타입 (영문)</span>
            <span css={alignLeftLabel}>타입 (한글)</span>
            <span>순서</span>
          </Grid>
        </div>

        <ul css={items}>
          {visibleData.map((programType, index) => (
            <li
              key={programType.id}
              css={css`
                ${item};
                ${changedData[programType.id] ? activeItem : ''}
              `}
            >
              <Grid template={tableTemplate}>
                <input
                  type="checkbox"
                  checked={checkedItems.includes(programType.id)}
                  onChange={(event) =>
                    handleCheckboxChange(
                      programType.id,
                      event.target.checked,
                    )
                  }
                  css={checkbox}
                />

                <span>{currentPage * itemsPerPage + index + 1}.</span>

                <input
                  type="text"
                  name="type"
                  defaultValue={programType.type}
                  onChange={(event) =>
                    handleInputChange(event, programType.id)
                  }
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="title"
                  defaultValue={programType.title}
                  onChange={(event) =>
                    handleInputChange(event, programType.id)
                  }
                  css={alignLeftInput}
                />

                <input
                  type="number"
                  name="order"
                  defaultValue={programType.order}
                  onChange={(event) =>
                    handleInputChange(event, programType.id)
                  }
                />
              </Grid>
            </li>
          ))}
        </ul>
      </div>

      {data.length > itemsPerPage && (
        <Pagination
          totalPages={Math.ceil(data.length / itemsPerPage)}
          currentPage={currentPage}
          onPageChange={handlePaginationChange}
        />
      )}
    </div>
  );
}