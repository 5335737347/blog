import Link from "next/link";
import Image from "next/image";
import TagBadge from "./TagBadge";
import { formatDate } from "@/lib/utils";
import { shouldSkipImageOptimization } from "@/lib/images";
import { KunFishIcon } from "@/components/public/layout/SiteIcons";

interface ArticleCardProps {
  slug: string;
  title: string;
  coverImage: string | null;
  publishedAt: string | null;
  tags: { name: string; slug: string }[];
  /**
   * 卡片标题的标题级别。
   *
   * 列表页（`/articles`、标签页、分类页）的 `<h1>` 由 PageHeader 提供，
   * 卡片标题用 `h2` 才不会跳级；首页/项目页里卡片位于一个 `h2` 小节之下，
   * 这时必须传 `h3`。
   */
  headingLevel?: "h2" | "h3";
}

/**
 * 横向文章卡片：左侧封面缩略图 + 右侧标题/时间/标签。
 *
 * 只有一个容器、一条细线和一张图；没有阴影、渐变色带或缩放动画。
 * 无封面时使用同一块中性底色和单色鱼形水印，不再按文章切换配色。
 */
export default function ArticleCard({
  slug,
  title,
  coverImage,
  publishedAt,
  tags,
  headingLevel = "h2",
}: ArticleCardProps) {
  const Heading = headingLevel;
  const visibleTags = tags.slice(0, 2);
  const hiddenTagCount = tags.length - visibleTags.length;

  return (
    <article className="flex overflow-hidden rounded-sm border border-line bg-surface transition-colors hover:border-line-strong">
      <Link
        href={`/articles/${slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block w-28 shrink-0 self-stretch overflow-hidden bg-bg-subtle sm:w-44"
      >
        {coverImage ? (
          <Image
            src={coverImage}
            alt=""
            fill
            sizes="(max-width: 640px) 112px, 176px"
            className="object-cover"
            unoptimized={shouldSkipImageOptimization(coverImage)}
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center bg-bg-subtle">
            <KunFishIcon className="h-10 w-10 text-ink-4" />
          </span>
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-4">
        <Heading className="text-balance text-base font-semibold leading-snug text-ink">
          <Link
            href={`/articles/${slug}`}
            className="transition-colors hover:text-primary-deep"
          >
            {title}
          </Link>
        </Heading>

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 text-micro text-ink-3">
          {publishedAt && <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>}
          {(visibleTags.length > 0 || hiddenTagCount > 0) && (
            <span className="ml-auto flex items-center gap-2">
              {visibleTags.map((tag) => (
                <TagBadge key={tag.slug} name={tag.name} slug={tag.slug} />
              ))}
              {hiddenTagCount > 0 && <span className="text-ink-3">+{hiddenTagCount}</span>}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
