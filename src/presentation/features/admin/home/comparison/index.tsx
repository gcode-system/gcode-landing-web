import { ChangeEvent, useState } from 'react';
import isEqual from 'lodash/isEqual';
import dayjs from 'dayjs';
import {
  collection,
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
import { HomeComparisonType } from '@infrastructure/dtos/home';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { Grid } from '@presentation/components/grid';
import { Hr } from '@presentation/components/hr';
import Pagination from '@presentation/components/pagenation';
import { palette } from '@presentation/assets/styles/palette';
import {
  activeItem,
  alignLeftInput,
  alignLeftLabel,
  button,
  buttons,
  container,
  header,
  heightFixedButton,
  item,
  items,
  justifyContentRightHeader,
  table,
  th,
  updateButton,
} from '@presentation/assets/styles/common';

const itemsPerPage: number = 10;
const tableTemplate =
  'minmax(16rem, 1fr) minmax(28rem, 2fr) minmax(16rem, 1fr) minmax(28rem, 2fr) minmax(16rem, 1fr) minmax(28rem, 2fr) minmax(16rem, 1fr) minmax(28rem, 2fr) minmax(16rem, 1fr) minmax(28rem, 2fr)';

export function AdminHomeComparison({
  initialData,
}: {
  initialData: HomeComparisonType[];
}): React.ReactNode {
  const [data, setData] = useState<HomeComparisonType[]>(initialData);
  const [changedData, setChangedData] = useState<
    Record<string, HomeComparisonType>
  >({});
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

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

  const updateDocument = async (id: string, newData: HomeComparisonType) => {
    try {
      const q = query(
        collection(firebaseDB, CollectionEnum.HOME_COMPARISONS),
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
    } catch (error: any) {
      toast.error('문서 업데이트에 실패했습니다.', error);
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

  return (
    <div css={container}>
      <div
        css={css`
          ${header};
          ${justifyContentRightHeader}
        `}
      >
        <div css={buttons}>
          <button
            onClick={handleUpdateClick}
            css={css`
              ${button};
              ${heightFixedButton};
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
        </div>
      </div>

      <Hr />

      <div css={table}>
        <div css={th}>
          <Grid template={tableTemplate}>
            <span css={alignLeftLabel}>메인 제목</span>
            <span css={alignLeftLabel}>메인 설명</span>
            <span css={alignLeftLabel}>1️⃣ 제목</span>
            <span css={alignLeftLabel}>1️⃣ 설명</span>
            <span css={alignLeftLabel}>2️⃣ 제목</span>
            <span css={alignLeftLabel}>2️⃣ 설명</span>
            <span css={alignLeftLabel}>3️⃣ 제목</span>
            <span css={alignLeftLabel}>3️⃣ 설명</span>
            <span css={alignLeftLabel}>4️⃣ 제목</span>
            <span css={alignLeftLabel}>4️⃣ 설명</span>
          </Grid>
        </div>

        <ul css={items}>
          {visibleData.map((data) => (
            <li
              key={data.id}
              css={css`
                ${item};
                ${changedData[data.id] ? activeItem : ''}
              `}
            >
              <Grid template={tableTemplate}>
                <input
                  type="text"
                  name="title"
                  defaultValue={data.title}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="desc"
                  defaultValue={data.desc}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="item_1_title"
                  defaultValue={data.item_1_title}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="item_1_desc"
                  defaultValue={data.item_1_desc}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="item_2_title"
                  defaultValue={data.item_2_title}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="item_2_desc"
                  defaultValue={data.item_2_desc}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="item_3_title"
                  defaultValue={data.item_3_title}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="item_3_desc"
                  defaultValue={data.item_3_desc}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="item_4_title"
                  defaultValue={data.item_4_title}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="item_4_desc"
                  defaultValue={data.item_4_desc}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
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
