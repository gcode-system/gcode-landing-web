import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { TitleType } from '@infrastructure/dtos/common';
import { StoreType } from '@infrastructure/dtos/store';
import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { Empty } from '@presentation/components/empty';
import Pagination from '@presentation/components/pagenation';
import { container, content, detail, item, items } from './styles';

const ITEMS_PER_PAGE = 8;

export function Store({
  initialPage,
  title,
  data,
}: {
  initialPage: number;
  title: TitleType;
  data: StoreType[];
}): JSX.Element {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const router = useRouter();

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);

  const paginatedData = data.slice(
    currentPage * ITEMS_PER_PAGE,
    (currentPage + 1) * ITEMS_PER_PAGE,
  );

  const handlePageChange = (selectedItem: { selected: number }) => {
    setCurrentPage(selectedItem.selected);
    router.push(
      {
        pathname: '/store',
        query: { page: selectedItem.selected + 1 },
      },
      undefined,
      { shallow: true },
    );
  };

  return (
    <div css={container}>
      {title && (
        <Title
          pageTitle={title.pageTitle}
          title_1={title.title_1}
          title_2={title.title_2}
        />
      )}

      <FadeInContent>
        <div css={content}>
          {paginatedData.length > 0 ? (
            <div css={items}>
              {paginatedData.map((data) => (
                <Link key={data.id} href={`/story?id=${data.id}`} css={item}>
                  <img src={data.thumbnailUrl} alt="thumbnail" />
                  <div css={detail}>
                    <h1>{data.name}</h1>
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
