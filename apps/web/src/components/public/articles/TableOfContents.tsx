"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpIcon, CloseIcon } from "@/components/public/layout/SiteIcons";

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

/** 滚动联动：高亮当前小节 */
function useActiveHeading(ids: string[]) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (ids.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      // 头部 88px + 余量，保证标题刚进入视口就算当前小节
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

function TocList({
  headings,
  activeId,
  onNavigate,
}: {
  headings: TocHeading[];
  activeId: string;
  onNavigate?: () => void;
}) {
  return (
    <ul className="grid gap-0.5">
      {headings.map((heading) => {
        const on = heading.id === activeId;
        return (
          <li key={heading.id} style={{ paddingLeft: `${(heading.level - 2) * 0.75}rem` }}>
            <a
              href={`#${heading.id}`}
              onClick={onNavigate}
              aria-current={on ? "location" : undefined}
              className={`block truncate rounded-sm border-l-2 py-1.5 pl-2.5 pr-2 text-meta transition-colors ${
                on
                  ? "border-primary font-medium text-primary-deep"
                  : "border-transparent text-ink-3 hover:border-line-strong hover:text-ink-2"
              }`}
            >
              {heading.text}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * 目录与移动端浮动控件：
 * - 标题数少于 3 时不展示目录；
 * - lg 以上：正文左侧粘性目录，回到顶部使用全站按钮；
 * - lg 以下：右下角一个组合浮层承载目录与回到顶部，不再叠两个独立按钮。
 */
export default function TableOfContents({ headings }: { headings: TocHeading[] }) {
  const hasToc = headings.length >= 3;
  const ids = headings.map((h) => h.id);
  const activeId = useActiveHeading(hasToc ? ids : []);
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {hasToc && (
        <nav aria-label="文章目录" data-print="hide" className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100svh-8rem)] overflow-y-auto pr-1">
            <p className="mb-2.5 text-micro font-medium text-ink-3">目录</p>
            <TocList headings={headings} activeId={activeId} />
          </div>
        </nav>
      )}

      {(hasToc || showTop) && (
        <div
          data-print="hide"
          className="fixed bottom-6 right-4 z-40 flex items-center overflow-hidden rounded-sm border border-line bg-surface shadow-overlay lg:hidden"
        >
          {hasToc && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="toc-drawer"
              className="flex h-10 items-center px-3.5 text-meta font-medium text-ink-2"
            >
              目录
            </button>
          )}
          {showTop && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="回到顶部"
              className={`grid h-10 w-10 place-items-center text-ink-2 transition-colors hover:text-ink ${
                hasToc ? "border-l border-line" : ""
              }`}
            >
              <ArrowUpIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {hasToc && open && (
        <div data-print="hide" className="fixed inset-0 z-50 lg:hidden" role="presentation">
          <button
            type="button"
            aria-label="关闭目录"
            className="absolute inset-0 bg-overlay"
            onClick={close}
          />
          <div
            id="toc-drawer"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="文章目录"
            className="absolute inset-x-0 bottom-0 max-h-[70svh] overflow-y-auto rounded-t-sm border-t border-line bg-surface px-5 pb-8 pt-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-ui font-semibold text-ink">目录</p>
              <button type="button" onClick={close} className="icon-button" aria-label="关闭">
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <TocList headings={headings} activeId={activeId} onNavigate={close} />
          </div>
        </div>
      )}
    </>
  );
}
