import { css } from '@emotion/react';
import {
  HOME_REVIEW_SETTINGS_DOC_ID,
  HomeReviewType,
} from '@infrastructure/dtos/home';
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
  doc,
  getDocs,
  query,
  setDoc,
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
import { ChangeEvent, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { BeatLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const itemsPerPage = 10;
const headerTemplate =
  '6rem 6rem minmax(12rem, 1fr) minmax(14rem, 1fr) minmax(24rem, 2fr) minmax(18rem, 1.4fr) 5.2rem auto';
const tableTemplate =
  '2.2rem 2.8rem 6rem 6rem minmax(12rem, 1fr) minmax(14rem, 1fr) minmax(24rem, 2fr) minmax(18rem, 1.4fr) 4rem';

type ReviewImageKind = 'images' | 'logos';

const imageCell = css`
  position: relative;
  width: 3.2rem;
  aspect-ratio: 1 / 1;

  > label {
    display: flex;
  }
`;

const removeImageButton = css`
  position: absolute;
  z-index: 2;
  top: -0.8rem;
  right: -0.8rem;
  width: 1.6rem;
  height: 1.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0.1rem solid #ffffff;
  border-radius: 50%;
  background: #333333;
  color: #ffffff;
  font-size: 1.6rem;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: #d32f2f;
  }
`;

const visibilityControl = css`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.2rem 2rem;
  margin-bottom: 2rem;
  border-bottom: 0.1rem solid #eeeeee;
  background: #ffffff;
  font-weight: 700;

  input {
    width: 1.8rem;
    height: 1.8rem;
    cursor: pointer;
  }

  span {
    color: #777777;
    font-size: 1.3rem;
    font-weight: 400;
  }
`;

export function AdminHomeReview({
  initialData,
  initialIsSectionVisible,
}: {
  initialData: HomeReviewType[];
  initialIsSectionVisible: boolean;
}): React.ReactNode {
  const [data, setData] = useState<HomeReviewType[]>(initialData);
  const [changedData, setChangedData] = useState<
    Record<string, HomeReviewType>
  >({});
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [changedImages, setChangedImages] = useState<Record<string, File>>({});
  const [changedLogoImages, setChangedLogoImages] = useState<
    Record<string, File>
  >({});
  const [changedImagePreviews, setChangedImagePreviews] = useState<
    Record<string, string>
  >({});
  const [changedLogoPreviews, setChangedLogoPreviews] = useState<
    Record<string, string>
  >({});
  const [removedImages, setRemovedImages] = useState<string[]>([]);
  const [removedLogoImages, setRemovedLogoImages] = useState<string[]>([]);
  const [newReviewImage, setNewReviewImage] = useState<File | null>(null);
  const [newLogoImage, setNewLogoImage] = useState<File | null>(null);
  const [newReviewImagePreview, setNewReviewImagePreview] = useState('');
  const [newLogoImagePreview, setNewLogoImagePreview] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(
    initialIsSectionVisible,
  );
  const [isVisibilityUpdating, setIsVisibilityUpdating] = useState(false);
  const { register, reset, handleSubmit, setFocus, watch } =
    useForm<HomeReviewType>();
  const watchedFields = watch();

  const isFormFilled = () => {
    return Boolean(
      newReviewImage &&
      newLogoImage &&
      watchedFields.name &&
      watchedFields.representative &&
      watchedFields.comment &&
      watchedFields.order,
    );
  };

  const revokePreviewMap = (previews: Record<string, string>) => {
    Object.values(previews).forEach((url) => URL.revokeObjectURL(url));
  };

  const clearChangedFiles = () => {
    revokePreviewMap(changedImagePreviews);
    revokePreviewMap(changedLogoPreviews);
    setChangedImages({});
    setChangedLogoImages({});
    setChangedImagePreviews({});
    setChangedLogoPreviews({});
    setRemovedImages([]);
    setRemovedLogoImages([]);
  };

  const handlePaginationChange = (event: { selected: number }) => {
    setCurrentPage(event.selected);
    setChangedData({});
    setCheckedItems([]);
    clearChangedFiles();
  };

  const visibleData = data.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage,
  );

  const confirmAction = (message: string): boolean => {
    return window.confirm(message);
  };

  const handleSectionVisibilityChange = async (isVisible: boolean) => {
    if (isVisibilityUpdating) return;

    const previousValue = isSectionVisible;
    setIsSectionVisible(isVisible);
    setIsVisibilityUpdating(true);

    try {
      await setDoc(
        doc(
          firebaseDB,
          CollectionEnum.HOME_REVIEWS,
          HOME_REVIEW_SETTINGS_DOC_ID,
        ),
        {
          isSectionVisible: isVisible,
          updatedAt: dayjs().toISOString(),
        },
        { merge: true },
      );

      toast.success(
        isVisible
          ? '홈페이지 리뷰 영역을 표시합니다.'
          : '홈페이지 리뷰 영역을 숨깁니다.',
      );
    } catch (_error) {
      setIsSectionVisible(previousValue);
      toast.error('리뷰 영역 표시 설정 저장에 실패했습니다.');
    } finally {
      setIsVisibilityUpdating(false);
    }
  };

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement>,
    id: string,
  ) => {
    const { name, value } = event.target;
    const originalItem = data.find((item) => item.id === id);
    if (!originalItem) return;

    const updatedValue = name === 'order' ? Number(value) : value;
    const currentData = changedData[id] || originalItem;
    const updatedData = { ...currentData, [name]: updatedValue };
    const hasImageChange = Boolean(
      changedImages[id] ||
      changedLogoImages[id] ||
      removedImages.includes(id) ||
      removedLogoImages.includes(id),
    );

    if (isEqual(updatedData, originalItem) && !hasImageChange) {
      setChangedData((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      return;
    }

    setChangedData((prev) => ({
      ...prev,
      [id]: updatedData,
    }));
  };

  const markItemAsChanged = (id: string) => {
    const originalItem = data.find((item) => item.id === id);
    if (!originalItem) return;

    setChangedData((prev) => ({
      ...prev,
      [id]: prev[id] || { ...originalItem },
    }));
  };

  const updateDocument = async (id: string, newData: HomeReviewType) => {
    const q = query(
      collection(firebaseDB, CollectionEnum.HOME_REVIEWS),
      where('id', '==', id),
    );
    const querySnapshot = await getDocs(q);
    const dataRef = querySnapshot.docs[0];

    if (!dataRef) {
      throw new Error('수정할 리뷰 문서를 찾을 수 없습니다.');
    }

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
  };

  const deleteImage = async (filePath?: string) => {
    if (!filePath) return;

    try {
      await deleteObject(ref(firebaseStorage, filePath));
    } catch (_error) {
      // 이미 삭제되었거나 외부 URL인 경우 문서 작업은 계속 진행합니다.
    }
  };

  const uploadImageToStorage = async (
    file: File,
    kind: ReviewImageKind,
  ): Promise<string> => {
    const fileExtension = file.name.split('.').pop() || 'jpg';
    const storageRef = ref(
      firebaseStorage,
      `${CollectionEnum.HOME_REVIEWS}/${kind}/${Date.now()}-${uuidv4()}.${fileExtension}`,
    );

    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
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

    for (const [id, itemData] of Object.entries(changedData)) {
      const originalItem = data.find((item) => item.id === id);
      if (!originalItem) continue;

      let uploadedImageUrl = '';
      let uploadedLogoUrl = '';

      try {
        const updatedItem: HomeReviewType = { ...itemData };

        const shouldRemoveImage = removedImages.includes(id);
        const shouldRemoveLogo = removedLogoImages.includes(id);

        if (changedImages[id]) {
          uploadedImageUrl = await uploadImageToStorage(
            changedImages[id],
            'images',
          );
          updatedItem.imgUrl = uploadedImageUrl;
        } else if (shouldRemoveImage) {
          updatedItem.imgUrl = '';
        }

        if (changedLogoImages[id]) {
          uploadedLogoUrl = await uploadImageToStorage(
            changedLogoImages[id],
            'logos',
          );
          updatedItem.logoImgUrl = uploadedLogoUrl;
        } else if (shouldRemoveLogo) {
          updatedItem.logoImgUrl = '';
        }

        await updateDocument(id, updatedItem);

        if ((uploadedImageUrl || shouldRemoveImage) && originalItem.imgUrl) {
          await deleteImage(originalItem.imgUrl);
        }
        if ((uploadedLogoUrl || shouldRemoveLogo) && originalItem.logoImgUrl) {
          await deleteImage(originalItem.logoImgUrl);
        }

        successCount++;
        setChangedData((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });

        setChangedImages((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
        setChangedLogoImages((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
        setChangedImagePreviews((prev) => {
          const next = { ...prev };
          if (next[id]) URL.revokeObjectURL(next[id]);
          delete next[id];
          return next;
        });
        setChangedLogoPreviews((prev) => {
          const next = { ...prev };
          if (next[id]) URL.revokeObjectURL(next[id]);
          delete next[id];
          return next;
        });
        setRemovedImages((prev) => prev.filter((itemId) => itemId !== id));
        setRemovedLogoImages((prev) => prev.filter((itemId) => itemId !== id));
      } catch (error) {
        if (uploadedImageUrl) await deleteImage(uploadedImageUrl);
        if (uploadedLogoUrl) await deleteImage(uploadedLogoUrl);

        toast.error(
          error instanceof Error ? error.message : '리뷰 수정에 실패했습니다.',
        );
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
      if (isChecked) return [...prevSelectedItems, id];
      return prevSelectedItems.filter((itemId) => itemId !== id);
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
        if (!selectedData) continue;

        const q = query(
          collection(firebaseDB, CollectionEnum.HOME_REVIEWS),
          where('id', '==', selectedData.id),
        );
        const querySnapshot = await getDocs(q);
        const dataRef = querySnapshot.docs[0];
        if (!dataRef) continue;

        await deleteDoc(dataRef.ref);
        await Promise.all([
          deleteImage(selectedData.imgUrl),
          deleteImage(selectedData.logoImgUrl),
        ]);
      }

      const newData = data.filter((item) => !checkedItems.includes(item.id));
      setData(newData);

      const newTotalPages = Math.ceil(newData.length / itemsPerPage);
      if (currentPage >= newTotalPages) {
        setCurrentPage(Math.max(0, newTotalPages - 1));
      }

      setCheckedItems([]);
      toast.success('데이터 삭제 완료.');
    } catch (_error) {
      toast.error('데이터 삭제 실패.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExistingImageChange = (
    event: ChangeEvent<HTMLInputElement>,
    id: string,
    kind: 'image' | 'logo',
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    markItemAsChanged(id);

    if (kind === 'image') {
      setRemovedImages((prev) => prev.filter((itemId) => itemId !== id));
      setChangedImages((prev) => ({ ...prev, [id]: file }));
      setChangedImagePreviews((prev) => {
        if (prev[id]) URL.revokeObjectURL(prev[id]);
        return { ...prev, [id]: previewUrl };
      });
      return;
    }

    setRemovedLogoImages((prev) => prev.filter((itemId) => itemId !== id));
    setChangedLogoImages((prev) => ({ ...prev, [id]: file }));
    setChangedLogoPreviews((prev) => {
      if (prev[id]) URL.revokeObjectURL(prev[id]);
      return { ...prev, [id]: previewUrl };
    });
  };

  const handleRemoveExistingImage = (id: string, kind: 'image' | 'logo') => {
    markItemAsChanged(id);

    if (kind === 'image') {
      setChangedImages((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setChangedImagePreviews((prev) => {
        const next = { ...prev };
        if (next[id]) URL.revokeObjectURL(next[id]);
        delete next[id];
        return next;
      });
      setRemovedImages((prev) => (prev.includes(id) ? prev : [...prev, id]));
      return;
    }

    setChangedLogoImages((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setChangedLogoPreviews((prev) => {
      const next = { ...prev };
      if (next[id]) URL.revokeObjectURL(next[id]);
      delete next[id];
      return next;
    });
    setRemovedLogoImages((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleRemoveNewImage = (kind: 'image' | 'logo') => {
    if (kind === 'image') {
      if (newReviewImagePreview) URL.revokeObjectURL(newReviewImagePreview);
      setNewReviewImage(null);
      setNewReviewImagePreview('');
      return;
    }

    if (newLogoImagePreview) URL.revokeObjectURL(newLogoImagePreview);
    setNewLogoImage(null);
    setNewLogoImagePreview('');
  };

  const handleNewImageChange = (
    event: ChangeEvent<HTMLInputElement>,
    kind: 'image' | 'logo',
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    if (kind === 'image') {
      if (newReviewImagePreview) URL.revokeObjectURL(newReviewImagePreview);
      setNewReviewImage(file);
      setNewReviewImagePreview(previewUrl);
      return;
    }

    if (newLogoImagePreview) URL.revokeObjectURL(newLogoImagePreview);
    setNewLogoImage(file);
    setNewLogoImagePreview(previewUrl);
    setFocus('name');
  };

  const handleAddReview = async (formData: HomeReviewType) => {
    if (isCreating) return;

    if (!newReviewImage || !newLogoImage) {
      toast.error('매장/고객 사진과 로고 이미지를 모두 추가해주세요.');
      return;
    }

    setIsCreating(true);
    let uploadedImageUrl = '';
    let uploadedLogoUrl = '';

    try {
      uploadedImageUrl = await uploadImageToStorage(newReviewImage, 'images');
      uploadedLogoUrl = await uploadImageToStorage(newLogoImage, 'logos');

      const id = uuidv4();
      const now = dayjs().toISOString();
      const newData: HomeReviewType = {
        ...formData,
        id,
        imgUrl: uploadedImageUrl,
        logoImgUrl: uploadedLogoUrl,
        createdAt: now,
        updatedAt: now,
      };

      await addDoc(
        collection(firebaseDB, CollectionEnum.HOME_REVIEWS),
        newData,
      );
      setData((prevData) =>
        [...prevData, newData].sort((a, b) => a.order - b.order),
      );

      toast.success('데이터 추가 완료.');

      if (newReviewImagePreview) URL.revokeObjectURL(newReviewImagePreview);
      if (newLogoImagePreview) URL.revokeObjectURL(newLogoImagePreview);
      setNewReviewImage(null);
      setNewLogoImage(null);
      setNewReviewImagePreview('');
      setNewLogoImagePreview('');
      reset();
      setTimeout(() => setFocus('name'), 0);
    } catch (_error) {
      if (uploadedImageUrl) await deleteImage(uploadedImageUrl);
      if (uploadedLogoUrl) await deleteImage(uploadedLogoUrl);
      toast.error('데이터 추가 실패.');
    } finally {
      setIsCreating(false);
    }
  };

  useEffect(() => {
    setFocus('name');
  }, [setFocus]);

  return (
    <div css={container}>
      <label css={visibilityControl}>
        <input
          type="checkbox"
          checked={isSectionVisible}
          disabled={isVisibilityUpdating}
          onChange={(event) =>
            handleSectionVisibilityChange(event.target.checked)
          }
        />
        홈페이지 리뷰 영역 보이기
        <span>체크 해제 시 메인 홈페이지에서 리뷰 영역 전체가 숨겨집니다.</span>
      </label>

      <div css={header}>
        <form css={form} onSubmit={handleSubmit(handleAddReview)}>
          <Grid template={headerTemplate} isWithPaddingHorizontal={false}>
            <div css={imageCell}>
              <label
                htmlFor="new-review-image"
                css={label}
                title="매장/고객 사진"
                style={{
                  background: newReviewImagePreview
                    ? `url(${newReviewImagePreview}) no-repeat center center/cover`
                    : '#EEEEEE',
                }}
              />
              <input
                id="new-review-image"
                type="file"
                accept="image/*"
                onChange={(event) => handleNewImageChange(event, 'image')}
                css={hiddenInput}
              />
              {newReviewImagePreview && (
                <button
                  type="button"
                  css={removeImageButton}
                  aria-label="선택한 사진 제거"
                  title="선택한 사진 제거"
                  onClick={() => handleRemoveNewImage('image')}
                >
                  ×
                </button>
              )}
            </div>

            <div css={imageCell}>
              <label
                htmlFor="new-review-logo-image"
                css={label}
                title="고객 로고"
                style={{
                  background: newLogoImagePreview
                    ? `#FFFFFF url(${newLogoImagePreview}) no-repeat center center/contain`
                    : '#EEEEEE',
                }}
              />
              <input
                id="new-review-logo-image"
                type="file"
                accept="image/*"
                onChange={(event) => handleNewImageChange(event, 'logo')}
                css={hiddenInput}
              />
              {newLogoImagePreview && (
                <button
                  type="button"
                  css={removeImageButton}
                  aria-label="선택한 로고 제거"
                  title="선택한 로고 제거"
                  onClick={() => handleRemoveNewImage('logo')}
                >
                  ×
                </button>
              )}
            </div>

            <input
              {...register('name', { required: true })}
              placeholder="매장명"
            />

            <input
              {...register('representative', { required: true })}
              placeholder="대표자명 (예: 홍길동 대표님)"
            />

            <input
              {...register('comment', { required: true })}
              placeholder="인터뷰 내용"
            />

            <input
              {...register('href')}
              placeholder="리뷰 URL (예: https://blog.naver.com/...)"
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

      {visibleData.length > 0 && <Hr />}

      {visibleData.length > 0 && (
        <div css={table}>
          <div css={th}>
            <Grid template={tableTemplate}>
              <span></span>
              <span></span>
              <span>사진</span>
              <span>로고</span>
              <span css={alignLeftLabel}>매장명</span>
              <span css={alignLeftLabel}>대표자</span>
              <span css={alignLeftLabel}>인터뷰 내용</span>
              <span css={alignLeftLabel}>리뷰 URL</span>
              <span>순서</span>
            </Grid>
          </div>

          <ul css={items}>
            {visibleData.map((review, index) => (
              <li
                key={review.id}
                css={css`
                  ${item};
                  ${changedData[review.id] ? activeItem : ''}
                `}
              >
                <Grid template={tableTemplate}>
                  <input
                    type="checkbox"
                    checked={checkedItems.includes(review.id)}
                    onChange={(event) =>
                      handleCheckboxChange(review.id, event.target.checked)
                    }
                    css={checkbox}
                  />

                  <span>{currentPage * itemsPerPage + index + 1}.</span>

                  <div css={imageCell}>
                    <label
                      htmlFor={`review-image-${review.id}`}
                      css={label}
                      title="매장/고객 사진 변경"
                      style={{
                        background:
                          !removedImages.includes(review.id) &&
                          (changedImagePreviews[review.id] || review.imgUrl)
                            ? `url(${
                                changedImagePreviews[review.id] || review.imgUrl
                              }) no-repeat center center/cover`
                            : '#EEEEEE',
                      }}
                    />
                    <input
                      id={`review-image-${review.id}`}
                      type="file"
                      accept="image/*"
                      onChange={(event) =>
                        handleExistingImageChange(event, review.id, 'image')
                      }
                      css={hiddenInput}
                    />
                    {!removedImages.includes(review.id) &&
                      Boolean(
                        changedImagePreviews[review.id] || review.imgUrl,
                      ) && (
                        <button
                          type="button"
                          css={removeImageButton}
                          aria-label={`${review.name} 사진 제거`}
                          title="사진 제거 (수정 버튼 클릭 시 저장)"
                          onClick={() =>
                            handleRemoveExistingImage(review.id, 'image')
                          }
                        >
                          ×
                        </button>
                      )}
                  </div>

                  <div css={imageCell}>
                    <label
                      htmlFor={`review-logo-image-${review.id}`}
                      css={label}
                      title="고객 로고 변경"
                      style={{
                        background:
                          !removedLogoImages.includes(review.id) &&
                          (changedLogoPreviews[review.id] || review.logoImgUrl)
                            ? `#FFFFFF url(${
                                changedLogoPreviews[review.id] ||
                                review.logoImgUrl
                              }) no-repeat center center/contain`
                            : '#EEEEEE',
                      }}
                    />
                    <input
                      id={`review-logo-image-${review.id}`}
                      type="file"
                      accept="image/*"
                      onChange={(event) =>
                        handleExistingImageChange(event, review.id, 'logo')
                      }
                      css={hiddenInput}
                    />
                    {!removedLogoImages.includes(review.id) &&
                      Boolean(
                        changedLogoPreviews[review.id] || review.logoImgUrl,
                      ) && (
                        <button
                          type="button"
                          css={removeImageButton}
                          aria-label={`${review.name} 로고 제거`}
                          title="로고 제거 (수정 버튼 클릭 시 저장)"
                          onClick={() =>
                            handleRemoveExistingImage(review.id, 'logo')
                          }
                        >
                          ×
                        </button>
                      )}
                  </div>

                  <input
                    type="text"
                    name="name"
                    defaultValue={review.name}
                    onChange={(event) => handleInputChange(event, review.id)}
                    css={alignLeftInput}
                  />

                  <input
                    type="text"
                    name="representative"
                    defaultValue={review.representative || ''}
                    placeholder="대표자명"
                    onChange={(event) => handleInputChange(event, review.id)}
                    css={alignLeftInput}
                  />

                  <input
                    type="text"
                    name="comment"
                    defaultValue={review.comment}
                    onChange={(event) => handleInputChange(event, review.id)}
                    css={alignLeftInput}
                  />

                  <input
                    type="text"
                    name="href"
                    defaultValue={review.href || ''}
                    placeholder="https://blog.naver.com/..."
                    onChange={(event) => handleInputChange(event, review.id)}
                    css={alignLeftInput}
                  />

                  <input
                    type="number"
                    name="order"
                    defaultValue={review.order}
                    onChange={(event) => handleInputChange(event, review.id)}
                  />
                </Grid>
              </li>
            ))}
          </ul>
        </div>
      )}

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
