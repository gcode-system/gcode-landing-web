import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { StoreType } from '@infrastructure/dtos/store';
import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { Empty } from '@presentation/components/empty';
import Pagination from '@presentation/components/pagenation';
import { container, content, item, items, title } from './styles';

const ITEMS_PER_PAGE = 8;

export function Store({
  data,
  initialPage,
}: {
  data: StoreType[];
  initialPage: number;
}): JSX.Element {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const router = useRouter();

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);

  const paginatedData = data.slice(
    currentPage * ITEMS_PER_PAGE,
    (currentPage + 1) * ITEMS_PER_PAGE
  );

  const handlePageChange = (selectedItem: { selected: number }) => {
    setCurrentPage(selectedItem.selected);
    router.push(
      {
        pathname: '/store',
        query: { page: selectedItem.selected + 1 },
      },
      undefined,
      { shallow: true }
    );
  };

  return (
    <div css={container}>
      <Title
        pageTitle="🙌 설치 가맹점"
        title_1={`지코드와 함께 더 멀리 나아가는`}
        title_2={`가맹점들을 소개합니다.`}
      />

      <FadeInContent>
        <div css={content}>
          {paginatedData.length > 0 ? (
            <div css={items}>
              {paginatedData.map((data) => (
                <Link key={data.id} href={`/story?id=${data.id}`} css={item}>
                  <img src={data.thumbnailUrl} alt="thumbnail" />
                  <div css={title}>
                    <h1>{data.title}</h1>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <Empty message="😭 등록된 가맹점이 없습니다." />
          )}
        </div>
      </FadeInContent>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
