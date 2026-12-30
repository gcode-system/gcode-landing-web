import { ProductRenewType } from '@/infrastructure/dtos/product_renew';
import { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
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
import { ProductFaq } from './faq';
import { ProductInquiry } from './inquiry';
import {
  activeTypeButton,
  categoryBackButton,
  categoryInfo,
  categoryTitle,
  childBadge,
  container,
  item,
  items,
  modal,
  modalButton,
  modalButtons,
  modalCloseButton,
  modalContent,
  modalInner,
  typeButton,
  types,
} from './styles';

const CATEGORY_QUERY_KEY = 'category';
const PRODUCT_QUERY_KEY = 'product';

const getQueryString = (
  value: string | string[] | undefined,
  fallback = '',
): string => {
  if (typeof value === 'string') return value;
  return fallback;
};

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

const getParentKey = (value?: string): string => {
  return String(value || '').trim();
};

const isRootProduct = (product: ProductRenewType): boolean => {
  return !getParentKey(product.parentId);
};

const getProductQueryValue = (product: ProductRenewType): string => {
  return product.slug || product.id;
};

const isSameProductQueryValue = (
  product: ProductRenewType,
  queryValue: string,
): boolean => {
  const rawQueryValue = String(queryValue || '').trim();
  const normalizedQueryValue = normalizeSlug(rawQueryValue);

  return (
    product.id === rawQueryValue ||
    normalizeSlug(product.slug) === normalizedQueryValue
  );
};

const isChildOfProduct = (
  childProduct: ProductRenewType,
  parentProduct: ProductRenewType,
): boolean => {
  const rawParentKey = getParentKey(childProduct.parentId);
  const normalizedParentKey = normalizeSlug(rawParentKey);

  if (!rawParentKey) return false;

  return (
    rawParentKey === parentProduct.id ||
    normalizedParentKey === normalizeSlug(parentProduct.slug)
  );
};

const findParentProduct = (
  products: ProductRenewType[],
  childProduct: ProductRenewType,
): ProductRenewType | null => {
  const rawParentKey = getParentKey(childProduct.parentId);
  const normalizedParentKey = normalizeSlug(rawParentKey);

  if (!rawParentKey) return null;

  return (
    products.find(
      (product) =>
        product.type === childProduct.type &&
        isRootProduct(product) &&
        (product.id === rawParentKey ||
          normalizeSlug(product.slug) === normalizedParentKey),
    ) || null
  );
};

export function Product({
  type,
  title,
  data,
  productTypesData,
  industry = false,
}: {
  industry?: boolean;
  type: string;
  title: TitleType;
  data: ProductRenewType[];
  productTypesData: ProductTypeRenewType[];
}): React.ReactNode {
  const router = useRouter();
  const {
    type: queryType,
    category: queryCategory,
    product: queryProduct,
  } = router.query;

  const requestedType = getQueryString(queryType, type || (industry ? '' : 'pos'));
  const validatedType = industry && !productTypesData.some((item) => item.type === requestedType) ? (productTypesData[0]?.type || '') : requestedType;
  const validatedCategoryValue = getQueryString(queryCategory);
  const validatedProductValue = getQueryString(queryProduct);

  const sortedData = useMemo(
    () => [...data].sort((a, b) => a.order - b.order),
    [data],
  );

  const sortedProductTypes = useMemo(
    () => [...productTypesData].sort((a, b) => a.order - b.order),
    [productTypesData],
  );

  const productTypeMap = useMemo(() => {
    const map = new Map<string, ProductTypeRenewType>();

    sortedProductTypes.forEach((productType) => {
      map.set(productType.type, productType);
    });

    return map;
  }, [sortedProductTypes]);

  const dataTypes = useMemo(
    () => Array.from(new Set(sortedData.map((product) => product.type))),
    [sortedData],
  );

  const visibleTypeList = useMemo(() => {
    const configuredTypes = sortedProductTypes.map(
      (productType) => productType.type,
    );
    const missingTypes = dataTypes.filter(
      (dataType) => !configuredTypes.includes(dataType),
    );

    return industry ? configuredTypes : [...configuredTypes, ...missingTypes];
  }, [dataTypes, sortedProductTypes, industry]);

  const getProductTypeTitle = (typeValue: string): string => {
    return productTypeMap.get(typeValue)?.title || getTypeTitle(typeValue);
  };

  const rootProducts = useMemo(
    () =>
      sortedData.filter(
        (product) => product.type === validatedType && isRootProduct(product),
      ),
    [sortedData, validatedType],
  );

  const selectedCategory = useMemo(() => {
    if (!validatedCategoryValue) return null;

    return (
      rootProducts.find((product) =>
        isSameProductQueryValue(product, validatedCategoryValue),
      ) || null
    );
  }, [rootProducts, validatedCategoryValue]);

  const visibleProducts = useMemo(() => {
    if (!selectedCategory) return rootProducts;

    return sortedData.filter(
      (product) =>
        product.type === validatedType &&
        isChildOfProduct(product, selectedCategory),
    );
  }, [rootProducts, selectedCategory, sortedData, validatedType]);

  const getChildCount = (parentProduct: ProductRenewType): number => {
    return sortedData.filter(
      (product) =>
        product.type === parentProduct.type &&
        isChildOfProduct(product, parentProduct),
    ).length;
  };

  const productFromQuery = useMemo(() => {
    if (!validatedProductValue) return null;

    return (
      sortedData.find((product) => {
        if (product.type !== validatedType) return false;

        if (!isSameProductQueryValue(product, validatedProductValue)) {
          return false;
        }

        if (selectedCategory) {
          return isChildOfProduct(product, selectedCategory);
        }

        const parentProduct = findParentProduct(sortedData, product);

        if (parentProduct) {
          return true;
        }

        return isRootProduct(product);
      }) || null
    );
  }, [selectedCategory, sortedData, validatedProductValue, validatedType]);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] =
    useState<ProductRenewType | null>(null);

  useEffect(() => {
    if (!router.isReady) return;

    if (productFromQuery) {
      setSelectedProduct(productFromQuery);
      setIsModalOpen(true);
      return;
    }

    if (industry || validatedProductValue) {
      setSelectedProduct(null);
      setIsModalOpen(false);
    }
  }, [router.isReady, productFromQuery, validatedProductValue, industry]);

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

  const openCategory = (category: ProductRenewType) => {
    const nextQuery: ParsedUrlQueryInput = {
      type: category.type,
      [CATEGORY_QUERY_KEY]: getProductQueryValue(category),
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

  const openModal = (product: ProductRenewType) => {
    setSelectedProduct(product);
    setIsModalOpen(true);

    const parentProduct = findParentProduct(sortedData, product);

    const nextQuery: ParsedUrlQueryInput = {
      type: product.type,
      [PRODUCT_QUERY_KEY]: getProductQueryValue(product),
    };

    if (parentProduct) {
      nextQuery[CATEGORY_QUERY_KEY] = getProductQueryValue(parentProduct);
    }

    if (!parentProduct && selectedCategory) {
      nextQuery[CATEGORY_QUERY_KEY] = getProductQueryValue(selectedCategory);
    }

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

  const handleProductClick = (product: ProductRenewType) => {
    const childCount = getChildCount(product);

    if (childCount > 0) {
      openCategory(product);
      return;
    }

    openModal(product);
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

  const goBackToRoot = () => {
    const nextQuery: ParsedUrlQueryInput = {
      type: validatedType,
    };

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

  const isMobileTwoColumnType =
    validatedType === 'pos' || validatedType === 'card';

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
          {visibleTypeList.length > 0 && (
            <div css={types}>
              {visibleTypeList.map((typeValue) => {
                const itemCount = sortedData.filter(
                  (product) =>
                    product.type === typeValue && isRootProduct(product),
                ).length;

                return (
                  <Link
                    href={{
                      pathname: industry ? '/industry' : '/product',
                      query: {
                        type: typeValue,
                      },
                    }}
                    key={typeValue}
                    css={css`
                      ${typeButton};
                      ${typeValue === validatedType ? activeTypeButton : ''};
                    `}
                  >
                    <span>{`${getProductTypeTitle(
                      typeValue,
                    )} (${itemCount})`}</span>
                  </Link>
                );
              })}
            </div>
          )}

          {selectedCategory && (
            <div css={categoryInfo}>
              <button
                type="button"
                css={categoryBackButton}
                onClick={goBackToRoot}
              >
                <span>← {getProductTypeTitle(validatedType)} 전체보기</span>
              </button>

              <div css={categoryTitle}>
                <h2>{selectedCategory.name}</h2>
                <p>{selectedCategory.desc}</p>
              </div>
            </div>
          )}

          {visibleProducts.length > 0 ? (
            <div css={items(isMobileTwoColumnType)}>
              {visibleProducts.map((product) => {
                const childCount = getChildCount(product);

                return (
                  <button
                    type="button"
                    key={product.id}
                    css={item}
                    onClick={() => handleProductClick(product)}
                  >
                    <img src={product.thumbnailUrl} alt={product.name} />
                    <h1>{product.name}</h1>
                    <p>{product.desc}</p>

                    {childCount > 0 && (
                      <span css={childBadge}>내부 {industry ? "아이템" : "제품"} {childCount}개</span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <Empty message={industry ? "등록된 업종 소개가 없습니다." : "😭 선택된 제품이 없습니다."} />
          )}
        </FadeInContent>
      </div>

      {isModalOpen && selectedProduct && (
        <div css={modal} onClick={handleModalClick}>
          <div css={modalInner} onClick={handleModalInnerClick}>
            <div css={modalContent}>
              {selectedProduct.content && (
                <div
                  className="tiptap ProseMirror readonly detail-content"
                  dangerouslySetInnerHTML={{ __html: selectedProduct.content }}
                />
              )}

              <ProductFaq
                title={selectedProduct.faqTitle}
                faqs={selectedProduct.faqs}
              />

              <ProductInquiry product={selectedProduct} industry={industry} />
            </div>

            <div css={modalButtons}>
              <button
                type="button"
                css={css`
                  ${modalButton};
                  ${modalCloseButton};
                `}
                onClick={closeModal}
              >
                <span>닫기</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
