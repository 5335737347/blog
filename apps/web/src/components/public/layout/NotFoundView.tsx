import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";

/**
 * 404 视图：与其他内页保持同一套安静的中性色外壳，不再使用沉浸式渐变。
 *
 * 由两处复用：
 *   - `app/not-found.tsx`（未匹配任何路由的 URL）
 *   - `app/(public)/not-found.tsx`（路由匹配但页面内部 notFound()）
 * 两处共用同一份实现，避免「有的 404 是品牌页、有的是英文默认页」。
 */
export default function NotFoundView() {
  return (
    <div className="flex min-h-[calc(100svh-8rem)] items-center justify-center px-5 py-20 text-center">
      <div className="max-w-md">
        <p className="text-6xl font-semibold leading-none tracking-tight text-ink-4">404</p>
        <h1 className="mt-5 text-xl font-semibold text-ink sm:text-2xl">页面不存在</h1>
        <p className="mt-3 text-meta leading-relaxed text-ink-3">
          链接可能已经失效，或者这篇文章还没有发布。
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className={buttonStyles({ size: "sm" })}
          >
            返回首页
          </Link>
          <Link
            href="/articles"
            className={buttonStyles({ variant: "secondary", size: "sm" })}
          >
            浏览文章
          </Link>
        </div>
      </div>
    </div>
  );
}
