"use client";

import useUrlParams from "@/lib/urlParams";
import Icon from "./Icon";

interface PaginationProps {
  page: number;
  totalPages: number;
}

const buttonStyles =
  "flex h-s500 items-center justify-center rounded-control border border-beige-500 bg-white transition-colors hover:bg-beige-500 hover:text-white";

const getPages = (page: number, totalPages: number, max: number) => {
  if (totalPages <= max) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const middle = Math.min(Math.max(page, 2), totalPages - 1);
  const pages: (number | string)[] = [1];

  if (middle > 2) pages.push("...");
  pages.push(middle);
  if (middle < totalPages - 1) pages.push("...");
  pages.push(totalPages);

  return pages;
};

export default function Pagination({ page, totalPages }: PaginationProps) {
  const { setParam } = useUrlParams();

  if (totalPages <= 1) return null;

  const lists = [
    { pages: getPages(page, totalPages, 4), className: "flex tablet:hidden" },
    { pages: getPages(page, totalPages, 7), className: "hidden tablet:flex" },
  ];

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-between gap-s100 pt-s300 tablet:gap-s200"
    >
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => setParam("page", String(page - 1))}
        className={`${buttonStyles} shrink-0 gap-s200 px-s200 disabled:invisible`}
      >
        <Icon src="/images/icon-caret-left.svg" size="size-s200" />
        <span className="hidden tablet:block">Prev</span>
      </button>

      {lists.map(({ pages, className }) => (
        <ul
          key={className}
          className={`min-w-0 flex-1 justify-center gap-s100 ${className}`}
        >
          {pages.map((item, index) => (
            <li key={index} className="min-w-0 max-w-s500 flex-1">
              {item === "..." ? (
                <span className="flex h-s500 items-center justify-center rounded-control border border-beige-500">
                  ...
                </span>
              ) : (
                <button
                  type="button"
                  aria-label={`Page ${item}`}
                  onClick={() => setParam("page", String(item))}
                  aria-current={item === page ? "page" : undefined}
                  className={`${buttonStyles} w-full aria-[current=page]:border-grey-900 aria-[current=page]:bg-grey-900 aria-[current=page]:text-white`}
                >
                  {item}
                </button>
              )}
            </li>
          ))}
        </ul>
      ))}

      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => setParam("page", String(page + 1))}
        className={`${buttonStyles} shrink-0 gap-s200 px-s200 disabled:invisible`}
      >
        <span className="hidden tablet:block">Next</span>
        <Icon src="/images/icon-caret-right.svg" size="size-s200" />
      </button>
    </nav>
  );
}
