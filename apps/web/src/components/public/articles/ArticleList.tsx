import type { PostSummary } from "@kpblog/contracts";
import ArticleCard from "./ArticleCard";

interface ArticleListProps {
  articles: PostSummary[];
}

export default function ArticleList({ articles }: ArticleListProps) {
  if (articles.length === 0) {
    return <div className="empty-state">还没有发布任何文章。</div>;
  }

  return (
    <div className="grid gap-4">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          slug={article.slug}
          title={article.title}
          coverImage={article.coverImage ?? null}
          publishedAt={article.publishedAt}
          tags={article.tags}
        />
      ))}
    </div>
  );
}
