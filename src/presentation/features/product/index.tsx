import { ProductRenewType } from '@/infrastructure/dtos/product_renew';
import { css } from '@emotion/react';
import { TitleType } from '@infrastructure/dtos/common';
import { Empty } from '@presentation/components/empty';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { Title } from '@presentation/components/title';
import { getTypeTitle } from '@presentation/utils/getTypeTitle';
import Link from 'next/link';
import { useRouter } from 'next/router';
import type { ParsedUrlQueryInput } from 'querystring';
import { useEffect, useMemo, useState } from 'react';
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

const PRODUCT_QUERY_KEY = 'product';

export function Product({
  type,
  title,
  data,
}: {
  type: string;
  title: TitleType;
  data: ProductRenewType[];
}): React.ReactNode {
  const router = useRouter();
  const { type: queryType, product: queryProduct } = router.query;

  const validatedType = typeof queryType === 'string' ? queryType : type;
  const validatedProductSlug =
    typeof queryProduct === 'string' ? queryProduct : null;

  const sortedData = useMemo(
    () => [...data].sort((a, b) => a.order - b.order),
    [data],
  );

  const productFromQuery = useMemo(() => {
    if (!validatedProductSlug) return null;

    return (
      sortedData.find(
        (product) =>
          product.type === validatedType &&
          product.slug === validatedProductSlug,
      ) || null
    );
  }, [sortedData, validatedType, validatedProductSlug]);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(!!productFromQuery);
  const [selectedProduct, setSelectedProduct] =
    useState<ProductRenewType | null>(productFromQuery);
  const [activeTypes, setActiveTypes] = useState<string[]>([
    productFromQuery?.type || validatedType,
  ]);

  const uniqueTypes = useMemo(
    () => Array.from(new Set(sortedData.map((d) => d.type))),
    [sortedData],
  );

  const filteredData = useMemo(
    () => sortedData.filter((d) => activeTypes.includes(d.type)),
    [activeTypes, sortedData],
  );

  useEffect(() => {
    if (!router.isReady) return;

    if (productFromQuery) {
      setActiveTypes([productFromQuery.type]);
      setSelectedProduct(productFromQuery);
      setIsModalOpen(true);
      return;
    }

    setActiveTypes([validatedType]);
    setSelectedProduct(null);
    setIsModalOpen(false);
  }, [router.isReady, productFromQuery, validatedType]);

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  const handleModalClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  };

  const handleModalInnerClick = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
  };

  const modalOpen = (product: ProductRenewType) => {
    setActiveTypes([product.type]);
    setSelectedProduct(product);
    setIsModalOpen(true);

    if (!product.slug) return;

    const nextQuery: ParsedUrlQueryInput = {
      type: product.type,
      [PRODUCT_QUERY_KEY]: product.slug,
    };

    void router.push(
      {
        pathname: router.pathname,
        query: nextQuery,
      },
      undefined,
      {
        shallow: true,
        scroll: false,
      },
    );
  };

  const closeModal = () => {
    const nextQuery: ParsedUrlQueryInput = {
      ...router.query,
      type: selectedProduct?.type || validatedType,
    };

    delete nextQuery[PRODUCT_QUERY_KEY];

    setSelectedProduct(null);
    setIsModalOpen(false);

    void router.push(
      {
        pathname: router.pathname,
        query: nextQuery,
      },
      undefined,
      {
        shallow: true,
        scroll: false,
      },
    );
  };

  const handleContactClick = () => {
    document.body.style.overflow = '';
    setSelectedProduct(null);
    setIsModalOpen(false);
  };

  return (
    <>
      <div css={container}>
        {title && (
          <Title
            pageTitle={title.pageTitle}
            title_1={title.title_1}
            title_2={title.title_2}
          />
        )}

        <FadeInContent>
          {data.length > 0 && (
            <div css={types}>
              {uniqueTypes.map((uniqueType) => {
                const itemCount = sortedData.filter(
                  (d) => d.type === uniqueType,
                ).length;

                return (
                  <Link
                    href={{
                      pathname: '/product',
                      query: {
                        type: uniqueType,
                      },
                    }}
                    key={uniqueType}
                    css={css`
                      ${typeButton};
                      ${activeTypes.includes(uniqueType)
                        ? activeTypeButton
                        : ''};
                    `}
                  >
                    <span>{`${getTypeTitle(uniqueType)} (${itemCount})`}</span>
                  </Link>
                );
              })}
            </div>
          )}

          {filteredData.length > 0 ? (
            <div css={items}>
              {filteredData.map((d) => (
                <button key={d.id} css={item} onClick={() => modalOpen(d)}>
                  <img src={d.thumbnailUrl} alt={d.name} />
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

      {isModalOpen && selectedProduct && (
        <div css={modal} onClick={handleModalClick}>
          <div css={modalInner} onClick={handleModalInnerClick}>
            <div css={modalContent}>
              {selectedProduct.content && (
                <div
                  dangerouslySetInnerHTML={{ __html: selectedProduct.content }}
                />
              )}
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
                href="/contact"
                css={css`
                  ${modalButton};
                  ${modalContactButton};
                `}
                onClick={handleContactClick}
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
