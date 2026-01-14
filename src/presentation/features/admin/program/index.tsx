import { ChangeEvent, useEffect, useState } from 'react';
import Link from 'next/link';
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
import { firebaseDB, firebaseStorage } from 'initFirebase';
import { deleteObject, ref } from 'firebase/storage';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { BeatLoader } from 'react-spinners';
import { css } from '@emotion/react';
import { ProgramRenewTypes } from '@/infrastructure/dtos/program_renew';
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
  linkButton,
  table,
  th,
  updateButton,
} from '@presentation/assets/styles/common';

const itemsPerPage: number = 10;
const headerTemplate = 'minmax(16rem, 1fr) minmax(16rem, 2fr) 5.2rem auto';
const tableTemplate =
  '2.2rem 2.8rem minmax(16rem, 1fr) minmax(16rem, 2fr) 13.2rem 4rem';

export function AdminProgram({
  initialData,
}: {
  initialData: ProgramRenewTypes[];
}): React.ReactNode {
  const [data, setData] = useState<ProgramRenewTypes[]>(initialData);
  const [changedData, setChangedData] = useState<
    Record<string, ProgramRenewTypes>
  >({});
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const { register, reset, handleSubmit, setFocus, watch } =
    useForm<ProgramRenewTypes>();
  const watchedFields = watch();

  const isFormFilled = () => {
    return watchedFields.type && watchedFields.order;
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

    let updatedValue: any = value;
    if (name === 'order') {
      updatedValue = Number(value);
    }

    const currentData = changedData[id] || originalItem;
    const updatedData = { ...currentData, [name]: updatedValue };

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

      const updatedData = {
        ...newData,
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

    setIsUpdating(true);

    const totalCount = Object.keys(changedData).length;
    let successCount = 0;
    let failedCount = 0;

    for (const [id, itemData] of Object.entries(changedData)) {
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

    const confirmation = window.confirm('선택하신 데이터를 지우시겠습니까?');
    if (!confirmation) return;

    setIsDeleting(true);

    try {
      for (const id of checkedItems) {
        const selectedData = data.find((item) => item.id === id);

        const q = query(
          collection(firebaseDB, CollectionEnum.PROGRAMS_RENEW),
          where('id', '==', selectedData?.id),
        );
        const querySnapshot = await getDocs(q);
        const dataRef = querySnapshot.docs[0];
        await deleteDoc(dataRef.ref);
      }

      const newData = data.filter((item) => !checkedItems.includes(item.id));
      setData(newData);

      const newTotalPages = Math.ceil(newData.length / itemsPerPage);
      if (currentPage >= newTotalPages) {
        setCurrentPage(newTotalPages - 1);
      }

      setCheckedItems([]);
      toast.success('데이터 삭제 완료.');
    } catch (error) {
      toast.error('데이터 삭제 실패.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleAddBanner = async (formData: ProgramRenewTypes) => {
    if (isCreating) return;

    try {
      setIsCreating(true);

      const id = uuidv4();
      const now = dayjs().toISOString();
      const newData = {
        ...formData,
        id,
        createdAt: now,
        updatedAt: now,
      };

      await addDoc(
        collection(firebaseDB, CollectionEnum.PROGRAMS_RENEW),
        newData,
      );
      setData((prevData) =>
        [...prevData, { ...newData, id: id }].sort((a, b) => a.order - b.order),
      );

      toast.success('데이터 추가 완료.');
      reset();
      setTimeout(() => {
        setFocus('type');
      }, 0);
    } catch (_error) {
    } finally {
      setIsCreating(false);
    }
  };

  useEffect(() => {
    setFocus('type');
  }, []);

  return (
    <div css={container}>
      <div css={header}>
        <form css={form} onSubmit={handleSubmit(handleAddBanner)}>
          <Grid template={headerTemplate} isWithPaddingHorizontal={false}>
            <input
              {...register('type', { required: true })}
              placeholder="타입 (영문)"
            />

            <input
              {...register('title', { required: true })}
              placeholder="타입 (한글)"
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
            <span css={alignLeftLabel}>타입 (영문)</span>
            <span css={alignLeftLabel}>타입 (한글)</span>
            <span>상세 페이지 수정</span>
            <span>순서</span>
          </Grid>
        </div>

        <ul css={items}>
          {visibleData.map((data, index) => (
            <li
              key={data.createdAt}
              css={css`
                ${item};
                ${changedData[data.id] ? activeItem : ''}
              `}
            >
              <Grid template={tableTemplate}>
                <input
                  type="checkbox"
                  checked={checkedItems.includes(data.id)}
                  onChange={(event) =>
                    handleCheckboxChange(data.id, event.target.checked)
                  }
                  css={checkbox}
                />

                <span>{currentPage * itemsPerPage + index + 1}.</span>

                <input
                  type="text"
                  name="type"
                  defaultValue={data.type}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                  // readOnly
                />

                <input
                  type="text"
                  name="title"
                  defaultValue={data.title}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                  // readOnly
                />

                <Link href={`/admin/program/${data.id}`} css={linkButton}>
                  <span>상세 페이지 수정</span>
                </Link>

                <input
                  type="number"
                  name="order"
                  defaultValue={data.order}
                  onChange={(event) => handleInputChange(event, data.id)}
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
