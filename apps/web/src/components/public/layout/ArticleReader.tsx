import type { ReactNode } from "react";
import TableOfContents from "../articles/TableOfContents";
import { extractHeadings } from "@/lib/utils";

interface ArticleReaderProps {
  /** 用于生成目录的 Markdown 原文 */
  content: string;
  children: ReactNode;
}

/**
 * 文章阅读器骨架：目录（左）+ 正文。没有进度条、右侧操作栏或第三列。
 */
export default function ArticleReader({ content, children }: ArticleReaderProps) {
  const headings = extractHeadings(content);

  return (
    <div className="mx-auto max-w-content px-5 py-10 sm:px-6 sm:py-12">
      <div className="lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:items-start lg:gap-10 xl:grid-cols-[200px_720px] xl:justify-center xl:gap-12">
        <TableOfContents headings={headings} />
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
