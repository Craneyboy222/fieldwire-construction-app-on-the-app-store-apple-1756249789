import React from 'react';
import { usePagination, DOTS } from './usePagination';
import classNames from 'classnames';

interface PaginationProps {
  onPageChange: (page: number) => void;
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
  className?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  onPageChange,
  totalCount,
  siblingCount = 1,
  currentPage,
  pageSize,
  className
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  let lastPage = paginationRange[paginationRange.length - 1];
  return (
    <ul
      className={classNames('pagination-container', { [className]: className })}
      aria-label="Pagination Navigation"
    >
      <li
        className={classNames('pagination-item', {
          disabled: currentPage === 1
        })}
        onClick={onPrevious}
        aria-label="Previous Page"
      >
        <div className="arrow left" />
      </li>
      {paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <li key={index} className="pagination-item dots">...</li>;
        }

        return (
          <li
            key={index}
            className={classNames('pagination-item', {
              selected: pageNumber === currentPage
            })}
            onClick={() => onPageChange(pageNumber as number)}
            aria-label={`Page ${pageNumber}`}
          >
            {pageNumber}
          </li>
        );
      })}
      <li
        className={classNames('pagination-item', {
          disabled: currentPage === lastPage
        })}
        onClick={onNext}
        aria-label="Next Page"
      >
        <div className="arrow right" />
      </li>
    </ul>
  );
};

export default Pagination;
