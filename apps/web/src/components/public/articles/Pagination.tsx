"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

/** 纯文字分页：上一页 / 当前页与总数 / 下一页。 */
export default function Pagination({ currentPage, totalPages }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const hrefFor = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (page <= 1) params.delete("page");
    else params.set("page", String(page));
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  };

  const linkClass = "text-ink-2 transition-colors hover:text-ink";

  return (
    <nav className="mt-10 flex items-center justify-center gap-5 text-meta" aria-label="分页">
      {currentPage > 1 ? (
        <Link href={hrefFor(currentPage - 1)} prefetch={false} className={linkClass}>
          上一页
        </Link>
      ) : (
        <span className="text-ink-3" aria-hidden="true">上一页</span>
      )}
      <span className="tabular-nums text-ink-3">
        {currentPage} / {totalPages}
      </span>
      {currentPage < totalPages ? (
        <Link href={hrefFor(currentPage + 1)} prefetch={false} className={linkClass}>
          下一页
        </Link>
      ) : (
        <span className="text-ink-3" aria-hidden="true">下一页</span>
      )}
    </nav>
  );
}
