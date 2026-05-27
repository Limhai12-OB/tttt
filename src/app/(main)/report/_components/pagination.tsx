"use client";

import { Pagination } from "@heroui/react";

interface PaginationBasicProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function PaginationBasic({
  page,
  totalPages,
  onPageChange,
}: PaginationBasicProps) {
  if (totalPages <= 1) return null;

  function goToPage(nextPage: number) {
    onPageChange(Math.min(Math.max(nextPage, 1), totalPages));
  }

  return (
    <Pagination className="mt-5 flex justify-center">
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous
            isDisabled={page === 1}
            onPress={() => goToPage(page - 1)}
          >
            <Pagination.PreviousIcon />
            <span>Previous</span>
          </Pagination.Previous>
        </Pagination.Item>
        {Array.from({length: totalPages}, (_, i) => i + 1).map((p) => (
          <Pagination.Item key={p}>
            <Pagination.Link isActive={p === page} onPress={() => goToPage(p)}>
              {p}
            </Pagination.Link>
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Next
            isDisabled={page === totalPages}
            onPress={() => goToPage(page + 1)}
          >
            <span>Next</span>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}
