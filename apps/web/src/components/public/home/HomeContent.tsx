import Link from "next/link";
import type { ReactNode } from "react";
import type { HomePageData, ProfileDto } from "@kpblog/contracts";
import ArticleCard from "@/components/public/articles/ArticleCard";

interface HomeContentProps {
  recentPosts: HomePageData["recentPosts"];
  categories: HomePageData["categories"];
  profile: Pick<ProfileDto, "now">;
}

/** 区块标题：一个标题 + 必要的入口，没有英文眉题。 */
function SectionHeader({
  id,
  title,
  moreHref,
  moreLabel,
}: {
  id: string;
  title: string;
  moreHref?: string;
  moreLabel?: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <h2 id={id} className="text-xl font-semibold text-ink">
        {title}
      </h2>
      {moreHref && (
        <Link
          href={moreHref}
          className="text-meta font-medium text-ink-3 transition-colors hover:text-ink"
        >
          {moreLabel}
        </Link>
      )}
    </div>
  );
}

/** 侧栏小标题 */
function SideHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-ui font-semibold text-ink">
      {children}
    </h2>
  );
}

export default function HomeContent({ recentPosts, categories, profile }: HomeContentProps) {
  return (
    <div className="mx-auto max-w-content px-5 py-14 sm:px-6 sm:py-16">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start lg:gap-10">
        {/* 主列：最新文章 */}
        <section id="latest" aria-labelledby="latest-articles" className="scroll-mt-24">
          <SectionHeader
            id="latest-articles"
            title="最新文章"
            moreHref="/articles"
            moreLabel="全部文章"
          />
          {recentPosts.length === 0 ? (
            <div className="empty-state">还没有发布文章。</div>
          ) : (
            <div className="grid gap-4">
              {recentPosts.slice(0, 4).map((post) => (
                <ArticleCard
                  headingLevel="h3"
                  key={post.id}
                  slug={post.slug}
                  title={post.title}
                  coverImage={post.coverImage ?? null}
                  publishedAt={post.publishedAt}
                  tags={post.tags}
                />
              ))}
            </div>
          )}
        </section>

        {/*
          首页只保留两组辅助信息：最近在做与分类。标签不再在首页铺第二遍，
          统一由 /articles 的筛选和标签页承担。
        */}
        <aside
          aria-label="最近在做与分类"
          className="mt-14 space-y-9 lg:sticky lg:top-24 lg:mt-0 lg:max-h-[calc(100svh-7rem)] lg:self-start lg:overflow-y-auto lg:pr-1"
        >
          {profile.now && (
            <section aria-labelledby="side-now">
              <SideHeading id="side-now">最近在做</SideHeading>
              <p className="mt-3 whitespace-pre-line text-meta leading-relaxed text-ink-2">
                {profile.now}
              </p>
              <Link
                href="/about#now"
                className="mt-2.5 inline-flex text-meta font-medium text-ink-3 transition-colors hover:text-ink"
              >
                关于
              </Link>
            </section>
          )}

          {categories.length > 0 && (
            <section aria-labelledby="side-categories">
              <SideHeading id="side-categories">分类</SideHeading>
              <ul className="mt-3 grid gap-1">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/categories/${category.slug}`}
                      className="flex items-baseline justify-between gap-3 py-1 text-ui text-ink-2 transition-colors hover:text-ink"
                    >
                      <span className="min-w-0 truncate">{category.name}</span>
                      <span className="shrink-0 text-micro tabular-nums text-ink-3">
                        {category.postCount}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
