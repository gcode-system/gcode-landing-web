import ReactPaginate from 'react-paginate';
import { PaginationProps } from './types';
import { container } from './styles';

function Pagination({
  totalPages,
  currentPage,
  onPageChange,
}: PaginationProps): JSX.Element | null {
  if (totalPages <= 1) {
    return null;
  }

  const handlePageChange = (selectedItem: { selected: number }) => {
    onPageChange(selectedItem);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className={container}>
      <ReactPaginate
        forcePage={currentPage}
        previousLabel={'이전'}
        nextLabel={'다음'}
        breakLabel="..."
        onPageChange={handlePageChange}
        pageRangeDisplayed={5}
        pageCount={totalPages}
        renderOnZeroPageCount={null}
        activeClassName={'active'}
      />
    </div>
  );
}

export default Pagination;
