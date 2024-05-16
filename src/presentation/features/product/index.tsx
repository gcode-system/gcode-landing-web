import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { css } from '@emotion/react';
import { ProductType } from '@infrastructure/dtos/product';
import { getTypeTitle } from '@presentation/utils/getTypeTitle';
import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { Empty } from '@presentation/components/empty';
import {
  activeTypeButton,
  container,
  item,
  items,
  modal,
  modalButton,
  modalButtons,
  modalCloseButton,
  modalContactButton,
  modalContent,
  modalInner,
  typeButton,
  types,
} from './styles';

export function Product({
  type,
  data,
}: {
  type: string;
  data: ProductType[];
}): React.ReactNode {
  const router = useRouter();
  const { type: queryType } = router.query;
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalImageUrl, setModalImageUrl] = useState<string>('');
  const initialType = typeof queryType === 'string' ? queryType : type;
  const [activeTypes, setActiveTypes] = useState<string[]>([initialType]);

  useEffect(() => {
    if (typeof queryType === 'string' && !activeTypes.includes(queryType)) {
      setActiveTypes([queryType]);
    }
  }, [queryType]);

  const sortedData = data.sort((a, b) => a.order - b.order);

  const uniqueTypes = Array.from(new Set(sortedData.map((d) => d.type)));

  const toggleActiveType = (uniqueType: string) => {
    setActiveTypes((prevActiveTypes) =>
      prevActiveTypes.includes(uniqueType)
        ? prevActiveTypes.filter((t) => t !== uniqueType)
        : [...prevActiveTypes, uniqueType]
    );
  };

  const filteredData = sortedData.filter((d) => activeTypes.includes(d.type));

  const handleModalClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  };

  const handleModalInnerClick = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
  };

  const modalOpen = (imgUrl: string) => {
    document.body.style.overflow = 'hidden';
    setIsModalOpen(true);
    setModalImageUrl(imgUrl);
  };

  const closeModal = () => {
    document.body.style.overflow = '';
    setIsModalOpen(false);
    setModalImageUrl('');
  };

  return (
    <>
      <div css={container}>
        <Title
          pageTitle="💡 제품소개"
          title_1={`풍부한 경험을 바탕으로 차별화된`}
          title_2={`기술력과 전문성을 제공하겠습니다.`}
        />

        <FadeInContent>
          {data.length > 0 && (
            <div css={types}>
              {uniqueTypes.map((uniqueType) => {
                const itemCount = sortedData.filter(
                  (d) => d.type === uniqueType
                ).length;
                return (
                  <button
                    key={uniqueType}
                    css={css`
                      ${typeButton};
                      ${activeTypes.includes(uniqueType)
                        ? activeTypeButton
                        : ''};
                    `}
                    onClick={() => toggleActiveType(uniqueType)}
                  >
                    <span>{`${getTypeTitle(uniqueType)} (${itemCount})`}</span>
                  </button>
                );
              })}
            </div>
          )}

          {filteredData.length > 0 ? (
            <div css={items}>
              {filteredData.map((d) => (
                <button
                  key={d.id}
                  css={item}
                  onClick={() => modalOpen(d.imgUrl)}
                >
                  <img src={d.thumbnailUrl} alt={d.name} />
                  <span>{getTypeTitle(d.type)}</span>
                  <h1>{d.name}</h1>
                  <p>{d.desc}</p>
                </button>
              ))}
            </div>
          ) : (
            <Empty message="😭 선택된 제품이 없습니다." />
          )}
        </FadeInContent>
      </div>

      {isModalOpen && (
        <div css={modal} onClick={handleModalClick}>
          <div css={modalInner} onClick={handleModalInnerClick}>
            <div css={modalContent}>
              <img src={modalImageUrl} alt="detail" />
            </div>
            <div css={modalButtons}>
              <button
                css={css`
                  ${modalButton};
                  ${modalCloseButton};
                `}
                onClick={closeModal}
              >
                <span>닫기</span>
              </button>
              <Link
                href={`/contact`}
                css={css`
                  ${modalButton};
                  ${modalContactButton};
                `}
                onClick={closeModal}
              >
                <span>문의하기</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
